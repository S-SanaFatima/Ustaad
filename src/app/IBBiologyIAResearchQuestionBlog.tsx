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
  FlaskConical,
} from 'lucide-react';
import { Layout } from './shared';
import SEOHead from './shared/SEOHead';
import { breadcrumbSchema, articleSchema } from './shared/schemas';

/*
 * Target keyword: IB Biology IA research question (primary).
 * Secondary: IB Biology Internal Assessment, IB Biology IA ideas, Biology IA research question examples,
 * IB Biology IA variables, IB Biology IA methodology, IB Diploma Biology investigation.
 * Informational intent. The /biology and /biology-tutor-* pages target tutoring searches.
 */

const BOOKING_URL = '/contact#form';
const WA_URL =
  'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%20would%20like%20to%20ask%20about%20IB%20Biology%20tutoring.';

const THEME_GRADIENT = 'linear-gradient(90deg, #0f4a9b 0%, #1e5ba8 100%)';

const BLOG = {
  title: 'IB Biology IA Research Question: How to Write a Strong One',
  h1: 'IB Biology IA Research Question: How to Choose a Strong, Testable One',
  titleLine1: 'IB Biology IA Research Question:',
  titleLine2: 'How to Choose a Strong, Testable One',
  categoryBadge: 'USTAAD UAE | ACADEMIC & EXAM SKILLS',
  slug: 'ib-biology-ia-research-question',
  description:
    'How to choose a strong IB Biology IA research question: variables, feasibility, weak vs improved examples and common mistakes, for SL and HL students.',
  subtitle:
    'Most Biology IAs are won or lost before the first trial. Here is how to turn a broad idea into a focused, measurable research question, with weak and improved examples from enzymes, osmosis, photosynthesis and ecology.',
  heroImage: '/images/blogs/ib-biology-ia-research-question-student-lab.webp',
  heroAlt: 'IB Biology student planning an Internal Assessment research question beside test tubes in a water bath',
  heroCaption: 'A good research question tells you exactly what to change, what to measure, and on what.',
  datePublished: '2026-12-14',
  dateModified: '2026-12-14',
  publishedText: '14 December 2026',
  author: 'Nimra Shahzada',
  authorRole: 'Writer on learning and the psychology of studying',
  authorUrl: '/authors/nimra-shahzada',
  reviewer: 'Ustaad Editorial Team',
  reviewerRole: 'Every guide is checked for accuracy and clarity',
  reviewerUrl: '/editorial',
  readTime: '9 min read',
  tags: ['IB Biology', 'Internal Assessment', 'Research Question', 'Variables', 'Experimental Design', 'IB Diploma', 'SL and HL'],
};

const FAQS = [
  {
    q: 'How long should an IB Biology IA research question be?',
    a: 'Usually one sentence of roughly 25 to 50 words. It should name the independent variable and its range, the dependent variable and how it is measured, and the organism or material. Shorter is fine if nothing is missing.',
  },
  {
    q: 'Can I use a common IA topic like osmosis or enzymes?',
    a: 'Yes. Common topics are not banned. Because they are widely used, your range, context, method and analysis need to show your own thinking.',
  },
  {
    q: 'Can my research question change after I start?',
    a: 'Yes, especially after a pilot test. Record what changed and why, and agree it with your teacher before you collect your final data.',
  },
  {
    q: 'Is the IB Biology IA different at SL and HL?',
    a: 'No. The task, the four assessment criteria, the 3,000-word limit and the 20% weighting are the same at both levels.',
  },
  {
    q: 'Can I do my Biology IA with a database or simulation instead of a lab?',
    a: 'Many schools accept investigations based on published databases or simulations. Check with your teacher before choosing that route.',
  },
  {
    q: 'Can a tutor help with my IA?',
    a: 'A tutor can help you understand the biology, test whether an idea is workable and question your design. Under the IB’s academic integrity rules, they must not write, edit or design the investigation for you.',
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
  { label: 'What is the IB Biology IA?', id: 'what-is-the-ia' },
  { label: 'What makes a strong research question', id: 'strong-question' },
  { label: 'From broad topic to focused question', id: 'narrowing' },
  { label: 'Independent, dependent and controlled variables', id: 'variables' },
  { label: 'Choosing something measurable', id: 'measurable' },
  { label: 'Feasibility: equipment, time and safety', id: 'feasibility' },
  { label: 'Weak vs improved research questions', id: 'examples' },
  { label: 'Common mistakes', id: 'mistakes' },
  { label: 'Run a pilot before collecting data', id: 'pilot' },
  { label: 'Make the question match the analysis', id: 'alignment' },
  { label: 'Frequently asked questions', id: 'faqs' },
  { label: 'Sources and further reading', id: 'sources' },
];

const RELATED_GUIDES = [
  { slug: 'how-to-calculate-percentage-uncertainty-physics', title: 'How to Calculate Percentage Uncertainty: Readings, Combined Answers and Graphs' },
  { slug: 'how-to-draw-line-of-best-fit', title: 'How to Draw a Line of Best Fit: The Graph Marks Science Students Lose' },
  { slug: 'ib-exams-grade-boundaries-uae', title: 'IB Exams and Grade Boundaries Explained: How 1–7 Grades, 45 Points and Predicted Grades Work' },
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

function NarrativeBox({ label = 'KEY POINT', children }: { label?: string; children: React.ReactNode }) {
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

/* Coded graphic: narrowing a topic in four stages */
function NarrowingFunnel() {
  const stages = [
    { label: 'Topic', text: 'Enzymes', w: '100%' },
    { label: 'Area', text: 'Temperature and enzyme activity', w: '88%' },
    { label: 'Question', text: 'How does temperature affect amylase?', w: '76%' },
    { label: 'Research question', text: 'How does temperature (20, 30, 40, 50 and 60 °C) affect the rate of starch breakdown by fungal amylase, measured as the time taken for a sample to stop turning iodine blue-black?', w: '100%' },
  ];
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-[#f8fafd] p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">Narrowing one idea in four stages</span>
      <p className="text-[12px] text-gray-500 mb-4">Each stage answers more of: what will I change, what will I measure, and on what?</p>
      <div className="space-y-2">
        {stages.map((s, i) => {
          const last = i === stages.length - 1;
          return (
            <div key={s.label} className="mx-auto" style={{ width: s.w }}>
              <div className={`rounded-xl px-3.5 py-2.5 ${last ? 'bg-[#0f4a9b] text-white' : 'bg-white border border-slate-200 text-[#0a1f3d]'}`}>
                <span className={`block text-[10px] font-extrabold uppercase tracking-wider mb-0.5 ${last ? 'text-[#F5D77F]' : 'text-[#0f4a9b]/60'}`}>
                  {String(i + 1).padStart(2, '0')} · {s.label}
                </span>
                <span className={`block leading-snug ${last ? 'text-[12.5px] sm:text-[13px]' : 'text-[13px] font-bold'}`}>{s.text}</span>
              </div>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

/* Coded graphic: the parts of a research question, colour-coded */
function QuestionAnatomy() {
  const iv = 'rounded px-1 bg-[#0f4a9b]/12 text-[#0f4a9b] font-bold';
  const dv = 'rounded px-1 bg-[#C7A24A]/20 text-[#7A5E10] font-bold';
  const org = 'rounded px-1 bg-emerald-100 text-emerald-800 font-bold';
  const meas = 'rounded px-1 bg-slate-200 text-slate-700 font-bold';
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-white p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-3">Anatomy of a focused research question</span>
      <p className="text-[13.5px] sm:text-[14.5px] text-[#0a1f3d] leading-[2]">
        How does <span className={iv}>light intensity, varied by the distance of an LED lamp (10–50 cm)</span>, affect the <span className={dv}>rate of photosynthesis</span> in <span className={org}>spinach leaf discs</span>, <span className={meas}>measured as the time for 50% of discs to float</span> in 0.2% sodium hydrogen carbonate solution?
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 text-[11px] font-bold">
        <span className="rounded-md bg-[#0f4a9b]/12 text-[#0f4a9b] px-2 py-1.5 text-center">Independent variable + range</span>
        <span className="rounded-md bg-[#C7A24A]/20 text-[#7A5E10] px-2 py-1.5 text-center">Dependent variable</span>
        <span className="rounded-md bg-emerald-100 text-emerald-800 px-2 py-1.5 text-center">Organism or material</span>
        <span className="rounded-md bg-slate-200 text-slate-700 px-2 py-1.5 text-center">How it is measured</span>
      </div>
    </figure>
  );
}

/* Coded graphic: the alignment chain, as numbered steps */
function AlignmentChain() {
  const steps = [
    ['Research question', 'names the variables and the range'],
    ['Method', 'changes and measures exactly those variables'],
    ['Data table', 'records them with units and uncertainties'],
    ['Graph', 'plots the independent against the dependent variable'],
    ['Conclusion', 'answers the question in the same words, with theory'],
    ['Evaluation', 'discusses the weaknesses that affected those data'],
  ];
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-[#f8fafd] p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-3">Check the chain before you start</span>
      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {steps.map(([title, text], i) => (
          <li key={title} className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 px-3 py-2.5">
            <span className="shrink-0 w-6 h-6 rounded-full bg-[#0f4a9b] text-white text-[11px] font-extrabold flex items-center justify-center">{i + 1}</span>
            <span className="text-[12.5px] text-gray-700 leading-snug"><strong className="text-[#0a1f3d]">{title}</strong> {text}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export default function IBBiologyIAResearchQuestionBlog() {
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
            keywords: 'IB Biology IA research question, IB Biology Internal Assessment, IB Biology IA ideas, Biology IA research question examples, IB Biology IA variables, IB Biology IA methodology, IB Diploma Biology investigation',
          },
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blogs' },
            { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' },
            { name: 'IB Biology IA Research Question', url: canonical },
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
          <a href="/blogs/academic-exam-skills" className="hover:text-[#0f4a9b] transition truncate max-w-[150px]">Academic &amp; Exam Skills</a>
          <span>/</span>
          <span className="text-[#0f4a9b] font-semibold truncate max-w-[180px]">IB Biology IA Research Question</span>
        </div>
      </div>

      <article className="pt-7 pb-16 bg-white antialiased">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0f4a9b]/6 rounded-full mb-3 border border-[#0f4a9b]/10">
              <FlaskConical className="h-3.5 w-3.5 text-[#0f4a9b]" />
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
              Most IB Biology students do not lose marks on their Internal Assessment because they cannot do the practical. They lose them because the investigation was aimed at a question that was too broad, too vague or impossible to measure in a school lab.
            </p>
            <p>
              A strong IB Biology IA research question fixes most of those problems before you touch a pipette. This guide shows you how to build one, step by step, with weak and improved examples.
            </p>
          </div>

          {/* Quick answer */}
          <div className="my-6 p-4 sm:p-5 rounded-2xl text-white shadow-md" style={{ background: THEME_GRADIENT }}>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-[#F5D77F] font-extrabold mb-1.5">Quick answer</span>
            <p className="text-[13.5px] leading-relaxed text-white/95">
              A strong research question names one independent variable and its range, one dependent variable and how it is measured, and the organism or material. It must be safe and practical in a school lab, and you must be able to explain it with syllabus biology. If you can picture the graph from the question alone, it is probably focused enough.
            </p>
          </div>

          {/* 01 */}
          <SectionHeading num="01" id="what-is-the-ia">What is the IB Biology Internal Assessment?</SectionHeading>
          <div className={proseCls}>
            <p>
              For exams from 2025 onwards, the IB Biology Internal Assessment is a single task called the <strong>scientific investigation</strong>. According to the IB Biology guide:
            </p>
          </div>
          <ResponsiveTable
            headers={['Feature', 'Current requirement']}
            widths={['w-[34%]', 'w-[66%]']}
            rows={[
              ['Weighting', '20% of the final grade, at both SL and HL'],
              ['Length', 'A written report of no more than 3,000 words'],
              ['Criteria', 'Research design, Data analysis, Conclusion and Evaluation, each out of 6 (24 marks in total)'],
              ['Time', 'Around 10 hours of class time'],
              ['Marking', 'Marked by your teacher, with a sample moderated by the IB'],
            ]}
          />
          <div className={proseCls}>
            <p>
              The older criteria (Personal engagement, Exploration and Communication) no longer apply. If a website or an older student mentions them, they are describing the course as it was before 2025.
            </p>
            <p>
              The guide also lets students collaborate in small groups during data collection, but each student needs their <strong>own research question</strong> and writes their own report. Your school decides how it applies this, so follow your teacher&apos;s guidance on deadlines, group work and drafts.
            </p>
          </div>

          {/* 02 */}
          <SectionHeading num="02" id="strong-question">What makes a strong Biology IA research question?</SectionHeading>
          <div className={proseCls}>
            <p>
              The IB does not publish a template question. The points below are general academic standards that teachers and moderators look for under Research design, not official IB wording. A strong research question:
            </p>
            <CheckList
              items={[
                <><strong>Names one independent variable</strong> and the values or range you will test.</>,
                <><strong>Names one dependent variable</strong> and exactly how it will be measured.</>,
                <><strong>Identifies the organism, tissue or system</strong>, ideally down to species or source.</>,
                <><strong>Can be answered with numerical data</strong> that you can process and graph.</>,
                <><strong>Sits in a biological context</strong> you can explain with theory from the syllabus.</>,
              ]}
            />
          </div>
          <QuestionAnatomy />

          {/* 03 */}
          <SectionHeading num="03" id="narrowing">From a broad topic to a focused research question</SectionHeading>
          <div className={proseCls}>
            <p>
              Start broad and narrow in stages. At each stage, ask yourself: <em>what exactly will I change, what exactly will I measure, and on what?</em> The final version answers all three.
            </p>
          </div>
          <NarrowingFunnel />

          {/* 04 */}
          <SectionHeading num="04" id="variables">Identifying independent, dependent and controlled variables</SectionHeading>
          <div className={proseCls}>
            <CheckList
              items={[
                <><strong>Independent variable:</strong> the one factor you deliberately change. Choose at least five values across a sensible range, so you can see a trend rather than two points.</>,
                <><strong>Dependent variable:</strong> what you measure. It must be a number (time, volume, mass, absorbance, count), not &ldquo;how healthy the plant looks&rdquo;.</>,
                <><strong>Controlled variables:</strong> everything else that could affect the result. For each one, write how you will keep it constant and why it matters biologically.</>,
              ]}
            />
            <p>
              In the amylase example, the controlled variables include enzyme concentration, starch concentration, pH (held with a buffer), volumes and the source of the enzyme. &ldquo;Room temperature&rdquo; is not a controlled variable here, because temperature is the independent variable and is set by a water bath.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/enzyme-activity-temperature-graph-optimum.webp"
            alt="Graph of enzyme rate of reaction against temperature, rising to an optimum near 40 °C and falling steeply as the enzyme denatures"
            caption="A typical enzyme–temperature curve. A range of 20–60 °C covers both sides of the optimum, so the trend is clear."
          />

          {/* 05 */}
          <SectionHeading num="05" id="measurable">Choosing an investigation that is scientifically measurable</SectionHeading>
          <div className={proseCls}>
            <p>Some biology is hard to measure well in a school week. Prefer dependent variables that give repeatable numbers:</p>
            <CheckList
              items={[
                <><strong>Rates:</strong> gas produced, time to a colour change, change in mass per minute.</>,
                <><strong>Counts:</strong> stomata per mm², germinated seeds, floating leaf discs.</>,
                <><strong>Instrument readings:</strong> colorimeter absorbance, or oxygen and CO₂ from a data logger.</>,
              ]}
            />
            <p>
              Avoid outcomes that take weeks to appear, or that depend on your own judgement, unless you have a clear scoring scale. Plan <strong>at least three repeats for each value</strong> (five is safer) so you can calculate means, spread and uncertainty. Our guide to <a href="/blogs/how-to-calculate-percentage-uncertainty-physics" className={linkCls}>calculating percentage uncertainty</a> uses the same method you will need in your data analysis.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/ib-biology-ia-leaf-disc-photosynthesis-setup.webp"
            alt="Spinach leaf discs floating in beakers at different distances from an LED lamp, with a ruler, stopwatch and results notebook on a school lab bench"
            caption="The floating leaf disc method turns photosynthesis into a number you can time and repeat."
          />

          {/* 06 */}
          <SectionHeading num="06" id="feasibility">Feasibility: equipment, time and safety</SectionHeading>
          <div className={proseCls}>
            <p>Before you commit, check four things:</p>
            <CheckList
              items={[
                <><strong>Equipment:</strong> does your school have it, and can you book it? A colorimeter or data logger may be shared between classes.</>,
                <><strong>Time:</strong> can each trial be finished in one lesson? Twenty-five runs of 20 minutes is more than eight hours of data collection on its own.</>,
                <><strong>Materials:</strong> are fresh samples easy to get and consistent? A single batch of potatoes is more uniform than potatoes from mixed sources.</>,
                <><strong>Safety and ethics:</strong> the IB&apos;s guidelines for the use of animals in schools rule out investigations that harm animals, and work with human participants needs written consent. Microbiology is only acceptable with strains and procedures your school approves, never cultures taken from skin, mouths or the environment.</>,
              ]}
            />
            <p>Many schools also accept investigations built on published databases or simulations. Ask your teacher before choosing that route.</p>
          </div>

          {/* 07 */}
          <SectionHeading num="07" id="examples">Weak versus improved research questions</SectionHeading>
          <ResponsiveTable
            headers={['Area', 'Weak', 'Improved']}
            widths={['w-[16%]', 'w-[26%]', 'w-[58%]']}
            rows={[
              ['Osmosis', 'Does salt affect potatoes?', <>How does sucrose concentration (0.0, 0.2, 0.4, 0.6, 0.8 and 1.0 mol dm⁻³) affect the percentage change in mass of <em>Solanum tuberosum</em> cylinders after 30 minutes?</>],
              ['Photosynthesis', 'Does light affect photosynthesis?', 'How does light intensity, varied by the distance of an LED lamp from the sample (10–50 cm), affect the rate of photosynthesis in spinach leaf discs, measured as the time for 50% of discs to float in 0.2% sodium hydrogen carbonate solution?'],
              ['Respiration', 'Does sugar help yeast?', <>How does glucose concentration (0–10%) affect the volume of CO₂ produced by <em>Saccharomyces cerevisiae</em> in 10 minutes at 30 °C?</>],
              ['Ecology', 'Do plants grow less near paths?', 'How does distance from a school footpath (0–10 m) affect the percentage cover of grass in 0.25 m² quadrats?'],
              ['Plant growth', 'What helps seeds grow?', 'How does sodium chloride concentration (0–200 mmol dm⁻³) affect the percentage germination of mung bean seeds after 72 hours?'],
            ]}
          />
          <div className={proseCls}>
            <p>
              Every improved version names one variable to change, one quantity to measure, and the organism. Common topics such as osmosis are not banned, but they are widely used, so your range, context or design needs to show your own thinking. These are examples to learn from, not questions to copy.
            </p>
          </div>

          {/* 08 */}
          <SectionHeading num="08" id="mistakes">Common mistakes when choosing an IA topic</SectionHeading>
          <div className={proseCls}>
            <CheckList
              items={[
                <><strong>Two independent variables at once</strong>, such as &ldquo;temperature and pH&rdquo;. Choose one.</>,
                <><strong>A yes/no question.</strong> &ldquo;Does caffeine affect heart rate?&rdquo; invites a one-word answer, not a trend.</>,
                <><strong>Copying from an &ldquo;IA ideas&rdquo; list without adapting it.</strong> Moderators see these questions often. Your context and method should be your own.</>,
                <><strong>Outcomes you cannot measure</strong>, such as &ldquo;plant health&rdquo; or &ldquo;stress level&rdquo;.</>,
                <><strong>Too few values</strong> (three or fewer), which makes trends and uncertainty hard to judge.</>,
                <><strong>Ignoring theory.</strong> If you cannot explain <em>why</em> the variable should matter, your conclusion will be thin.</>,
              ]}
            />
          </div>

          {/* 09 */}
          <SectionHeading num="09" id="pilot">Improve the investigation before you collect data</SectionHeading>
          <div className={proseCls}>
            <p>Run a short <strong>pilot test</strong>. It costs one lesson and can save the whole IA, because it shows you whether:</p>
            <CheckList
              items={[
                'your range produces a visible change (if every disc floats within 10 seconds, widen or shift the range)',
                'the timing works within a lesson',
                'your repeats are consistent',
                'any controlled variable is harder to keep constant than you expected.',
              ]}
            />
            <p>Change the question if the pilot shows you need to. A research question that was refined after a pilot, with the reason recorded, shows good science, not weakness.</p>
          </div>
          <NarrativeBox label="KEY POINT">
            Fix the question before you collect data. Rewriting it afterwards to fit your results is much harder, and it shows in the conclusion.
          </NarrativeBox>

          {/* 10 */}
          <SectionHeading num="10" id="alignment">Making the research question match your analysis</SectionHeading>
          <div className={proseCls}>
            <p>
              Your research question decides what your graph, statistics and conclusion must show. Before you start, check that every link holds. For the graph, see <a href="/blogs/how-to-draw-line-of-best-fit" className={linkCls}>how to draw a line of best fit</a>.
            </p>
          </div>
          <AlignmentChain />
          <div className={proseCls}>
            <p>
              If any link is missing, fix the question first. A conclusion that answers a different question from the one you asked is one of the easiest ways to lose marks.
            </p>
          </div>
          <h3 className="mt-6 mb-2 text-base sm:text-lg font-extrabold text-[#0a1f3d]">How one-to-one support can help, within the rules</h3>
          <div className={proseCls}>
            <p>
              The IA must be your own work, and the IB&apos;s academic integrity policy applies from the first idea to the final report. A tutor must never write, edit or design the investigation for you. What good support can do is help you:
            </p>
            <CheckList
              items={[
                'understand the biology behind your chosen topic',
                'test whether an idea is workable and measurable',
                'spot weaknesses in your experimental design before you collect data',
                'practise scientific reasoning, so you can write your own conclusion and evaluation with confidence.',
              ]}
            />
          </div>
          <BlogFigure
            src="/images/blogs/ib-biology-online-one-to-one-lesson-uae.webp"
            alt="IB student in Dubai taking an online one-to-one biology lesson, making notes while the tutor shares a plant cell diagram on screen"
            caption="In a one-to-one lesson, the student does the thinking and the tutor asks the questions."
          />
          <div className={proseCls}>
            <p>
              If your child is studying IB Biology and would value that kind of guidance, our <a href="/biology" className={linkCls}>online IB Biology tutors</a> work one-to-one, alongside your school&apos;s IA process. Families in Dubai can also work with an <a href="/ib-tutor-dubai" className={linkCls}>IB tutor in Dubai</a> or a <a href="/biology-tutor-dubai" className={linkCls}>biology tutor in Dubai</a>.
            </p>
          </div>

          {/* FAQs */}
          <SectionHeading num="11" id="faqs">Frequently asked questions</SectionHeading>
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
                      aria-controls={`bioia-faq-${index}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[#0f4a9b] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  {/* Always in the HTML (indexable); shown when open */}
                  <div id={`bioia-faq-${index}`} hidden={!isOpen} className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Conclusion */}
          <div className={proseCls}>
            <p>
              A strong IB Biology IA research question names one variable to change, one quantity to measure, the organism, and a sensible range. It is safe and practical in your school lab, and it connects to theory you can explain. Build it in stages, test it with a pilot, and check that your analysis will answer it. No question guarantees a grade, but a well-designed one gives every criterion a fair chance.
            </p>
          </div>

          {/* Sources */}
          <SectionHeading num="12" id="sources">Sources and further reading</SectionHeading>
          <div className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed my-4 bg-[#f8fafd] p-5 rounded-2xl border border-slate-200">
            <p>
              <strong>International Baccalaureate:</strong>{' '}
              <a href="https://ibo.org/globalassets/new-structure/university-admission/pdfs/subject-guides/biology-guide.pdf" target="_blank" rel="noopener noreferrer" className={linkCls}>Biology guide (first assessment 2025)</a>.
            </p>
            <p>
              <strong>International Baccalaureate:</strong>{' '}
              <a href="https://www.ibo.org/globalassets/new-structure/recognition/pdfs/dp_sciences_biology_subject-brief_jan_2022_e.pdf" target="_blank" rel="noopener noreferrer" className={linkCls}>DP Biology subject brief</a>.
            </p>
            <p>
              <strong>International Baccalaureate:</strong>{' '}
              <a href="https://ibo.org/programmes/about-assessment/academic-integrity/" target="_blank" rel="noopener noreferrer" className={linkCls}>Academic integrity</a> and the{' '}
              <a href="https://ibo.org/globalassets/new-structure/programmes/shared-resources/pdfs/academic-integrity-policy-en.pdf" target="_blank" rel="noopener noreferrer" className={linkCls}>academic integrity policy</a>.
            </p>
            <p>Your school&apos;s IB coordinator and Biology teacher confirm internal deadlines, group-work arrangements and lab safety rules.</p>
          </div>

          {/* CTA */}
          <div className="my-10 rounded-2xl p-6 sm:p-8 border border-white/10 text-white text-center relative overflow-hidden shadow-xl"
            style={{ background: 'linear-gradient(135deg, #0a1f3d 0%, #0f3a7a 60%, #1e5ba8 100%)' }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C7A24A]/20 border border-[#C7A24A]/30 text-[#f0c96a] rounded-full mb-3 text-[10px] font-extrabold tracking-wider uppercase">
              FREE ORIENTATION
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white mb-2 leading-snug max-w-xl mx-auto">
              Supporting a child through IB Biology?
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 max-w-lg mx-auto">
              Our IB Biology tutors work online and 1-to-1 on the concepts, scientific reasoning and exam skills behind the course, while the IA stays your child&apos;s own work. Every first 1-hour lesson includes a free 15-minute orientation.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
              <a href={BOOKING_URL}
                className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[210px] h-11 px-6 rounded-full font-bold text-white hover:brightness-110 transition text-sm shadow-md whitespace-nowrap"
                style={{ background: 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)' }}>
                Book First Session
              </a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Ustaad about IB Biology tutoring"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[210px] h-11 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-bold text-sm transition shadow-md whitespace-nowrap">
                <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp Us
              </a>
            </div>
            <p className="mt-4 text-[11px] text-white/70">
              Explore: <a href="/biology" className="underline hover:text-white">Biology tutoring</a> · <a href="/ib-curriculum" className="underline hover:text-white">IB tutoring</a> · <a href="/dp-hl" className="underline hover:text-white">IB DP HL</a> · <a href="/dp-sl" className="underline hover:text-white">IB DP SL</a>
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
                Nimra writes Ustaad&apos;s guides for UAE students and families on study skills, exams and coursework, turning school and exam-board requirements into clear next steps.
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
