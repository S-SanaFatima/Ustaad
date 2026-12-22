import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  User,
  Clock,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Mail,
  Home,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Users,
} from 'lucide-react';
import { Layout } from './shared';
import SEOHead from './shared/SEOHead';
import { breadcrumbSchema, articleSchema } from './shared/schemas';

/*
 * Target keyword: how to draw a line of best fit (primary).
 * Secondary: line of best fit physics, curve of best fit, anomalous results on a graph,
 * plotting graphs IGCSE science, graph skills Paper 6 Alternative to Practical, gradient from a line of best fit.
 * Completes the graph cluster with /blogs/what-does-gradient-mean-maths-physics,
 * /blogs/what-does-y-intercept-mean-maths and /blogs/area-under-graph-meaning-physics-maths
 * without targeting their keywords: this post is about drawing the graph, not interpreting it.
 */

const BOOKING_URL = '/contact#form';
const WA_URL =
  'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%20read%20your%20guide%20to%20lines%20of%20best%20fit%20and%20would%20like%20help%20with%20science%20graph%20skills.';

const THEME_GRADIENT = 'linear-gradient(90deg, #0f4a9b 0%, #1e5ba8 100%)';

const BLOG = {
  title: 'How to Draw a Line of Best Fit (and Keep the Marks) | Ustaad',
  h1: 'How to Draw a Line of Best Fit: The Graph Marks Science Students Lose, and How to Keep Them',
  titleLine1: 'How to Draw a Line of Best Fit:',
  titleLine2: 'The Graph Marks Science Students Lose, and How to Keep Them',
  categoryBadge: 'USTAAD UAE · ACADEMIC & EXAM SKILLS',
  slug: 'how-to-draw-line-of-best-fit',
  description:
    'How to draw a line of best fit in IGCSE and A-Level science: straight or curved, anomalies, scales, plotting accuracy and the gradient triangle.',
  subtitle:
    'Graph questions are some of the most predictable marks in IGCSE and A-Level science, and some of the most often dropped. Here is how examiners expect a graph to be plotted and a line of best fit drawn, step by step.',
  heroImage: '/images/blogs/how-to-draw-line-of-best-fit-hero.webp',
  heroAlt:
    'Student drawing a straight line of best fit with a ruler and pencil through plotted points on graph paper, with a results table and calculator beside it',
  heroCaption: 'A single thin line with the points balanced either side, not a dot-to-dot.',
  datePublished: '2026-11-30',
  dateModified: '2026-12-01',
  publishedText: '30 November 2026',
  author: 'Tabraiz Khan',
  authorRole: 'Cambridge Certified Maths & Physics Specialist',
  authorUrl: '/tutors/tabraiz-khan',
  reviewer: 'Ustaad Editorial Team',
  reviewerRole: 'Every guide is checked for accuracy and clarity',
  reviewerUrl: '/editorial',
  readTime: '8 min read',
  tags: [
    'Line of Best Fit',
    'Graph Skills',
    'Physics',
    'Chemistry',
    'Biology',
    'Paper 6 Alternative to Practical',
    'IGCSE',
    'A-Level',
  ],
};

const FAQS = [
  {
    q: 'Should a line of best fit go through the origin?',
    a: 'Only if the data and the physics say it should. If the points clearly head towards zero, the line may pass through the origin, but never force it there. A line that misses the origin can be telling you something real, such as a zero error on an instrument.',
  },
  {
    q: 'Should a line of best fit be straight or curved?',
    a: 'It depends on the pattern of the points. If they lie roughly along a straight line, draw a straight line with a ruler. If they clearly follow a curve, draw one smooth freehand curve. Never join the points dot to dot.',
  },
  {
    q: 'What do I do with an anomalous point?',
    a: 'Circle it, ignore it when you draw the line of best fit, and mention it in your answer if the question asks about anomalies or reliability. Do not move the line to pass through it.',
  },
  {
    q: 'How many points should be on each side of the line?',
    a: 'Roughly the same number of points should sit above and below the line, spread along its length, not all above at one end and all below at the other. The line does not need to pass through any of the points exactly.',
  },
  {
    q: 'How big should the triangle be when I find the gradient?',
    a: 'Large: ideally covering more than half of the line. Read both coordinates from points on your line, not from your data points, and show the values you used in your working.',
  },
];

const FAQ_SCHEMA_DATA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const TOC_ITEMS = [
  { label: 'Where graph marks come from', id: 'where-graph-marks-come-from' },
  { label: 'Before the line: axes, scale and plotting', id: 'axes-scale-plotting' },
  { label: 'How to draw a line of best fit', id: 'how-to-draw-line-of-best-fit' },
  { label: 'Straight line or curve?', id: 'straight-or-curve' },
  { label: 'Anomalous results', id: 'anomalous-results' },
  { label: 'Using the line: gradient and intercept', id: 'gradient-and-intercept' },
  { label: 'Frequently asked questions', id: 'faqs' },
  { label: 'Sources and further reading', id: 'sources' },
];

const RELATED_GUIDES = [
  {
    slug: 'what-does-gradient-mean-maths-physics',
    title: 'What Does the Gradient Actually Mean? A Teacher Explains It from Maths to Physics',
  },
  {
    slug: 'what-does-y-intercept-mean-maths',
    title: 'What Does the y-Intercept Actually Mean? (And When It Means Nothing at All)',
  },
  {
    slug: 'area-under-graph-meaning-physics-maths',
    title: 'What Does the Area Under a Graph Mean? Velocity-Time, Force-Extension and More',
  },
];

const linkCls = 'text-[#0f4a9b] font-semibold underline hover:text-[#0a3a79]';
const proseCls = 'space-y-3.5 text-sm lg:text-[15px] text-gray-700 leading-[1.8] text-justify';

function SectionHeading({ num, id, children }: { num: string; id: string; children: React.ReactNode }) {
  return (
    <div id={id} className="mt-10 mb-4 scroll-mt-24">
      <span className="block text-[11px] font-extrabold text-[#0f4a9b]/50 tracking-wider mb-1">{num}</span>
      <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a1f3d] leading-snug tracking-tight">{children}</h2>
    </div>
  );
}

function NarrativeBox({ label = 'PARENT TAKEAWAY', children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-2xl border border-[#0f4a9b]/15 bg-gradient-to-br from-white to-[#f8fafd] p-5 sm:p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="h-4 w-4 text-[#C7A24A]" />
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#0a1f3d]">{label}</span>
      </div>
      <div className="text-sm text-gray-700 leading-relaxed italic">{children}</div>
    </div>
  );
}

function CheckList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2.5 my-3 ps-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <CheckCircle2 className="h-4 w-4 text-[#0f4a9b] shrink-0 mt-1" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SocialShare({ url, title }: { url: string; title: string }) {
  const enc = encodeURIComponent(url);
  const encT = encodeURIComponent(title);
  return (
    <div className="flex items-center gap-1.5 ms-auto">
      <a href={`https://twitter.com/intent/tweet?url=${enc}&text=${encT}`} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 transition text-gray-500 hover:text-[#0f4a9b]" aria-label="Share on X">
        <span className="text-xs font-bold">X</span>
      </a>
      <a href={`https://wa.me/?text=${encT}%20${enc}`} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#25D366]/10 hover:bg-[#25D366]/20 transition text-[#25D366]" aria-label="Share on WhatsApp">
        <MessageCircle className="h-3.5 w-3.5" />
      </a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${enc}`} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#1877f2]/10 hover:bg-[#1877f2]/20 transition text-[#1877f2] font-bold text-xs" aria-label="Share on Facebook">f</a>
      <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${enc}&title=${encT}`} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#0a66c2]/10 hover:bg-[#0a66c2]/20 transition text-[#0a66c2] font-bold text-xs" aria-label="Share on LinkedIn">in</a>
      <a href={`mailto:?subject=${encT}&body=${enc}`}
        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 transition text-gray-500" aria-label="Share via Email">
        <Mail className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

function TOC({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  return (
    <div className="my-6 rounded-2xl border border-[#0f4a9b]/10 bg-[#f8fafd] overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-3.5 text-start">
        <div className="flex items-center gap-2">
          <BookOpen className="h-3.5 w-3.5 text-[#0f4a9b] shrink-0" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0f4a9b]">In This Guide</span>
        </div>
        <span className="lg:hidden text-[#0f4a9b]">
          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </span>
      </button>
      <div className={`lg:block ${open ? 'block' : 'hidden'}`}>
        <div className="px-5 pb-3.5 space-y-0.5">
          {TOC_ITEMS.map((item, i) => (
            <a key={i} href={`#${item.id}`}
              onClick={(e) => { e.preventDefault(); document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
              className="flex items-center gap-2.5 group py-0.5">
              <span className="shrink-0 text-[10px] font-extrabold text-[#0f4a9b]/35 w-4">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-[13px] text-gray-500 group-hover:text-[#0f4a9b] transition-colors leading-snug">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Stacked-on-mobile table, matching the other guides */
function ResponsiveTable({ headers, rows, widths }: { headers: string[]; rows: React.ReactNode[][]; widths: string[] }) {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full text-start text-xs sm:text-[13px] border-collapse">
        <thead className="hidden sm:table-header-group bg-[#0a1f3d] text-white">
          <tr>
            {headers.map((h, i) => (
              <th key={h} className={`px-3.5 py-3 font-bold align-top ${widths[i]}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {rows.map((row, ri) => (
            <tr key={ri} className="block sm:table-row even:bg-slate-50/60">
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  data-label={headers[ci]}
                  className={
                    ci === 0
                      ? 'block sm:table-cell px-3.5 py-2.5 sm:align-top font-bold text-white bg-[#0f4a9b] sm:bg-transparent sm:text-[#0a1f3d]'
                      : "block sm:table-cell px-3.5 py-2 sm:py-2.5 sm:align-top text-gray-700 before:content-[attr(data-label)] before:block before:text-[10px] before:font-extrabold before:uppercase before:tracking-wider before:text-[#0f4a9b]/70 before:mb-0.5 sm:before:hidden"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* In-article photo: lazy-loaded, fixed dimensions to avoid layout shift */
function BlogFigure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="my-7">
      <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-[16/9] bg-slate-100">
        <img src={src} alt={alt} width={1344} height={752} loading="lazy" decoding="async" className="w-full h-full object-cover block" />
      </div>
      <figcaption className="mt-2 text-center text-xs text-gray-400 italic">{caption}</figcaption>
    </figure>
  );
}


/* Coded graphic: the same results drawn three ways */
const PTS: [number, number][] = [[1, 3.2], [2, 4.8], [3, 7.3], [4, 8.9], [5, 13.5], [6, 13.1], [7, 14.8]];
const gx = (x: number) => 22 + x * 24;
const gy = (y: number) => 138 - y * 8;

function Crosses({ circle }: { circle?: number }) {
  return (
    <>
      {PTS.map(([x, y], i) => (
        <g key={i} stroke="#0a1f3d" strokeWidth="1.6" strokeLinecap="round">
          <line x1={gx(x) - 3.5} y1={gy(y) - 3.5} x2={gx(x) + 3.5} y2={gy(y) + 3.5} />
          <line x1={gx(x) - 3.5} y1={gy(y) + 3.5} x2={gx(x) + 3.5} y2={gy(y) - 3.5} />
          {circle === i && <circle cx={gx(x)} cy={gy(y)} r="8" fill="none" stroke="#b4432f" strokeWidth="1.5" />}
        </g>
      ))}
    </>
  );
}

function Axes() {
  return (
    <g stroke="#94a3b8" strokeWidth="1.2">
      <line x1="22" y1="138" x2="210" y2="138" />
      <line x1="22" y1="10" x2="22" y2="138" />
    </g>
  );
}

function BestFitCompare() {
  const panels = [
    { title: 'Dot to dot', verdict: 'No credit', ok: false, draw: <polyline points={PTS.map(([x, y]) => `${gx(x)},${gy(y)}`).join(' ')} fill="none" stroke="#b4432f" strokeWidth="1.6" />, circle: undefined, note: 'A line of best fit is never drawn point to point.' },
    { title: 'Pulled by the anomaly', verdict: 'Line mark lost', ok: false, draw: <line x1={gx(0.6)} y1={gy(2.1)} x2={gx(7.4)} y2={gy(17.4)} stroke="#b4432f" strokeWidth="1.6" />, circle: undefined, note: 'Too steep: one odd point dragged the line up.' },
    { title: 'Best fit, anomaly circled', verdict: 'Full credit', ok: true, draw: <line x1={gx(0.6)} y1={gy(2.2)} x2={gx(7.4)} y2={gy(15.8)} stroke="#0f4a9b" strokeWidth="1.8" />, circle: 4, note: 'Points balanced either side; the anomaly is ignored.' },
  ];
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-[#f8fafd] p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">The same results, three lines</span>
      <p className="text-[12px] text-gray-500 mb-4">Seven readings from one experiment. The fifth reading is an anomaly.</p>
      <div className="grid sm:grid-cols-3 gap-3">
        {panels.map((p) => (
          <div key={p.title} className="rounded-xl bg-white border border-slate-200 p-3 flex flex-col">
            <svg viewBox="0 0 220 150" className="w-full h-auto" role="img" aria-label={`${p.title}: ${p.verdict}`}>
              <Axes />
              {p.draw}
              <Crosses circle={p.circle} />
            </svg>
            <span className="text-[13px] font-bold text-[#0a1f3d] mt-1">{p.title}</span>
            <span className={`text-[11px] font-extrabold uppercase tracking-wider ${p.ok ? 'text-emerald-700' : 'text-[#b4432f]'}`}>{p.verdict}</span>
            <span className="mt-1 text-[11.5px] text-gray-500 italic leading-snug">{p.note}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

/* Coded graphic: curved data with a ruler line vs a smooth curve */
const COOL_F = (t: number) => 28 + 52 * Math.exp(-0.3 * t);
const COOL_NOISE = [0.8, -0.9, 1.1, -0.8, 0.7, -1, 0.9, -0.7, 0.5];
const COOL_PTS: [number, number][] = COOL_NOISE.map((n, t) => [t, +(COOL_F(t) + n).toFixed(1)]);
const cx = (t: number) => 34 + t * 21;
const cy = (T: number) => 132 - (T - 20) * 1.8;
const COOL_FIT = (() => {
  const n = COOL_PTS.length;
  const mx = COOL_PTS.reduce((s, [x]) => s + x, 0) / n;
  const my = COOL_PTS.reduce((s, [, y]) => s + y, 0) / n;
  const m = COOL_PTS.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / COOL_PTS.reduce((s, [x]) => s + (x - mx) ** 2, 0);
  return (x: number) => my + m * (x - mx);
})();

function CoolAxes() {
  return (
    <g>
      <g stroke="#e2e8f0" strokeWidth="0.6">
        {[30, 40, 50, 60, 70, 80].map((T) => <line key={T} x1="34" x2="206" y1={cy(T)} y2={cy(T)} />)}
      </g>
      <g stroke="#94a3b8" strokeWidth="1.2">
        <line x1="34" y1="132" x2="206" y2="132" />
        <line x1="34" y1="8" x2="34" y2="132" />
      </g>
      <g fill="#64748b" fontSize="7" textAnchor="end">
        {[30, 50, 70].map((T) => <text key={T} x="30" y={cy(T) + 2.5}>{T}</text>)}
      </g>
      <g fill="#64748b" fontSize="7" textAnchor="middle">
        {[0, 2, 4, 6, 8].map((t) => <text key={t} x={cx(t)} y="141">{t}</text>)}
      </g>
      <text x="120" y="149" fill="#475569" fontSize="7" textAnchor="middle">time / min</text>
      <text x="9" y="70" fill="#475569" fontSize="7" textAnchor="middle" transform="rotate(-90 9 70)">temperature / °C</text>
    </g>
  );
}

function CurveVsLine() {
  const curve = Array.from({ length: 41 }, (_, i) => i * 0.2).map((t) => `${cx(t).toFixed(1)},${cy(COOL_F(t)).toFixed(1)}`).join(' ');
  const panels = [
    { title: 'Ruler forced through a curve', verdict: 'Line mark lost', ok: false, draw: <line x1={cx(0)} y1={cy(COOL_FIT(0))} x2={cx(8)} y2={cy(COOL_FIT(8))} stroke="#b4432f" strokeWidth="1.6" />, note: 'Points sit above the line at both ends and below it in the middle.' },
    { title: 'Smooth curve of best fit', verdict: 'Full credit', ok: true, draw: <polyline points={curve} fill="none" stroke="#0f4a9b" strokeWidth="1.8" strokeLinejoin="round" />, note: 'One thin freehand curve, points balanced along its length.' },
  ];
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-[#f8fafd] p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">Curved data: line or curve?</span>
      <p className="text-[12px] text-gray-500 mb-4">Hot water cooling in a beaker, temperature read every minute.</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {panels.map((p) => (
          <div key={p.title} className="rounded-xl bg-white border border-slate-200 p-3 flex flex-col">
            <svg viewBox="0 0 215 152" className="w-full h-auto" role="img" aria-label={`Cooling curve graph, ${p.title}: ${p.verdict}`}>
              <CoolAxes />
              {p.draw}
              {COOL_PTS.map(([t, T], i) => (
                <g key={i} stroke="#0a1f3d" strokeWidth="1.4" strokeLinecap="round">
                  <line x1={cx(t) - 3} y1={cy(T) - 3} x2={cx(t) + 3} y2={cy(T) + 3} />
                  <line x1={cx(t) - 3} y1={cy(T) + 3} x2={cx(t) + 3} y2={cy(T) - 3} />
                </g>
              ))}
            </svg>
            <span className="text-[13px] font-bold text-[#0a1f3d] mt-1">{p.title}</span>
            <span className={`text-[11px] font-extrabold uppercase tracking-wider ${p.ok ? 'text-emerald-700' : 'text-[#b4432f]'}`}>{p.verdict}</span>
            <span className="mt-1 text-[11.5px] text-gray-500 italic leading-snug">{p.note}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

/* Coded graphic: gradient triangle and intercept on a spring graph */
const SPRING_NOISE = [0.15, -0.2, 0.1, -0.15, 0.2, -0.1, 0.15, -0.2, 0.05];
const SPRING_PTS: [number, number][] = SPRING_NOISE.map((n, i) => [i + 1, 4 + 0.8 * (i + 1) + n]);
const sx = (x: number) => 52 + x * 27;
const sy = (y: number) => 192 - y * 12;

function GradientTriangle() {
  const A = { x: 1.5, y: 4 + 0.8 * 1.5 };
  const B = { x: 9.5, y: 4 + 0.8 * 9.5 };
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-[#f8fafd] p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">Reading the gradient and intercept</span>
      <p className="text-[12px] text-gray-500 mb-4">Length of a spring as the load on it increases.</p>
      <div className="rounded-xl bg-white border border-slate-200 p-3">
        <svg viewBox="0 0 340 222" className="w-full h-auto" role="img" aria-label="Spring length against load: a large gradient triangle gives 6.4 cm divided by 8.0 N, a gradient of 0.80 cm per N, and the line meets the y-axis at 4.0 cm">
          <g stroke="#e2e8f0" strokeWidth="0.6">
            {[2, 4, 6, 8, 10, 12, 14].map((y) => <line key={`h${y}`} x1={sx(0)} x2={sx(10.5)} y1={sy(y)} y2={sy(y)} />)}
            {[2, 4, 6, 8, 10].map((x) => <line key={`v${x}`} y1={sy(0)} y2={sy(14.5)} x1={sx(x)} x2={sx(x)} />)}
          </g>
          <g stroke="#94a3b8" strokeWidth="1.2">
            <line x1={sx(0)} y1={sy(0)} x2={sx(10.6)} y2={sy(0)} />
            <line x1={sx(0)} y1={sy(0)} x2={sx(0)} y2={sy(14.6)} />
          </g>
          <g fill="#64748b" fontSize="8" textAnchor="end">
            {[0, 2, 4, 6, 8, 10, 12, 14].map((y) => <text key={y} x={sx(0) - 4} y={sy(y) + 3}>{y}</text>)}
          </g>
          <g fill="#64748b" fontSize="8" textAnchor="middle">
            {[0, 2, 4, 6, 8, 10].map((x) => <text key={x} x={sx(x)} y={sy(0) + 11}>{x}</text>)}
          </g>
          <text x={sx(5.25)} y="220" fill="#475569" fontSize="8.5" textAnchor="middle">load / N</text>
          <text x="14" y={sy(7)} fill="#475569" fontSize="8.5" textAnchor="middle" transform={`rotate(-90 14 ${sy(7)})`}>length / cm</text>

          {/* extension back to the axis, then the line of best fit */}
          <line x1={sx(0)} y1={sy(4)} x2={sx(1)} y2={sy(4.8)} stroke="#0f4a9b" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1={sx(1)} y1={sy(4.8)} x2={sx(10)} y2={sy(12)} stroke="#0f4a9b" strokeWidth="1.8" />

          {/* gradient triangle */}
          <path d={`M${sx(A.x)},${sy(A.y)} L${sx(B.x)},${sy(A.y)} L${sx(B.x)},${sy(B.y)}`} fill="#C7A24A" fillOpacity="0.1" stroke="#a8832f" strokeWidth="1.2" />
          <text x={sx((A.x + B.x) / 2)} y={sy(A.y) + 12} fill="#8a6a1f" fontSize="8.5" fontWeight="700" textAnchor="middle">Δx = 9.5 − 1.5 = 8.0 N</text>
          <text x={sx(B.x) - 5} y={sy((A.y + B.y) / 2) + 8} fill="#8a6a1f" fontSize="8.5" fontWeight="700" textAnchor="end">Δy = 11.6 − 5.2</text>
          <text x={sx(B.x) - 5} y={sy((A.y + B.y) / 2) + 19} fill="#8a6a1f" fontSize="8.5" fontWeight="700" textAnchor="end">= 6.4 cm</text>
          {[A, B].map((p, i) => <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r="2.6" fill="#a8832f" />)}

          {SPRING_PTS.map(([x, y], i) => (
            <g key={i} stroke="#0a1f3d" strokeWidth="1.4" strokeLinecap="round">
              <line x1={sx(x) - 3} y1={sy(y) - 3} x2={sx(x) + 3} y2={sy(y) + 3} />
              <line x1={sx(x) - 3} y1={sy(y) + 3} x2={sx(x) + 3} y2={sy(y) - 3} />
            </g>
          ))}

          {/* intercept */}
          <circle cx={sx(0)} cy={sy(4)} r="4" fill="none" stroke="#b4432f" strokeWidth="1.5" />
          <text x={sx(0) + 8} y={sy(4) + 14} fill="#b4432f" fontSize="8.5" fontWeight="700">intercept = 4.0 cm</text>
          <text x={sx(0) + 8} y={sy(4) + 24} fill="#b4432f" fontSize="7.5">(the spring with no load)</text>

          {/* result box */}
          <rect x={sx(0) + 10} y={sy(14.2)} width="132" height="30" rx="5" fill="#0f4a9b" />
          <text x={sx(0) + 18} y={sy(14.2) + 12.5} fill="#fff" fontSize="8.5" fontWeight="700">gradient = 6.4 ÷ 8.0</text>
          <text x={sx(0) + 18} y={sy(14.2) + 24} fill="#F5D77F" fontSize="8.5" fontWeight="700">= 0.80 cm/N</text>
        </svg>
      </div>
      <figcaption className="mt-3 text-[11.5px] text-gray-500 italic leading-snug">
        The triangle covers most of the line, and both corners are read from the line itself, not from the crosses.
      </figcaption>
    </figure>
  );
}

export default function LineOfBestFitBlog() {
  const canonical = `/blogs/${BLOG.slug}`;
  const [tocOpen, setTocOpen] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const shareUrl = typeof window !== 'undefined' ? window.location.href : `https://ustaad.ae${canonical}`;

  return (
    <Layout>
      <SEOHead
        title={BLOG.title}
        description={BLOG.description}
        canonical={canonical}
        ogImage={BLOG.heroImage}
        author={BLOG.author}
        placename="Dubai, UAE"
        ogType="article"
        preloadHeroImage={BLOG.heroImage}
        schema={[
          {
            ...articleSchema({
              title: BLOG.h1,
              description: BLOG.description,
              url: canonical,
              datePublished: BLOG.datePublished,
              dateModified: BLOG.dateModified,
              author: { name: BLOG.author, url: BLOG.authorUrl, jobTitle: BLOG.authorRole },
              reviewer: { type: 'Organization', name: BLOG.reviewer, url: BLOG.reviewerUrl },
              image: BLOG.heroImage,
              timeRequired: 'PT8M',
            }),
            articleSection: 'Academic & Exam Skills',
            keywords: 'how to draw a line of best fit, line of best fit physics, curve of best fit, anomalous results graph, plotting graphs IGCSE science, Paper 6 Alternative to Practical graph, gradient from line of best fit',
          },
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blogs' },
            { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' },
            { name: 'How to Draw a Line of Best Fit', url: canonical },
          ]),
          FAQ_SCHEMA_DATA,
        ]}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-[#f8fafd] border-b border-slate-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-1.5 text-xs text-gray-400">
          <a href="/" className="hover:text-[#0f4a9b] transition flex items-center gap-1"><Home className="h-3 w-3" /> Home</a>
          <span>/</span>
          <a href="/blogs" className="hover:text-[#0f4a9b] transition">Blog</a>
          <span>/</span>
          <a href="/blogs/academic-exam-skills" className="hover:text-[#0f4a9b] transition truncate max-w-[150px]">Academic & Exam Skills</a>
          <span>/</span>
          <span className="text-[#0f4a9b] font-semibold truncate max-w-[180px]">Line of Best Fit</span>
        </div>
      </div>

      <article className="pt-7 pb-16 bg-white antialiased">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0f4a9b]/6 rounded-full mb-3 border border-[#0f4a9b]/10">
              <Users className="h-3.5 w-3.5 text-[#0f4a9b]" />
              <span className="text-[11px] font-extrabold text-[#0f4a9b] tracking-wide">{BLOG.categoryBadge}</span>
            </div>

            <h1 className="text-2xl lg:text-[2rem] font-extrabold text-[#0a1f3d] tracking-tight leading-[1.2] mb-3">
              {BLOG.titleLine1}{' '}
              <span className="italic" style={{ background: THEME_GRADIENT, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {BLOG.titleLine2}
              </span>
            </h1>

            <p className="text-gray-500 text-sm lg:text-[15px] leading-relaxed mb-3 text-justify">{BLOG.subtitle}</p>

            <div className="mb-4 mt-2 space-y-2">
              <div className="flex items-start gap-2 text-xs text-gray-500">
                <User className="h-3.5 w-3.5 text-[#C7A24A] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <span className="font-medium">Written by:</span>{' '}
                  <a href={BLOG.authorUrl} className="text-[#0f4a9b] font-semibold underline hover:text-[#0a3a79]">{BLOG.author}</a>
                  <span className="block sm:inline">{' '}<a href={BLOG.authorUrl} className="text-gray-500 hover:text-[#0f4a9b]">| {BLOG.authorRole}</a></span>
                </span>
              </div>
              <div className="flex items-start gap-2 text-xs text-gray-500">
                <User className="h-3.5 w-3.5 text-[#C7A24A] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <span className="font-medium">Reviewed by:</span>{' '}
                  <a href={BLOG.reviewerUrl} className="text-[#0f4a9b] font-semibold underline hover:text-[#0a3a79]">{BLOG.reviewer}</a>
                  <span className="block sm:inline">{' '}<span className="text-gray-500">| {BLOG.reviewerRole}</span></span>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-400 pt-1">
                <time dateTime={BLOG.datePublished} className="flex items-center gap-1.5 min-w-0">
                  <Calendar className="h-3.5 w-3.5 text-[#C7A24A] shrink-0" />
                  <span className="leading-snug">Published {BLOG.publishedText}</span>
                </time>
                <span className="text-gray-300" aria-hidden="true">|</span>
                <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-[#C7A24A] shrink-0" /><span>{BLOG.readTime}</span></span>
                <SocialShare url={shareUrl} title={BLOG.title} />
              </div>
            </div>
          </motion.div>

          <figure className="my-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-[16/9] bg-slate-100">
              <img src={BLOG.heroImage} alt={BLOG.heroAlt} width={1344} height={752} className="w-full h-full object-cover block" loading="eager" fetchPriority="high" />
            </div>
            <figcaption className="mt-2 text-center text-xs text-gray-400 italic">{BLOG.heroCaption}</figcaption>
          </figure>

          <TOC open={tocOpen} setOpen={setTocOpen} />

          {/* Opening */}
          <div className={proseCls}>
            <p>
              Ask a science teacher in Dubai or Abu Dhabi where students drop easy marks, and graphs come up every time. The physics is understood, the results table is complete, and then the graph loses two or three marks: a scale that squeezes the points into a corner, an axis with no unit, or a line of best fit drawn dot to dot.
            </p>
            <p>
              Those marks are some of the most predictable on the paper. The rules for plotting a graph and drawing a line of best fit are the same in Physics, Chemistry and Biology, and the same at IGCSE and A-Level. Learn them once and they pay off in every science exam your child sits.
            </p>
          </div>

          {/* Quick answer */}
          <div className="my-6 p-4 sm:p-5 rounded-2xl text-white shadow-md" style={{ background: THEME_GRADIENT }}>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-[#F5D77F] font-extrabold mb-1.5">Quick answer</span>
            <p className="text-[13.5px] leading-relaxed text-white/95">
              To draw a line of best fit, decide first whether the points follow a straight line or a curve. Then draw one thin, continuous line with roughly the same number of points above and below it, spread along its length. Ignore any anomalous point and circle it. Never join the points dot to dot, and never force the line through the origin unless the data head there.
            </p>
          </div>

          {/* 01 */}
          <SectionHeading num="01" id="where-graph-marks-come-from">Where graph marks come from</SectionHeading>
          <div className={proseCls}>
            <p>
              A graph question is rarely worth one mark. Mark schemes usually split it into separate marks, so a student can lose some and keep others:
            </p>
          </div>
          <ResponsiveTable
            headers={['Mark for', 'What earns it', 'Common way to lose it']}
            widths={['w-[22%]', 'w-[39%]', 'w-[39%]']}
            rows={[
              ['Axes', 'Both axes labelled with the quantity and its unit, for example time / s', 'Writing only "time", or putting the variables on the wrong axes'],
              ['Scale', 'A regular scale that makes the points fill most of the grid', 'Awkward scales (going up in 3s or 7s) or points squeezed into one corner'],
              ['Plotting', 'Every point placed accurately, usually within half a small square', 'Misreading the scale, or crosses too large to place precisely'],
              ['Line', 'One thin line or smooth curve of best fit', 'Dot to dot, a thick or doubled line, or a line forced through the origin'],
            ]}
          />
          <div className={proseCls}>
            <p>
              In Cambridge IGCSE Physics, Chemistry and Biology, these marks appear most often in Paper 5 (the practical test) and Paper 6 (Alternative to Practical), which many UAE schools use. Pearson Edexcel International GCSE tests the same skills inside its written papers, and at A-Level they return in Cambridge Physics Papers 3 and 5, in Pearson Edexcel International A Level Units 3 and 6, and in the practical endorsement for UK A-Levels. Our guide to <a href="/blogs/command-words-igcse-a-level-exams" className={linkCls}>command words</a> explains why "plot" and "sketch" ask for different things.
            </p>
          </div>

          {/* 02 */}
          <SectionHeading num="02" id="axes-scale-plotting">Before the line: axes, scale and plotting</SectionHeading>
          <div className={proseCls}>
            <p>
              A good line of best fit depends on a good graph. Most of the work happens before the ruler touches the paper.
            </p>
            <CheckList
              items={[
                <><strong>Put the variables on the right axes.</strong> The variable you changed (independent) goes on the x-axis; the one you measured (dependent) goes on the y-axis.</>,
                <><strong>Label each axis with a quantity and a unit.</strong> Write "length / cm" or "temperature / °C". A label with no unit usually loses the axes mark.</>,
                <><strong>Choose a scale that uses the grid.</strong> Aim for the plotted points to cover at least half of the grid in each direction. Use steps of 1, 2, 5 or 10 so each small square is easy to read.</>,
                <><strong>Start from zero only if it helps.</strong> If the readings run from 40 to 90, a scale from 0 wastes half the grid. Start the axis near the smallest value instead, and mark the break clearly.</>,
                <><strong>Plot with small, neat crosses.</strong> Use a sharp pencil, so each cross sits within half a small square of the true value and can be corrected cleanly.</>,
              ]}
            />
          </div>
          <BlogFigure
            src="/images/blogs/student-plotting-line-of-best-fit-graph-paper.webp"
            alt="Student drawing a line of best fit with a clear ruler on graph paper, with neat crosses plotted, one anomaly circled and a results table beside the graph"
            caption="Small crosses, a clear ruler and the anomaly circled before the line is drawn."
          />

          {/* 03 */}
          <SectionHeading num="03" id="how-to-draw-line-of-best-fit">How to draw a line of best fit, step by step</SectionHeading>
          <div className={proseCls}>
            <CheckList
              items={[
                <><strong>Step 1: Look at the pattern.</strong> Before drawing anything, decide whether the points form a straight line or a curve.</>,
                <><strong>Step 2: Spot anomalies.</strong> Find any point that clearly does not fit the pattern, circle it, and leave it out of the line.</>,
                <><strong>Step 3: Balance the points.</strong> Place a clear ruler so roughly the same number of points sit above and below it, spread along the whole line, not all above at one end.</>,
                <><strong>Step 4: Draw one thin line.</strong> Use a sharp pencil and draw a single continuous line across the range of the data. Do not sketch, double back or go over it twice.</>,
                <><strong>Step 5: Extend only when asked.</strong> Extend the line beyond the data only if the question needs an intercept or a value outside the range.</>,
              ]}
            />
          </div>
          <BestFitCompare />
          <NarrativeBox label="TUTOR TIP">
            The line does not have to pass through any point at all. Students who aim for the first and last points usually draw a line that is too steep or too shallow.
          </NarrativeBox>

          {/* 04 */}
          <SectionHeading num="04" id="straight-or-curve">Straight line or curve?</SectionHeading>
          <div className={proseCls}>
            <p>
              Not every line of best fit is straight. If the points clearly bend, as they do for the cooling of hot water or the rate of a reaction slowing down, draw one smooth curve freehand. A curve of best fit follows the same rules as a straight one: smooth, thin, balanced points, and no sharp corners.
            </p>
            <p>
              The mistake to avoid is forcing a ruler through curved data because "lines are easier". If the points sit above the line at both ends and below it in the middle, the data are curved and a straight line will lose the mark.
            </p>
          </div>
          <CurveVsLine />

          {/* 05 */}
          <SectionHeading num="05" id="anomalous-results">What to do with anomalous results</SectionHeading>
          <div className={proseCls}>
            <p>
              An anomalous result is a reading that does not fit the pattern of the others, often caused by a timing slip or a misread scale. On the graph, circle it and draw the line of best fit as if it were not there. Do not bend or tilt the line towards it.
            </p>
            <p>
              Exam questions often follow up with "identify the anomalous result" or "suggest how the experiment could be improved". A good answer names the reading, suggests a likely cause, and says the measurement should be repeated. That turns the anomaly into marks rather than a lost line.
            </p>
          </div>

          {/* 06 */}
          <SectionHeading num="06" id="gradient-and-intercept">Using the line: gradient and intercept</SectionHeading>
          <div className={proseCls}>
            <p>
              Many questions then ask for the gradient or the intercept. To find the gradient, draw a large triangle on the line, ideally covering more than half of it, and read both coordinates from points on the line, not from your data. Show the triangle and the values you used. Our guide to <a href="/blogs/what-does-gradient-mean-maths-physics" className={linkCls}>what the gradient means</a> explains how to give it the right unit and interpret it.
            </p>
          </div>
          <GradientTriangle />
          <div className={proseCls}>
            <p>
              If the question asks where the line crosses an axis, extend it carefully with the ruler and read the value. Our article on <a href="/blogs/what-does-y-intercept-mean-maths" className={linkCls}>the y-intercept</a> covers when that value means something physical, and <a href="/blogs/area-under-graph-meaning-physics-maths" className={linkCls}>the area under a graph</a> covers the third thing examiners ask about.
            </p>
            <p>
              At A-Level and IB, the graph often carries error bars, and you are asked for the uncertainty in the gradient as well. Our guide to <a href="/blogs/how-to-calculate-percentage-uncertainty-physics" className={linkCls}>calculating percentage uncertainty</a> shows how to draw the worst acceptable line and turn it into an uncertainty.
            </p>
            <p>
              Graph skills improve fastest with marked practice on real past papers. A <a href="/physics" className={linkCls}>physics tutor</a>, or a <a href="/chemistry" className={linkCls}>chemistry</a> or <a href="/biology" className={linkCls}>biology</a> specialist, can mark your child’s graphs the way an examiner would and show exactly which of the four marks went missing. Families in Dubai can book a <a href="/chemistry-tutor-dubai" className={linkCls}>chemistry tutor in Dubai</a> or a <a href="/biology-tutor-dubai" className={linkCls}>biology tutor in Dubai</a> for this kind of practical-skills work.
            </p>
          </div>

          {/* FAQs */}
          <SectionHeading num="07" id="faqs">Frequently asked questions</SectionHeading>
          <div className="space-y-3 my-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="border border-slate-200 rounded-2xl overflow-hidden transition-all bg-white">
                  <h3 className="m-0">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full text-start p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-[#0a1f3d] text-sm sm:text-base hover:bg-slate-50 transition cursor-pointer"
                      aria-expanded={isOpen}
                      aria-controls={`lbf-faq-${index}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[#0f4a9b] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  {/* Always in the HTML (indexable); shown when open */}
                  <div id={`lbf-faq-${index}`} hidden={!isOpen} className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sources */}
          <SectionHeading num="08" id="sources">Sources and further reading</SectionHeading>
          <div className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed my-4 bg-[#f8fafd] p-5 rounded-2xl border border-slate-200">
            <p>
              <strong>Cambridge International:</strong>{' '}
              <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-physics-0625/" target="_blank" rel="noopener noreferrer" className={linkCls}>Cambridge IGCSE Physics (0625) syllabus and practical skills</a>.
            </p>
            <p>
              <strong>Pearson Edexcel:</strong>{' '}
              <a href="https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Exam-materials/WPH13_01_pef_20210113.pdf" target="_blank" rel="noopener noreferrer" className={linkCls}>International A Level Physics Unit 3 examiner report</a>, including comments on plotting and lines of best fit.
            </p>
            <p>Your child’s own past papers and mark schemes show exactly how graph marks are split for their board and paper.</p>
          </div>

          {/* CTA */}
          <div className="my-10 rounded-2xl p-6 sm:p-8 border border-white/10 text-white text-center relative overflow-hidden shadow-xl"
            style={{ background: 'linear-gradient(135deg, #0a1f3d 0%, #0f3a7a 60%, #1e5ba8 100%)' }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C7A24A]/20 border border-[#C7A24A]/30 text-[#f0c96a] rounded-full mb-3 text-[10px] font-extrabold tracking-wider uppercase">
              FIRST SESSION
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white mb-2 leading-snug max-w-xl mx-auto">
              Losing marks on science graphs?
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 max-w-lg mx-auto">
              A physics, chemistry or biology specialist can mark your child’s graphs and practical answers against the real mark scheme, then fix scales, plotting and lines of best fit before the next mock. Lessons are online and 1-to-1, and every first 1-hour lesson includes a free 15-minute orientation.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
              <a href={BOOKING_URL}
                className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[210px] h-11 px-6 rounded-full font-bold text-white hover:brightness-110 transition text-sm shadow-md whitespace-nowrap"
                style={{ background: 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)' }}>
                Book First Session
              </a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Ustaad about science graph skills"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[210px] h-11 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-bold text-sm transition shadow-md whitespace-nowrap">
                <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp Us
              </a>
            </div>
            <p className="mt-4 text-[11px] text-white/70">
              Science support by city: <a href="/physics-tutor-dubai" className="underline hover:text-white">Physics tutors in Dubai</a> · <a href="/physics-tutor-abu-dhabi" className="underline hover:text-white">Physics tutors in Abu Dhabi</a> · <a href="/physics-tutor-al-ain" className="underline hover:text-white">Physics tutors in Al Ain</a> · <a href="/chemistry-tutor-dubai" className="underline hover:text-white">Chemistry tutors in Dubai</a> · <a href="/biology-tutor-dubai" className="underline hover:text-white">Biology tutors in Dubai</a>
            </p>
          </div>

          {/* Author & Reviewer */}
          <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-[#f8fafd]">
              <div className="flex items-center gap-1.5 mb-2">
                <User className="h-3.5 w-3.5 text-[#0f4a9b]" />
                <span className="text-[11px] font-bold text-[#0f4a9b] uppercase tracking-wider">About the Author</span>
              </div>
              <a href={BLOG.authorUrl} className="font-bold text-xs text-[#0a1f3d] hover:text-[#0f4a9b] block mb-1">{BLOG.author}</a>
              <p className="text-xs text-gray-500 leading-relaxed">
                Cambridge Certified Teacher with a Master’s in Statistics and 9 years teaching Maths, Physics and Statistics across IGCSE, GCSE, A-Level and IB in Dubai and Abu Dhabi. Specialises in practical skills, data handling and mark-scheme precision.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 bg-[#f8fafd]">
              <div className="flex items-center gap-1.5 mb-2">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0f4a9b]" />
                <span className="text-[11px] font-bold text-[#0f4a9b] uppercase tracking-wider">Reviewed By</span>
              </div>
              <a href={BLOG.reviewerUrl} className="font-bold text-xs text-[#0a1f3d] hover:text-[#0f4a9b] block mb-1">{BLOG.reviewer}</a>
              <p className="text-xs text-gray-500 leading-relaxed">Ustaad Editorial Team. Every guide is checked for accuracy and parent clarity before it is published.</p>
            </div>
          </div>

          {/* Related */}
          <div className="my-8 p-5 rounded-2xl border border-slate-200 bg-white">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0f4a9b] mb-3">Related Guides on Academic &amp; Exam Skills</h3>
            <div className="space-y-2 text-xs">
              {RELATED_GUIDES.map((guide) => (
                <a key={guide.slug} href={`/blogs/${guide.slug}`}
                  className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-gray-700 hover:text-[#0f4a9b] transition group">
                  <span className="font-semibold">{guide.title}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="my-8 pt-6 border-t border-slate-100">
            <span className="text-xs font-bold text-gray-400 block mb-2 uppercase tracking-wider">Tags</span>
            <div className="flex flex-wrap gap-1.5">
              {BLOG.tags.map((tag) => (
                <span key={tag} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-gray-600">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}
