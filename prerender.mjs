import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';
import { ROUTES, generateSitemap } from './routes.config.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, 'dist');
const clientDir = path.resolve(distDir, 'client');

const routes = ROUTES.map(r => r.path);

// React 19 + renderToString renders <title>/<meta>/<link>/<script> tags directly
// into the body HTML string rather than populating helmetContext. We extract them
// here and hoist them into <head> so crawlers and browsers see correct per-page data.
function extractHeadTags(bodyHtml) {
  const tags = [];
  let cleaned = bodyHtml;

  // <title>
  cleaned = cleaned.replace(/<title[^>]*>[\s\S]*?<\/title>/gi, m => { tags.push(m); return ''; });

  // <meta> — description, robots, og:*, twitter:*, etc.
  cleaned = cleaned.replace(/<meta\s[^>]*\/?>/gi, m => { tags.push(m); return ''; });

  // <link rel="canonical"> and <link rel="alternate"> (hreflang)
  cleaned = cleaned.replace(
    /<link\s+(?=[^>]*\brel="(?:canonical|alternate)"[^>]*>)[^>]*>/gi,
    m => { tags.push(m); return ''; }
  );

  // <link rel="preload"> — hero images, logo, etc. need early browser discovery
  cleaned = cleaned.replace(
    /<link\s+(?=[^>]*\brel="preload"[^>]*>)[^>]*>/gi,
    m => { tags.push(m); return ''; }
  );

  // JSON-LD structured data — valid in body but head is preferred
  cleaned = cleaned.replace(/<script\s+[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, m => { tags.push(m); return ''; });

  // Standardize case and strictly deduplicate tags
  const seenHreflang = new Set();
  let seenCanonical = false;
  const seenSchemas = new Set();
  const filteredTags = [];

  for (const rawTag of tags) {
    const tag = rawTag.trim().replace(/\bhrefLang=/gi, 'hreflang=').replace(/\bsrcSet=/gi, 'srcset=');
    
    // Canonical link deduplication
    if (/rel="canonical"/i.test(tag)) {
      if (seenCanonical) continue;
      seenCanonical = true;
      filteredTags.push(tag);
      continue;
    }

    // Alternate hreflang link deduplication (en-ae, ar-ae and x-default)
    const hreflangMatch = tag.match(/hreflang=["']([^"']+)["']/i);
    if (hreflangMatch) {
      const langKey = hreflangMatch[1].toLowerCase();
      if (seenHreflang.has(langKey)) continue;
      seenHreflang.add(langKey);
      filteredTags.push(tag);
      continue;
    }

    // JSON-LD structured data deduplication
    if (/type=["']application\/ld\+json["']/i.test(tag)) {
      try {
        const jsonContent = tag.replace(/<script[^>]*>/i, '').replace(/<\/script>/i, '');
        const parsed = JSON.parse(jsonContent);
        const schemaKey = parsed['@id'] || parsed['@type'] || JSON.stringify(parsed);
        if (seenSchemas.has(schemaKey)) continue;
        seenSchemas.add(schemaKey);
        filteredTags.push(tag);
        continue;
      } catch (e) {
        // If malformed or unparseable, don't include duplicate
      }
    }

    if (!filteredTags.includes(tag)) {
      filteredTags.push(tag);
    }
  }

  return { tags: filteredTags, cleanedHtml: cleaned };
}

const BASE_URL = 'https://ustaad.ae';
const AR_FONT = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap';

/**
 * Builds the Arabic copy of each pre-rendered page: the same HTML, translated by the site's own
 * Arabic engine (src/lib/arabic.ts) inside jsdom, with Arabic head tags and /ar/ links.
 */
class ArabicBuilder {
  constructor(translateForBuild, arabicHref) {
    this.translateForBuild = translateForBuild;
    this.arabicHref = arabicHref;
    const dir = path.resolve(clientDir, 'i18n', 'ar');
    this.shared = JSON.parse(fs.readFileSync(path.join(dir, 'shared.json'), 'utf-8'));
    this.pagesDir = path.join(dir, 'pages');
    this.noDictionary = [];
    this.missingCounts = [];
    this.missingByPage = {};
  }

  arPath(url) {
    return url === '/' ? '/ar' : `/ar${url}`;
  }

  pageFile(url) {
    const key = url === '/' ? 'home' : url.replace(/^\/+|\/+$/g, '').replace(/\//g, '__');
    const file = path.join(this.pagesDir, `${key}.json`);
    return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf-8')) : undefined;
  }

  build(url, englishHtml) {
    const pageDict = this.pageFile(url);
    if (!pageDict) this.noDictionary.push(url);

    const dom = new JSDOM(englishHtml);
    const { window } = dom;
    const doc = window.document;
    const enTitle = doc.querySelector('title')?.textContent ?? '';
    const enDescription = doc.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
    Object.assign(globalThis, {
      window, document: doc, Node: window.Node, NodeFilter: window.NodeFilter,
      Element: window.Element, Text: window.Text,
    });

    let result;
    try {
      result = this.translateForBuild(this.arPath(url), { shared: this.shared, page: pageDict });
    } finally {
      for (const k of ['window', 'document', 'Node', 'NodeFilter', 'Element', 'Text']) delete globalThis[k];
    }
    if (result.missing.length) this.missingCounts.push([url, result.missing.length]);
    if (result.missing.length) this.missingByPage[url] = result.missing;

    const enUrl = url === '/' ? `${BASE_URL}/` : `${BASE_URL}${url}`;
    const arUrl = `${BASE_URL}${this.arPath(url)}`;
    const html = doc.documentElement;
    html.setAttribute('lang', 'ar');
    html.setAttribute('dir', 'rtl');
    html.classList.add('lang-ar');

    const setMeta = (sel, value) => { if (value) doc.querySelectorAll(sel).forEach(m => m.setAttribute('content', value)); };
    if (result.title) {
      doc.querySelectorAll('title').forEach(t => { t.textContent = result.title; });
      setMeta('meta[property="og:title"]', result.title);
      setMeta('meta[name="twitter:title"]', result.title);
    }
    if (result.description) {
      setMeta('meta[name="description"]', result.description);
      setMeta('meta[property="og:description"]', result.description);
      setMeta('meta[name="twitter:description"]', result.description);
    }
    doc.querySelectorAll('link[rel="canonical"]').forEach(l => l.setAttribute('href', arUrl));
    setMeta('meta[property="og:url"]', arUrl);
    setMeta('meta[property="og:locale"]', 'ar_AE');

    // Every page lists both versions, whatever SSR produced.
    doc.querySelectorAll('link[rel="alternate"][hreflang]').forEach(l => l.remove());
    const head = doc.head;
    for (const [lang, href] of [['en-AE', enUrl], ['ar-AE', arUrl], ['x-default', enUrl]]) {
      const l = doc.createElement('link');
      l.setAttribute('rel', 'alternate');
      l.setAttribute('hreflang', lang);
      l.setAttribute('href', href);
      head.appendChild(l);
    }
    if (!doc.getElementById('ar-font')) {
      const f = doc.createElement('link');
      f.id = 'ar-font';
      f.setAttribute('rel', 'stylesheet');
      f.setAttribute('href', AR_FONT);
      head.appendChild(f);
    }

    // Structured data: Arabic names and answers where translated, /ar/ breadcrumb addresses.
    doc.querySelectorAll('script[type="application/ld+json"]').forEach(s => {
      try {
        const data = JSON.parse(s.textContent || '');
        const head = { [enTitle]: result.title, [enDescription]: result.description };
        const tr = (text) => result.tr(text) ?? head[text];
        s.textContent = JSON.stringify(this.translateSchema(data, tr, false));
      } catch { /* leave as is */ }
    });

    return '<!DOCTYPE html>\n' + html.outerHTML;
  }

  translateSchema(node, tr, inBreadcrumb) {
    if (Array.isArray(node)) return node.map(n => this.translateSchema(n, tr, inBreadcrumb));
    if (!node || typeof node !== 'object') return node;
    const crumb = inBreadcrumb || node['@type'] === 'BreadcrumbList';
    const out = {};
    for (const [k, v] of Object.entries(node)) {
      if (typeof v === 'string' && ['name', 'text', 'description', 'headline'].includes(k)) {
        const ar = tr(v);
        out[k] = ar ? ar.replace(/^\u200F/, '') : v;
      } else if (typeof v === 'string' && crumb && k === 'item' && v.startsWith(BASE_URL)) {
        const p = v.slice(BASE_URL.length) || '/';
        out[k] = BASE_URL + (this.arabicHref(p) ?? p);
      } else if (typeof v === 'string' && k === 'url' && node['@type'] === 'WebPage' && v.startsWith(BASE_URL)) {
        const p = v.slice(BASE_URL.length) || '/';
        out[k] = BASE_URL + (this.arabicHref(p) ?? p);
      } else {
        out[k] = this.translateSchema(v, tr, crumb);
      }
    }
    if (node['@type'] === 'FAQPage' || node['@type'] === 'WebPage') out.inLanguage = 'ar';
    return out;
  }

  report() {
    if (this.noDictionary.length) {
      console.warn(`[prerender] Arabic pages built without a page dictionary: ${this.noDictionary.join(', ')}`);
    }
    const total = this.missingCounts.reduce((n, [, c]) => n + c, 0);
    if (process.env.AR_MISSING_OUT) fs.writeFileSync(process.env.AR_MISSING_OUT, JSON.stringify(this.missingByPage, null, 1));
    console.log(`[prerender] Arabic: ${total} untranslated strings across ${this.missingCounts.length} pages (codes, names and formulas stay Latin).`);
  }
}

async function prerender() {
  const ssrManifest = JSON.parse(
    fs.readFileSync(path.resolve(clientDir, '.vite/ssr-manifest.json'), 'utf-8')
  );

  // Windows paths like `D:\...` must be converted to file:// URLs for ESM import
  const entryServerUrl = pathToFileURL(path.resolve(distDir, 'server/entry-server.js')).href;
  const { render, translateForBuild, arabicHref, setServerLang } = await import(entryServerUrl);
  const arabic = new ArabicBuilder(translateForBuild, arabicHref);

  const template = fs.readFileSync(path.resolve(clientDir, 'index.html'), 'utf-8');

  // Strip the generic fallback tags from the template so per-page tags are authoritative
  const strippedTemplate = template
    .replace(/<title>[^<]*<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/i, '')
    .replace(/<meta name="keywords"[^>]*>/i, '')
    .replace(/<meta name="robots"[^>]*>/i, '')
    .replace(/<meta name="author"[^>]*>/i, '')
    .replace(/<link rel="canonical"[^>]*>/i, '')
    .replace(/<link rel="alternate"[^>]*>/gi, '')
    .replace(/<meta property="og:[^>]*>/gi, '')
    .replace(/<meta name="twitter:[^>]*>/gi, '');

  async function renderPage(url, lang) {
    let html = '';
    setServerLang(lang);
    try {
      const result = await render(url, ssrManifest);
      html = result.html ?? '';
    } catch (e) {
      console.warn(`[prerender] Failed to render ${url} (${lang}):`, e.message);
    } finally {
      setServerLang('en');
    }

    // Extract per-page head tags that React 19 rendered into the body string
    const { tags, cleanedHtml } = extractHeadTags(html);

    let page = strippedTemplate;

    if (tags.length > 0) {
      page = page.replace('</head>', `  ${tags.join('\n    ')}\n  </head>`);
    }

    page = page.replace('<div id="root"></div>', `<div id="root">${cleanedHtml}</div>`);

    // Standardize React camelCase attributes (srcSet -> srcset, hrefLang -> hreflang) to standard HTML5 lowercase
    return page.replace(/\bsrcSet=/g, 'srcset=').replace(/\bhrefLang=/g, 'hreflang=');
  }

  for (const url of routes) {
    const page = await renderPage(url, 'en');

    const outPath = url === '/'
      ? path.resolve(clientDir, 'index.html')
      : path.resolve(clientDir, url.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, page);
    console.log(`[prerender] ✓ ${url} → ${path.relative(distDir, outPath)}`);

    // Arabic version of the same page at /ar/<path>
    const arPage = arabic.build(url, await renderPage(url, 'ar'));
    if (arPage) {
      const arOut = url === '/'
        ? path.resolve(clientDir, 'ar', 'index.html')
        : path.resolve(clientDir, 'ar', url.slice(1), 'index.html');
      fs.mkdirSync(path.dirname(arOut), { recursive: true });
      fs.writeFileSync(arOut, arPage);
      console.log(`[prerender] ✓ ${arabic.arPath(url)} → ${path.relative(distDir, arOut)}`);
    }
  }
  arabic.report();

  const sitemap = generateSitemap('https://ustaad.ae');
  fs.writeFileSync(path.resolve(clientDir, 'sitemap.xml'), sitemap);
  console.log(`[prerender] ✓ sitemap.xml generated`);

  // Ensure case-insensitive directory aliases exist physically in dist/client for Linux hosts
  const updatedImagesSrc = path.resolve(clientDir, 'UpdatedImages');
  const updatedImagesDest = path.resolve(clientDir, 'updatedimages');
  if (fs.existsSync(updatedImagesSrc) && !fs.existsSync(updatedImagesDest)) {
    fs.cpSync(updatedImagesSrc, updatedImagesDest, { recursive: true });
    console.log(`[prerender] ✓ Created lowercase /updatedimages alias directory for Linux host compatibility`);
  }

  // Ensure obsolete prerendered directories are removed from build output so they can be 301 redirected by server
  const obsoleteDirs = [
    path.resolve(clientDir, 'curriculum', 'ib-tutor-dubai'),
    path.resolve(clientDir, 'subjects', 'biology-tutor-dubai'),
  ];
  for (const dir of obsoleteDirs) {
    if (fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
      console.log(`[prerender] ✓ Removed obsolete prerendered directory: ${path.relative(clientDir, dir)}`);
    }
  }

  console.log(`\n[prerender] Done! ${routes.length} pages pre-rendered.`);
}

prerender().catch((e) => {
  console.error('[prerender] Fatal error:', e);
  process.exit(1);
});
