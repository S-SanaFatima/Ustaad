/**
 * Self-hosted Arabic translation.
 *
 * When a visitor picks Arabic, every English text node on the page is swapped for
 * its Arabic version from /i18n/ar/*.json (one shared file for the header, footer
 * and other repeated blocks, plus one file per page). Nothing is loaded from a
 * third party, and English visitors download nothing extra.
 *
 * Arabic has its own URLs: every page also exists at /ar/<path>. The build runs
 * this same engine over each pre-rendered page (translateForBuild) and writes the
 * Arabic HTML there, so search engines index real Arabic pages. In the browser the
 * swap runs after React has mounted, and a MutationObserver keeps text that React
 * or an animation adds later in Arabic too. Internal links on Arabic pages are
 * rewritten to their /ar/ versions.
 */

export type Lang = 'en' | 'ar';

const STORE_KEY = 'ustaad-lang';
const SKIP_SELECTOR = 'script,style,noscript,textarea,code,pre,[translate="no"],.notranslate';
const ATTRS = ['placeholder', 'aria-label', 'title', 'data-label', 'alt'] as const;
const LATIN = /[A-Za-z]/;
const RLM = '\u200F';

const BLOCK_SELECTOR = 'h1,h2,h3,h4,h5,h6,p,li,a,button,label,td,th,figcaption,dt,dd,blockquote,summary';
/** Joins a block's full English text and one fragment of it, for fragments that need their own wording. */
export const CONTEXT_SEP = ' ::: ';

const dict = new Map<string, string>();
/** Same entries with every run of digits replaced by "#", for text with live numbers (timers, counters). */
const templates = new Map<string, string>();
const DIGITS = /\d+/g;
const toTemplate = (t: string) => t.replace(DIGITS, '#');
/** The English each translated text node had, so a block's full English text can still be read. */
const original = new WeakMap<Text, string>();
const loadedFiles = new Set<string>();
/** Arabic title and description per page file, from its "__title" / "__description" keys. */
const heads = new Map<string, { title?: string; description?: string }>();
let observer: MutationObserver | null = null;
const missing = new Set<string>();

export const AR_PREFIX = '/ar';

/** True for "/ar" and anything under "/ar/". */
export function isArabicPath(pathname: string): boolean {
  return pathname === AR_PREFIX || pathname.startsWith(AR_PREFIX + '/');
}

/** "/ar/maths" becomes "/maths"; "/ar" becomes "/". English paths are returned unchanged. */
export function stripLang(pathname: string): string {
  if (!isArabicPath(pathname)) return pathname;
  return pathname.slice(AR_PREFIX.length) || '/';
}

/** "/maths" becomes "/ar/maths"; "/" becomes "/ar". */
export function toArabicPath(pathname: string): string {
  const en = stripLang(pathname);
  return en === '/' ? AR_PREFIX : AR_PREFIX + en;
}

/* Internal links that are files or assets, not pages, keep their address. */
const NOT_A_PAGE = /^\/(?:ar(?:\/|$)|i18n\/|assets\/|downloads\/|images\/|updatedimages\/|UpdatedImages\/)|\.[a-z0-9]{2,5}$/i;

/** The Arabic address of an internal page link, or null when the link should not change. */
export function arabicHref(href: string): string | null {
  const m = href.match(/^\/(?!\/)([^?#]*)(.*)$/);
  if (!m) return null;
  const path = '/' + m[1];
  if (NOT_A_PAGE.test(path)) return null;
  return toArabicPath(path.replace(/\/+$/, '') || '/') + m[2];
}

/* The build renders each page twice; this says which language the server render is for. */
let serverLang: Lang = 'en';
export function setServerLang(lang: Lang): void {
  serverLang = lang;
}

/** The language comes from the address: /ar/... is Arabic, everything else English. */
export function getLang(): Lang {
  if (typeof window === 'undefined' || typeof window.location === 'undefined') return serverLang;
  return isArabicPath(window.location.pathname) ? 'ar' : 'en';
}

/** True when the visitor chose Arabic before (or still has the old Google widget cookie). */
export function prefersArabic(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (localStorage.getItem(STORE_KEY) === 'ar') return true;
  } catch {
    /* storage blocked */
  }
  return document.cookie.includes('googtrans=/en/ar');
}

export function setLang(lang: Lang): void {
  try {
    if (lang === 'ar') localStorage.setItem(STORE_KEY, 'ar');
    else localStorage.removeItem(STORE_KEY);
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
  const domain = window.location.hostname;
  for (const extra of [`; domain=${domain}`, `; domain=.${domain}`, '']) {
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/${extra}`;
  }
  const { pathname, search, hash } = window.location;
  const target = lang === 'ar' ? toArabicPath(pathname) : stripLang(pathname);
  window.location.href = target + search + hash;
}

export function normalize(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

/** "/maths-tutor-dubai/" and "/maths-tutor-dubai" both map to "maths-tutor-dubai"; "/" maps to "home". */
export function pageKey(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '').replace(/^\/+/, '');
  return clean === '' ? 'home' : clean.replace(/\//g, '__');
}

async function loadFile(name: string): Promise<void> {
  if (loadedFiles.has(name)) return;
  loadedFiles.add(name);
  try {
    // ?v=2 skips copies that browsers and the host's proxy stored before .htaccess marked these files no-cache.
    const res = await fetch(`/i18n/ar/${name}.json?v=2`);
    if (!res.ok) return;
    ingest(name, (await res.json()) as Record<string, string>);
  } catch {
    /* offline or missing file: the page stays English */
  }
}

function ingest(name: string, data: Record<string, string>): void {
    for (const [en, ar] of Object.entries(data)) {
      if (en === '__title' || en === '__description') {
        const h = heads.get(name) ?? {};
        if (en === '__title') h.title = ar; else h.description = ar;
        heads.set(name, h);
        continue;
      }
      const [ctx, frag] = en.split(CONTEXT_SEP);
      dict.set(frag === undefined ? normalize(en) : normalize(ctx) + CONTEXT_SEP + normalize(frag), ar);
      if (frag === undefined && DIGITS.test(en)) {
        const enCount = (en.match(DIGITS) || []).length;
        const arCount = (ar.match(DIGITS) || []).length;
        if (enCount === arCount) templates.set(toTemplate(normalize(en)), toTemplate(ar));
      }
      DIGITS.lastIndex = 0;
    }
}

function skipped(el: Element | null): boolean {
  return !el || !!el.closest(SKIP_SELECTOR);
}

/** The block's whole English text, when the node is only one part of it (e.g. a heading with a gold last word). */
function blockContext(node: Text): string | null {
  const block = node.parentElement?.closest(BLOCK_SELECTOR);
  if (!block) return null;
  const parts: string[] = [];
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  let n = walker.nextNode() as Text | null;
  while (n) {
    parts.push(n === node ? node.nodeValue ?? '' : original.get(n) ?? n.nodeValue ?? '');
    n = walker.nextNode() as Text | null;
  }
  return normalize(parts.join(''));
}

function lookup(node: Text, key: string): string | undefined {
  const ctx = blockContext(node);
  if (ctx && ctx !== key) {
    const specific = dict.get(ctx + CONTEXT_SEP + key);
    if (specific !== undefined) return specific;
  }
  const exact = dict.get(key);
  if (exact !== undefined) return exact;
  const tpl = templates.get(toTemplate(key));
  if (tpl === undefined) return undefined;
  const nums = key.match(DIGITS) || [];
  let i = 0;
  return tpl.replace(/#/g, () => nums[i++] ?? '');
}

function translateText(node: Text): void {
  const raw = node.nodeValue;
  if (!raw || !LATIN.test(raw)) return;
  // Already translated (Arabic text that still holds a Latin word such as "Ustaad").
  if (/[\u0600-\u06FF]/.test(raw)) return;
  if (skipped(node.parentElement)) return;
  const key = normalize(raw);
  // The LinkedIn share button's "in" logo is not a word.
  if (key === 'in' && node.parentElement?.tagName === 'A' && node.parentElement.textContent?.trim() === 'in') return;
  const ar = lookup(node, key);
  if (ar === undefined) {
    missing.add(key);
    return;
  }
  const lead = raw.match(/^\s*/)?.[0] ?? '';
  const trail = raw.match(/\s*$/)?.[0] ?? '';
  original.set(node, raw);
  // A right-to-left mark first, so a line that opens with a Latin word ("Ustaad ...")
  // is still laid out right to left.
  node.nodeValue = lead + (ar.startsWith(RLM) ? ar : RLM + ar) + trail;
  joinNeighbours(node);
}

/* A one-letter prefix (و ف ب ل ك) is part of the next word in Arabic. When a block is
   split into fragments (a link or bold word inside a sentence), a fragment can end in
   that letter, so it is joined to the next Arabic fragment with no space, and the
   tatweel some fragments carry ("لـ") is dropped. "ل" + "ال..." is written "لل...".
   A space stays before a Latin word ("و IGCSE"). */
const PREFIX_END = /(^|[\s\u200F])([\u0648\u0641\u0628\u0644\u0643])\u0640?\s*$/;
const ARABIC_START = /^\s*\u200F?(?=[\u0621-\u064A])/;

/** The next (or previous) text node with words in the same block, and the space-only nodes in between. */
function textNeighbour(node: Text, dir: 1 | -1): { node: Text; gap: Text[] } | null {
  const block = node.parentElement?.closest(BLOCK_SELECTOR);
  if (!block) return null;
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  walker.currentNode = node;
  const gap: Text[] = [];
  let n = (dir === 1 ? walker.nextNode() : walker.previousNode()) as Text | null;
  while (n && !(n.nodeValue ?? '').trim()) {
    gap.push(n);
    n = (dir === 1 ? walker.nextNode() : walker.previousNode()) as Text | null;
  }
  return n ? { node: n, gap } : null;
}

function joinPair(a: Text, b: Text, gap: Text[]): void {
  const av = a.nodeValue ?? '';
  const bv = b.nodeValue ?? '';
  const m = av.match(PREFIX_END);
  if (!m || !ARABIC_START.test(bv) || !/[\u0600-\u06FF]/.test(bv)) return;
  a.nodeValue = av.replace(/\u0640?\s*$/, '');
  for (const g of gap) g.nodeValue = '';
  let rest = bv.replace(ARABIC_START, '');
  if (m[2] === '\u0644' && rest.startsWith('\u0627\u0644')) rest = rest.slice(1);
  b.nodeValue = rest;
}

function joinNeighbours(node: Text): void {
  const prev = textNeighbour(node, -1);
  if (prev) joinPair(prev.node, node, prev.gap);
  const next = textNeighbour(node, 1);
  if (next) joinPair(node, next.node, next.gap);
}

function translateAttrs(el: Element): void {
  if (el.tagName === 'A' && !el.hasAttribute('data-lang-link')) {
    const href = el.getAttribute('href');
    const ar = href ? arabicHref(href) : null;
    if (ar && ar !== href) el.setAttribute('href', ar);
  }
  if (skipped(el)) return;
  for (const attr of ATTRS) {
    const value = el.getAttribute(attr);
    if (!value || !LATIN.test(value)) continue;
    const ar = dict.get(normalize(value));
    if (ar !== undefined) el.setAttribute(attr, ar);
  }
}

/** Arabic page title and meta description from the page file's "__title" / "__description" keys. */
let arTitle: string | undefined;
let titleObserver: MutationObserver | null = null;

function translateHead(head: { title?: string; description?: string } | undefined): void {
  arTitle = head?.title;
  if (!head) return;
  const { title, description: desc } = head;
  if (title) document.title = title;
  if (!titleObserver) {
    titleObserver = new MutationObserver(() => {
      if (arTitle && document.title !== arTitle) document.title = arTitle;
    });
    titleObserver.observe(document.head, { childList: true, subtree: true, characterData: true });
  }
  if (desc) {
    for (const sel of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(sel)?.setAttribute('content', desc);
    }
  }
  if (title) {
    for (const sel of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector(sel)?.setAttribute('content', title);
    }
  }
}

function translateTree(root: Node): void {
  if (root.nodeType === Node.TEXT_NODE) {
    translateText(root as Text);
    return;
  }
  if (!(root instanceof Element) && root !== document.body) return;
  if (root instanceof Element) translateAttrs(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n = walker.nextNode();
  while (n) {
    if (n.nodeType === Node.TEXT_NODE) translateText(n as Text);
    else translateAttrs(n as Element);
    n = walker.nextNode();
  }
}

function addArabicFont(): void {
  if (document.getElementById('ar-font')) return;
  const link = document.createElement('link');
  link.id = 'ar-font';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap';
  document.head.appendChild(link);
}

function reveal(): void {
  document.documentElement.classList.remove('ar-pending');
}

/** Start loading the page's Arabic files early, so the swap after mounting is immediate. */
export function preloadArabic(pathname: string): Promise<void> {
  return Promise.all([loadFile('shared'), loadFile(`pages/${pageKey(stripLang(pathname))}`)]).then(() => undefined);
}

/** Translates the page React has just built, before it is painted. Needs preloadArabic to have finished. */
export function translateBeforePaint(root: HTMLElement): void {
  translateTree(root);
}

/**
 * Translate the current page into Arabic. Call after hydration (from a useEffect).
 * Returns a cleanup function.
 */
export function applyArabic(pathname: string): () => void {
  const html = document.documentElement;
  html.lang = 'ar';
  html.dir = 'rtl';
  html.classList.add('lang-ar');
  addArabicFont();

  let cancelled = false;
  const key = pageKey(stripLang(pathname));
  Promise.all([loadFile('shared'), loadFile(`pages/${key}`)]).then(() => {
    if (cancelled) return;
    translateHead(heads.get(`pages/${key}`));
    translateTree(document.body);
    reveal();
    if (!observer) {
      observer = new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.type === 'characterData') translateText(m.target as Text);
          else if (m.type === 'attributes') translateAttrs(m.target as Element);
          else m.addedNodes.forEach((node) => translateTree(node));
        }
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: [...ATTRS, 'href'],
      });
    }
  });
  // Never leave the page hidden if a file is slow.
  const safety = window.setTimeout(reveal, 2500);

  if (typeof window !== 'undefined') {
    (window as unknown as { __arMissing?: () => string[] }).__arMissing = () => [...missing];
  }

  return () => {
    cancelled = true;
    window.clearTimeout(safety);
  };
}

/**
 * Build time: translate the page held in the global `document` (a jsdom window set up by
 * prerender.mjs) with the shared file and the page's own file. Returns the Arabic title and
 * description, and a lookup for single strings (used for structured data).
 */
export function translateForBuild(
  pathname: string,
  files: { shared: Record<string, string>; page?: Record<string, string> },
): { title?: string; description?: string; tr: (text: string) => string | undefined; missing: string[] } {
  dict.clear();
  templates.clear();
  heads.clear();
  missing.clear();
  const name = `pages/${pageKey(stripLang(pathname))}`;
  ingest('shared', files.shared);
  if (files.page) ingest(name, files.page);
  translateTree(document.body);
  const head = heads.get(name) ?? {};
  return {
    title: head.title,
    description: head.description,
    tr: (text: string) => dict.get(normalize(text)),
    missing: [...missing],
  };
}
