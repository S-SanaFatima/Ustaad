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
  Ruler,
} from 'lucide-react';
import { Layout } from './shared';
import SEOHead from './shared/SEOHead';
import { breadcrumbSchema, articleSchema } from './shared/schemas';

/*
 * Target keywords: how to calculate percentage uncertainty (primary), percentage uncertainty formula,
 * absolute uncertainty, combining uncertainties, uncertainty in gradient, worst acceptable line,
 * A-Level physics uncertainties.
 * Owner page for calculating and combining measurement uncertainties. Graph-drawing technique stays with
 * /blogs/how-to-draw-line-of-best-fit; meaning of gradient and intercept with
 * /blogs/what-does-gradient-mean-maths-physics and /blogs/what-does-y-intercept-mean-maths.
 * /physics-tutor-dubai covers uncertainties as a service (commercial intent), not as a how-to.
 */

const BOOKING_URL = '/contact#form';
const WA_URL =
  'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%20read%20your%20guide%20to%20percentage%20uncertainty%20and%20would%20like%20to%20ask%20about%20physics%20lessons.';

const THEME_GRADIENT = 'linear-gradient(90deg, #0f4a9b 0%, #1e5ba8 100%)';

const BLOG = {
  title: 'How to Calculate Percentage Uncertainty in Physics | Ustaad',
  h1: 'How to Calculate Percentage Uncertainty in Physics: Readings, Combined Answers and Graphs',
  titleLine1: 'How to Calculate Percentage Uncertainty in Physics:',
  titleLine2: 'Readings, Combined Answers and Graphs',
  categoryBadge: 'USTAAD UAE · ACADEMIC & EXAM SKILLS',
  slug: 'how-to-calculate-percentage-uncertainty-physics',
  description:
    'How to calculate percentage uncertainty in physics: one reading, repeated readings, combining uncertainties and the gradient from a graph, with worked examples.',
  subtitle:
    'Uncertainty questions are worth steady marks on A-Level and IB practical papers, and students lose them for the same few reasons. This guide works through each step with real numbers: one reading, repeated readings, a calculated answer and a gradient.',
  heroImage: '/images/blogs/how-to-calculate-percentage-uncertainty-physics-hero.webp',
  heroAlt:
    'Student in a Dubai school physics lab measuring the diameter of a thin copper wire with a micrometer screw gauge, with a results table, calculator and metre rule on the bench',
  heroCaption: 'A wire diameter of 0.42 mm measured to ±0.01 mm already carries a 2.4% uncertainty.',
  datePublished: '2026-12-07',
  dateModified: '2026-12-07',
  publishedText: '7 December 2026',
  author: 'Tabraiz Khan',
  authorRole: 'Cambridge Certified Maths & Physics Specialist',
  authorUrl: '/tutors/tabraiz-khan',
  reviewer: 'Ustaad Editorial Team',
  reviewerRole: 'Every guide is checked for accuracy and clarity',
  reviewerUrl: '/editorial',
  readTime: '9 min read',
  tags: [
    'Physics',
    'Uncertainties',
    'Practical Skills',
    'A-Level Physics',
    'IB Physics',
    'Graphs',
    'Exam Technique',
  ],
};

const FAQS = [
  {
    q: 'Is percentage uncertainty the same as percentage error?',
    a: 'No. Percentage uncertainty describes how far your own measurement could reasonably be out, based on your instruments and readings. Percentage error (often called percentage difference) compares your final result with an accepted value, such as a textbook value for g. A result can have a small uncertainty and still be far from the accepted value if there is a systematic error.',
  },
  {
    q: 'Can a percentage uncertainty be more than 100%?',
    a: 'Yes. If the absolute uncertainty is larger than the value itself, the percentage uncertainty is over 100%. It usually means the quantity measured was far too small for the instrument, for example timing a single fast oscillation by hand. The fix is to measure something larger, such as many oscillations.',
  },
  {
    q: 'What is the uncertainty in a digital meter reading?',
    a: 'A common starting point is ±1 in the last digit shown, so a voltmeter reading of 2.47 V would be ±0.01 V. If the reading flickers between values, use the range of the flicker instead. Some mark schemes accept other reasonable values, so follow what your teacher and past mark schemes for your board show.',
  },
  {
    q: 'Does taking repeat readings reduce the uncertainty?',
    a: 'Repeating readings and averaging reduces the effect of random errors, such as reaction time, and helps you spot anomalies. It does not remove systematic errors, such as a zero error on a micrometer or a stopwatch started late every time. Those have to be found and corrected, not averaged away.',
  },
  {
    q: 'Should I give an uncertainty to one or two significant figures?',
    a: 'Usually one significant figure, sometimes two when the first digit is 1. Then round the value so its last digit sits in the same decimal place as the uncertainty. Always check the question: if it asks for an answer to a set number of significant figures, give exactly that.',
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
  { label: 'Absolute, fractional and percentage uncertainty', id: 'types-of-uncertainty' },
  { label: 'The uncertainty in a single reading', id: 'single-reading' },
  { label: 'Repeated readings: half the range', id: 'repeated-readings' },
  { label: 'How to calculate percentage uncertainty', id: 'calculate-percentage-uncertainty' },
  { label: 'Combining uncertainties in a calculated answer', id: 'combining-uncertainties' },
  { label: 'Uncertainty in a gradient and intercept', id: 'gradient-uncertainty' },
  { label: 'Writing the final answer', id: 'final-answer' },
  { label: 'Where uncertainty is assessed', id: 'exam-boards' },
  { label: 'Frequently asked questions', id: 'faqs' },
  { label: 'Sources and further reading', id: 'sources' },
];

const RELATED_GUIDES = [
  { slug: 'how-to-draw-line-of-best-fit', title: 'How to Draw a Line of Best Fit: The Graph Marks Science Students Lose' },
  { slug: 'what-does-gradient-mean-maths-physics', title: 'What Does the Gradient Actually Mean? From Maths to Physics' },
  { slug: 'igcse-physics-formulas-exam', title: 'Why IGCSE Physics Formulas Stop Working in Exams' },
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

/* A formula or worked line, set apart from the prose */
function Formula({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="my-5 rounded-xl border-s-4 border-[#0f4a9b] bg-[#f8fafd] px-4 py-3">
      {label && <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0f4a9b]/70 mb-1">{label}</span>}
      <div className="text-[13.5px] sm:text-[14.5px] text-[#0a1f3d] font-semibold leading-relaxed">{children}</div>
    </div>
  );
}

/* Coded graphic: error bars, line of best fit and worst acceptable line */
const UNC_PTS: [number, number][] = [[1, 3.1], [2, 5.4], [3, 7.6], [4, 10.6], [5, 12.9], [6, 15.6]];
const UNC_ERR = 0.6;
const ux = (x: number) => 46 + x * 44;
const uy = (y: number) => 196 - y * 10.5;
const BEST = (x: number) => 2.514 * x + 0.4;
const WORST = (x: number) => 2.74 * x - 0.24;

function WorstLineGraph() {
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-white p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">Best fit and worst acceptable line</span>
      <p className="text-[12px] text-gray-500 mb-3">Six readings with error bars of ±0.6. The dashed line is the steepest straight line that still passes through every error bar.</p>
      <svg viewBox="0 0 340 220" className="w-full h-auto max-w-xl mx-auto block" role="img"
        aria-label="Graph with six points and vertical error bars. A solid line of best fit has gradient 2.51. A dashed worst acceptable line, steeper, has gradient 2.74 and still passes through every error bar.">
        <g stroke="#e2e8f0" strokeWidth="0.6">
          {[1, 2, 3, 4, 5, 6].map((x) => <line key={`vx${x}`} x1={ux(x)} y1={uy(0)} x2={ux(x)} y2={uy(17)} />)}
          {[4, 8, 12, 16].map((y) => <line key={`hy${y}`} x1={ux(0)} y1={uy(y)} x2={ux(6.6)} y2={uy(y)} />)}
        </g>
        <g stroke="#94a3b8" strokeWidth="1.2">
          <line x1={ux(0)} y1={uy(0)} x2={ux(6.6)} y2={uy(0)} />
          <line x1={ux(0)} y1={uy(0)} x2={ux(0)} y2={uy(17)} />
        </g>
        <g fontSize="9" fill="#64748b" textAnchor="middle">
          {[0, 1, 2, 3, 4, 5, 6].map((x) => <text key={`tx${x}`} x={ux(x)} y={uy(0) + 12}>{x}</text>)}
        </g>
        <g fontSize="9" fill="#64748b" textAnchor="end">
          {[0, 4, 8, 12, 16].map((y) => <text key={`ty${y}`} x={ux(0) - 5} y={uy(y) + 3}>{y}</text>)}
        </g>
        <line x1={ux(0)} y1={uy(BEST(0))} x2={ux(6.4)} y2={uy(BEST(6.4))} stroke="#0f4a9b" strokeWidth="1.8" />
        <line x1={ux(0.1)} y1={uy(WORST(0.1))} x2={ux(6.3)} y2={uy(WORST(6.3))} stroke="#b4432f" strokeWidth="1.6" strokeDasharray="5 4" />
        {UNC_PTS.map(([x, y]) => (
          <g key={x} stroke="#0a1f3d" strokeWidth="1.4" strokeLinecap="round">
            <line x1={ux(x)} y1={uy(y - UNC_ERR)} x2={ux(x)} y2={uy(y + UNC_ERR)} />
            <line x1={ux(x) - 4} y1={uy(y - UNC_ERR)} x2={ux(x) + 4} y2={uy(y - UNC_ERR)} />
            <line x1={ux(x) - 4} y1={uy(y + UNC_ERR)} x2={ux(x) + 4} y2={uy(y + UNC_ERR)} />
            <line x1={ux(x) - 3} y1={uy(y) - 3} x2={ux(x) + 3} y2={uy(y) + 3} />
            <line x1={ux(x) - 3} y1={uy(y) + 3} x2={ux(x) + 3} y2={uy(y) - 3} />
          </g>
        ))}
      </svg>
      <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-[12px] text-gray-600">
        <span className="flex items-center gap-2"><span className="inline-block w-6 h-0.5 bg-[#0f4a9b]" /> Line of best fit: gradient 2.51, intercept 0.40</span>
        <span className="flex items-center gap-2"><span className="inline-block w-6 border-t-2 border-dashed border-[#b4432f]" /> Worst acceptable line: gradient 2.74, intercept −0.24</span>
      </div>
    </figure>
  );
}

export default function PercentageUncertaintyBlog() {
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
              timeRequired: 'PT9M',
            }),
            articleSection: 'Academic & Exam Skills',
            keywords: 'how to calculate percentage uncertainty, percentage uncertainty formula, absolute uncertainty, combining uncertainties, uncertainty in gradient, worst acceptable line, A-Level physics uncertainties',
          },
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blogs' },
            { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' },
            { name: 'How to Calculate Percentage Uncertainty', url: canonical },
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
          <span className="text-[#0f4a9b] font-semibold truncate max-w-[180px]">Percentage Uncertainty</span>
        </div>
      </div>

      <article className="pt-7 pb-16 bg-white antialiased">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0f4a9b]/6 rounded-full mb-3 border border-[#0f4a9b]/10">
              <Ruler className="h-3.5 w-3.5 text-[#0f4a9b]" />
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
              A Year 12 student in Abu Dhabi finishes a resistivity experiment, gets a sensible answer of 8.0 × 10<sup>−7</sup> Ω m, and then reaches the last part of the question: &ldquo;Determine the percentage uncertainty in your value.&rdquo; She adds the absolute uncertainties of her readings together, millimetres to ohms to metres, gets a number that means nothing, and loses both marks.
            </p>
            <p>
              Learning how to calculate percentage uncertainty is less about difficult maths than about a handful of rules applied in the right order. Students who know the rules pick up these marks on almost every practical paper. Students who half-know them lose marks to the same few slips, year after year.
            </p>
          </div>

          {/* Quick answer */}
          <div className="my-6 p-4 sm:p-5 rounded-2xl text-white shadow-md" style={{ background: THEME_GRADIENT }}>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-[#F5D77F] font-extrabold mb-1.5">Quick answer</span>
            <p className="text-[13.5px] leading-relaxed text-white/95">
              Percentage uncertainty = (absolute uncertainty ÷ measured value) × 100%. When you add or subtract quantities, add their absolute uncertainties. When you multiply or divide, add their percentage uncertainties. When a quantity is raised to a power, multiply its percentage uncertainty by that power. Round the final uncertainty to one significant figure.
            </p>
          </div>

          {/* 01 */}
          <SectionHeading num="01" id="types-of-uncertainty">Absolute, fractional and percentage uncertainty</SectionHeading>
          <div className={proseCls}>
            <p>
              An uncertainty is not a mistake. It is an honest statement of the range within which the true value probably lies. A length written as 25.0 ± 0.1 cm means the true length is probably between 24.9 cm and 25.1 cm. The same uncertainty can be written three ways:
            </p>
          </div>
          <ResponsiveTable
            headers={['Form', 'What it is', 'Example: 25.0 ± 0.1 cm']}
            widths={['w-[22%]', 'w-[44%]', 'w-[34%]']}
            rows={[
              ['Absolute', 'The ± value, in the same units as the measurement', '±0.1 cm'],
              ['Fractional', 'Absolute uncertainty divided by the value, no units', '0.1 ÷ 25.0 = 0.004'],
              ['Percentage', 'The fractional uncertainty × 100', '0.4%'],
            ]}
          />
          <div className={proseCls}>
            <p>
              Absolute uncertainty tells you about the measurement. Percentage uncertainty tells you how much that measurement matters. An uncertainty of ±0.1 cm is tiny on a 25 cm length but enormous on a 0.5 cm length, where it becomes 20%.
            </p>
          </div>

          {/* 02 */}
          <SectionHeading num="02" id="single-reading">The uncertainty in a single reading</SectionHeading>
          <div className={proseCls}>
            <p>
              When you take one reading, the starting point is the resolution of the instrument: the smallest change it can show. These are the conventions most schools teach, and they match the reasoning that examiners expect:
            </p>
            <CheckList
              items={[
                <><strong>Analogue scale read once</strong>, such as a thermometer or measuring cylinder: often taken as half the smallest division. A thermometer marked every 1 °C gives ±0.5 °C.</>,
                <><strong>Length from a ruler</strong>: two readings are involved, one at each end, so many teachers use ±1 mm for a millimetre rule rather than ±0.5 mm.</>,
                <><strong>Digital meter</strong>: ±1 in the last digit shown, so 2.47 V becomes ±0.01 V.</>,
                <><strong>Micrometer screw gauge</strong>: usually ±0.01 mm. Check for a zero error before you start.</>,
              ]}
            />
            <p>
              The resolution is only the minimum. A hand-held stopwatch reads to 0.01 s, but your reaction time is closer to 0.1 to 0.2 s, so a realistic uncertainty for a hand-timed reading is around ±0.1 to ±0.2 s. Examiners reward students who notice when the method, not the instrument, limits the precision.
            </p>
          </div>

          {/* 03 */}
          <SectionHeading num="03" id="repeated-readings">Repeated readings: half the range</SectionHeading>
          <div className={proseCls}>
            <p>
              When you repeat a measurement, use the spread of the results. Take the mean as the value, and half the range as the absolute uncertainty.
            </p>
          </div>
          <Formula label="Repeated readings">
            Absolute uncertainty = (largest reading − smallest reading) ÷ 2
          </Formula>
          <div className={proseCls}>
            <p>
              Say a student times 20 swings of a pendulum five times and records 15.4 s, 15.8 s, 15.6 s, 15.7 s and 15.5 s. The mean is 15.6 s. The range is 15.8 − 15.4 = 0.4 s, so the uncertainty is ±0.2 s. The result is 15.6 ± 0.2 s.
            </p>
            <p>
              Leave out any reading you have identified as anomalous before you find the range, and say that you have done so. One careless reading should not set the uncertainty for the whole experiment.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/pendulum-timing-20-oscillations-repeated-readings.webp"
            alt="Student holding a stopwatch beside a pendulum on a clamp stand, with an empty notebook table headed Time for 20 oscillations ready for repeated readings"
            caption="Timing 20 oscillations and repeating the reading five times gives a value and an honest uncertainty."
          />

          {/* 04 */}
          <SectionHeading num="04" id="calculate-percentage-uncertainty">How to calculate percentage uncertainty, step by step</SectionHeading>
          <div className={proseCls}>
            <p>
              Once you have the absolute uncertainty, the percentage uncertainty is one line of working:
            </p>
          </div>
          <Formula label="Percentage uncertainty formula">
            Percentage uncertainty = (absolute uncertainty ÷ measured value) × 100%
          </Formula>
          <div className={proseCls}>
            <p>
              <strong>Example 1: a wire diameter.</strong> A micrometer gives d = 0.42 ± 0.01 mm. The percentage uncertainty is (0.01 ÷ 0.42) × 100 = 2.4%. Both numbers are in millimetres, so the units cancel. That is a check worth making every time.
            </p>
            <p>
              <strong>Example 2: why we time 20 swings, not one.</strong> Timing one swing of the pendulum above gives about 0.78 s with a reaction-time uncertainty of ±0.2 s: a percentage uncertainty of about 26%. Timing 20 swings gives 15.6 ± 0.2 s, which is about 1.3%. The period is still 15.6 ÷ 20 = 0.780 s, but its uncertainty is now ±0.010 s, because the absolute uncertainty is divided by 20 as well.
            </p>
            <p>
              This is the idea behind many &ldquo;suggest an improvement&rdquo; answers. Making the measured quantity larger, by timing more oscillations, measuring a longer length or using a larger mass, reduces the percentage uncertainty even when the instrument stays the same.
            </p>
          </div>
          <NarrativeBox label="STUDENT TAKEAWAY">
            If a question asks how to reduce the percentage uncertainty, the strongest answer usually names what to make larger and why, rather than just saying &ldquo;repeat the readings&rdquo;.
          </NarrativeBox>

          {/* 05 */}
          <SectionHeading num="05" id="combining-uncertainties">Combining uncertainties in a calculated answer</SectionHeading>
          <div className={proseCls}>
            <p>
              Most practical questions end with a quantity you calculate from several readings. The Cambridge A-Level syllabus describes this as assessing the uncertainty in a derived quantity by simple addition of absolute or percentage uncertainties. Which one you add depends on the operation:
            </p>
          </div>
          <ResponsiveTable
            headers={['Calculation', 'Rule', 'Example']}
            widths={['w-[24%]', 'w-[38%]', 'w-[38%]']}
            rows={[
              ['Add or subtract', 'Add the absolute uncertainties', '(5.0 ± 0.1) + (3.0 ± 0.2) = 8.0 ± 0.3'],
              ['Multiply or divide', 'Add the percentage uncertainties', '2% in V and 3% in I gives 5% in R = V/I'],
              ['Power, such as d²', 'Multiply the percentage uncertainty by the power', '2.4% in d gives 4.8% in d²'],
              ['Square root', 'Halve the percentage uncertainty', '4% in L gives 2% in √L'],
              ['Constant, such as π or 4', 'No uncertainty to add', 'π adds 0%'],
            ]}
          />
          <h3 className="mt-5 mb-1 text-base sm:text-lg font-extrabold text-[#0a1f3d]">Worked example: resistivity of a wire</h3>
          <div className={proseCls}>
            <p>
              Resistivity is ρ = RA ÷ L, where the cross-sectional area A = πd² ÷ 4. The wire is fixed along a metre rule, its resistance is measured with a multimeter and its diameter with a micrometer. A student measures:
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/resistivity-experiment-wire-metre-rule.webp"
            alt="Resistivity experiment on a school lab bench in Dubai: a thin wire taped along a metre rule, connected by crocodile clips to a digital multimeter and power supply, with a micrometer and a blank results table beside it"
            caption="A resistivity experiment: three readings, three uncertainties, one combined answer."
          />
          <ResponsiveTable
            headers={['Reading', 'Value and uncertainty', 'Percentage uncertainty']}
            widths={['w-[28%]', 'w-[36%]', 'w-[36%]']}
            rows={[
              ['Resistance R', '4.6 ± 0.1 Ω', '2.2%'],
              ['Diameter d (squared)', '0.42 ± 0.01 mm', '2.4% × 2 = 4.8%'],
              ['Length L', '0.800 ± 0.002 m', '0.25%'],
              ['Resistivity ρ', '7.97 × 10⁻⁷ Ω m', '2.2 + 4.8 + 0.25 ≈ 7.2%'],
            ]}
          />
          <div className={proseCls}>
            <p>
              The absolute uncertainty in ρ is 7.2% of 7.97 × 10<sup>−7</sup>, which is 0.57 × 10<sup>−7</sup> Ω m. Rounded, the answer is ρ = (8.0 ± 0.6) × 10<sup>−7</sup> Ω m. Notice that the diameter contributes two thirds of the total, because it is squared. That also answers the evaluation question: to improve this experiment, measure the diameter more precisely and at several points along the wire.
            </p>
          </div>
          <h3 className="mt-5 mb-1 text-base sm:text-lg font-extrabold text-[#0a1f3d]">The subtraction trap</h3>
          <div className={proseCls}>
            <p>
              A temperature rises from 21.0 °C to 24.5 °C, each reading ±0.5 °C. The rise is 3.5 °C, and the absolute uncertainties add to ±1.0 °C. That is a percentage uncertainty of about 29%, even though each thermometer reading on its own is only about 2%. Small differences between two large readings always carry large percentage uncertainties, which is why experiments are usually designed to produce a big change.
            </p>
          </div>

          {/* 06 */}
          <SectionHeading num="06" id="gradient-uncertainty">Uncertainty in a gradient and intercept: the worst acceptable line</SectionHeading>
          <div className={proseCls}>
            <p>
              At A-Level, many answers come from a graph rather than a formula. You plot each point with an <strong>error bar</strong> showing its absolute uncertainty, draw the line of best fit, then draw a <strong>worst acceptable line</strong>: the steepest or shallowest straight line that still passes through every error bar. Our guide to <a href="/blogs/how-to-draw-line-of-best-fit" className={linkCls}>drawing a line of best fit</a> covers the first line; this section covers the second.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/drawing-error-bars-on-graph-paper.webp"
            alt="Close-up of a student drawing vertical error bars with a pencil and ruler above and below six plotted crosses on graph paper, with a scientific calculator beside the page"
            caption="Draw every error bar before any line: each bar runs from the value minus its uncertainty to the value plus it."
          />
          <div className={proseCls}>
            <p>
              Once every error bar is in place, draw the line of best fit through them. Draw a worst acceptable line next: the steepest or shallowest line that still touches every bar.
            </p>
          </div>
          <WorstLineGraph />
          <div className={proseCls}>
            <p>
              Read both gradients using large triangles. Here the best-fit gradient is 2.51 and the worst acceptable gradient is 2.74. On Cambridge papers, the uncertainty in the gradient is usually the difference between the two:
            </p>
          </div>
          <Formula label="Gradient uncertainty">
            Uncertainty = 2.74 − 2.51 = 0.23, so gradient = 2.51 ± 0.23 (about 9%)
          </Formula>
          <div className={proseCls}>
            <p>
              The y-intercept works the same way: 0.40 from the best line and −0.24 from the worst line, an uncertainty of 0.64. Some other courses use half the difference between the steepest and shallowest lines instead, so check your board&apos;s mark schemes. If you are unsure what the gradient or intercept represents physically, our guides to <a href="/blogs/what-does-gradient-mean-maths-physics" className={linkCls}>the meaning of a gradient</a> and <a href="/blogs/what-does-y-intercept-mean-maths" className={linkCls}>the meaning of the y-intercept</a> explain both.
            </p>
          </div>

          {/* 07 */}
          <SectionHeading num="07" id="final-answer">Writing the final answer: significant figures and units</SectionHeading>
          <div className={proseCls}>
            <p>
              The last step is where many correct calculations still lose a mark:
            </p>
            <CheckList
              items={[
                'Round the absolute uncertainty to one significant figure (two if the first digit is 1).',
                'Round the value to the same decimal place as the uncertainty: 0.780 ± 0.010 s, not 0.78 ± 0.010 s.',
                'Give the value and its uncertainty the same unit and the same power of ten.',
                'Write a percentage uncertainty with a % sign and no unit, because it has none.',
                <>Use the <a href="/blogs/command-words-igcse-a-level-exams" className={linkCls}>command word</a>: &ldquo;calculate&rdquo; needs working, &ldquo;estimate&rdquo; accepts a reasoned approximation.</>,
              ]}
            />
          </div>

          {/* 08 */}
          <SectionHeading num="08" id="exam-boards">Where uncertainty is assessed in UAE schools</SectionHeading>
          <div className={proseCls}>
            <p>
              Students in British and IB schools across Dubai, Abu Dhabi, Sharjah and Al Ain meet this topic at different stages:
            </p>
          </div>
          <ResponsiveTable
            headers={['Course', 'Where it appears']}
            widths={['w-[34%]', 'w-[66%]']}
            rows={[
              ['Cambridge AS & A Level Physics (9702)', 'Topic 1.3, Errors and uncertainties, and the practical papers: Paper 3 (Advanced Practical Skills) and Paper 5 (Planning, Analysis and Evaluation).'],
              ['Pearson Edexcel International A Level Physics', 'Practical skills are tested in written units, including WPH13 and WPH16.'],
              ['IB Diploma Physics', 'Processing uncertainties in experimental work, including the Internal Assessment.'],
              ['IGCSE and GCSE Physics', 'The groundwork: resolution, repeat readings, averaging and anomalies. Combining percentage uncertainties is mainly an A-Level and IB skill.'],
            ]}
          />
          <div className={proseCls}>
            <p>
              Because the rules are the same across boards, past papers are the best practice once the steps are secure. Our guide to <a href="/blogs/how-to-read-examiner-reports-igcse-a-level" className={linkCls}>reading examiner reports</a> shows how to find the exact slips that cost marks on your board.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/online-physics-tutoring-error-bars-graph.webp"
            alt="Student in a UAE apartment in an online 1-to-1 physics lesson on a laptop, with the tutor on video and a shared whiteboard showing a line of best fit through error bars"
            caption="In an online lesson, the tutor and student work on the same graph in real time, one error bar at a time."
          />

          {/* FAQs */}
          <SectionHeading num="09" id="faqs">Frequently asked questions</SectionHeading>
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
                      aria-controls={`pu-faq-${index}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[#0f4a9b] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  {/* Always in the HTML (indexable); shown when open */}
                  <div id={`pu-faq-${index}`} hidden={!isOpen} className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sources */}
          <SectionHeading num="10" id="sources">Sources and further reading</SectionHeading>
          <div className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed my-4 bg-[#f8fafd] p-5 rounded-2xl border border-slate-200">
            <p>
              <strong>Cambridge International:</strong>{' '}
              <a href="https://www.cambridgeinternational.org/Images/664565-2025-2027-syllabus.pdf" target="_blank" rel="noopener noreferrer" className={linkCls}>AS &amp; A Level Physics 9702 syllabus, 2025 to 2027</a> (topic 1.3, Errors and uncertainties).
            </p>
            <p>
              <strong>Pearson Edexcel:</strong>{' '}
              <a href="https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/physics-2018.html" target="_blank" rel="noopener noreferrer" className={linkCls}>International Advanced Level Physics (2018)</a>.
            </p>
            <p>
              <strong>International Baccalaureate:</strong>{' '}
              <a href="https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/physics/" target="_blank" rel="noopener noreferrer" className={linkCls}>Diploma Programme Physics</a>.
            </p>
            <p>Conventions for reading uncertainties vary slightly between teachers and boards. Where your school or past mark schemes use a different convention, follow theirs.</p>
          </div>

          {/* CTA */}
          <div className="my-10 rounded-2xl p-6 sm:p-8 border border-white/10 text-white text-center relative overflow-hidden shadow-xl"
            style={{ background: 'linear-gradient(135deg, #0a1f3d 0%, #0f3a7a 60%, #1e5ba8 100%)' }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C7A24A]/20 border border-[#C7A24A]/30 text-[#f0c96a] rounded-full mb-3 text-[10px] font-extrabold tracking-wider uppercase">
              PHYSICS PRACTICAL SKILLS
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white mb-2 leading-snug max-w-xl mx-auto">
              Losing marks on uncertainty questions?
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 max-w-lg mx-auto">
              An Ustaad physics specialist works through your child&apos;s own past-paper answers, finds which step is going wrong, and practises it until it is secure. Lessons are online and 1-to-1 across the UAE, and every first 1-hour lesson includes a free 15-minute orientation.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
              <a href={BOOKING_URL}
                className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[210px] h-11 px-6 rounded-full font-bold text-white hover:brightness-110 transition text-sm shadow-md whitespace-nowrap"
                style={{ background: 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)' }}>
                Book First Session
              </a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Ustaad about physics lessons"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[210px] h-11 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-bold text-sm transition shadow-md whitespace-nowrap">
                <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp Us
              </a>
            </div>
            <p className="mt-4 text-[11px] text-white/70">
              Physics support: <a href="/physics" className="underline hover:text-white">Physics tutoring</a> · <a href="/physics-tutor-dubai" className="underline hover:text-white">Physics tutor Dubai</a> · <a href="/physics-tutor-abu-dhabi" className="underline hover:text-white">Physics tutor Abu Dhabi</a> · <a href="/physics-tutor-al-ain" className="underline hover:text-white">Physics tutor Al Ain</a> · <a href="/a-level" className="underline hover:text-white">A-Level tutoring</a> · <a href="/ib-curriculum" className="underline hover:text-white">IB tutoring</a> · <a href="/how-it-works" className="underline hover:text-white">How Ustaad works</a>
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
              <p className="text-xs text-gray-500 leading-relaxed">Ustaad Editorial Team. Every guide is checked for accuracy and clarity before it is published.</p>
            </div>
          </div>

          {/* Related */}
          <div className="my-8 p-5 rounded-2xl border border-slate-200 bg-white">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0f4a9b] mb-3">Related Guides on Academic & Exam Skills</h3>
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
