import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  User,
  Clock,
  GraduationCap,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Mail,
  Home,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { Layout } from './shared';
import SEOHead from './shared/SEOHead';
import { breadcrumbSchema, articleSchema } from './shared/schemas';

/*
 * Target keywords: igcse results january 2027 (primary), igcse results day 2027, cambridge igcse november 2026 results,
 * igcse remark, cambridge enquiries about results, igcse resit uae, edexcel international gcse results january 2027.
 * Owner page for what to do after the November 2026 series results land in January.
 * /blogs/how-to-read-examiner-reports-igcse-a-level covers using examiner reports once the decision is made.
 */

const BOOKING_URL = '/contact#form';
const WA_URL =
  'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%20read%20your%20January%20IGCSE%20results%20guide%20and%20would%20like%20to%20ask%20about%20lessons.';

const THEME_GRADIENT = 'linear-gradient(90deg, #0f4a9b 0%, #1e5ba8 100%)';

const BLOG = {
  title: 'IGCSE Results January 2027: Re-mark, Resit or Move On? | Ustaad',
  h1: 'January 2027 IGCSE Results: Re-mark, Resit or Move On?',
  titleLine1: 'January 2027 IGCSE Results:',
  titleLine2: 'Re-mark, Resit or Move On?',
  categoryBadge: 'USTAAD UAE | PARENT GUIDANCE',
  slug: 'igcse-results-january-2027',
  description:
    'November 2026 IGCSE results arrive in January 2027. Release dates, how to read the grade, when a re-mark is worth it, resit deadlines in the UAE and how to decide.',
  subtitle:
    'Results from the November 2026 exam series reach UAE families in January. For most students the grade settles the question. For the rest, there are three choices: ask for a re-mark, sit the exam again in the summer, or accept the grade and put the energy into the next step. Each has its own deadline, and the deadlines arrive quickly.',
  heroImage: '/images/blogs/igcse-results-january-2027-hero.webp',
  heroAlt:
    'Mother with her hand on her teenage son’s shoulder as they look at exam results on a laptop together on a sofa in a bright Dubai apartment',
  heroCaption: 'Results morning goes better when the family already knows the three options and their deadlines.',
  datePublished: '2026-12-28',
  dateModified: '2026-12-28',
  publishedText: '28 December 2026',
  author: 'Nimra Shahzada',
  authorRole: 'Writer on learning and family guidance for UAE students',
  authorUrl: '/authors/nimra-shahzada',
  reviewer: 'Ustaad Editorial Team',
  reviewerRole: 'Every guide is checked for accuracy and parent clarity',
  reviewerUrl: '/editorial',
  readTime: '11 min read',
  tags: ['IGCSE', 'Exam Results', 'Re-marks', 'Resits', 'Cambridge', 'Pearson Edexcel', 'Parent Guidance'],
};

const FAQS = [
  {
    q: 'When are the January 2027 IGCSE results released?',
    a: 'Cambridge releases November 2026 results for Cambridge International AS and A Level on 7 January 2027 and for Cambridge IGCSE and O Level on 14 January 2027, both at 06:00 GMT, which is 10:00 in the UAE. Pearson lists 21 January 2027 as the date candidates receive International GCSE and International A Level results from its autumn series. Some schools and centres pass results on later in the day, so ask your exam centre how it will share them.',
  },
  {
    q: 'Can an IGCSE grade go down after a re-mark?',
    a: 'Yes. A clerical re-check or a review of marking can raise the mark, lower it or leave it the same, and the subject grade follows the mark. Because of this, exam centres ask the candidate for written consent before they submit a request. Only ask for a review when you have a reason to believe marks were missed.',
  },
  {
    q: 'How much does an IGCSE re-mark cost in the UAE?',
    a: 'The fee is set by the exam board and charged through your exam centre, which may add its own administration charge. Cambridge invoices the centre when a review does not change the grade, so families usually pay only when the grade stays the same. Ask your school exams officer, or the British Council if your child sat the exam as a private candidate, for the current fee before you apply.',
  },
  {
    q: 'What is the deadline to ask for a Cambridge re-mark for November 2026?',
    a: 'Cambridge’s published deadline for enquiries about results for the November 2026 series is 26 February 2027. Your centre has to submit the request before then, and most centres set an earlier internal date so they have time to process it. Ask the exams officer for their date as soon as results arrive.',
  },
  {
    q: 'When can my child resit an IGCSE in the UAE?',
    a: 'The next chance is the May/June 2027 series. For private candidates registering through the British Council UAE, regular registration for Cambridge closes on 12 February 2027, with late registration from 13 February to 9 April 2027 at a higher fee. Regular registration for Pearson Edexcel closes on 12 March 2027. Students at a school should ask the exams officer, because schools set their own internal entry dates.',
  },
  {
    q: 'Does a resit replace the old IGCSE grade?',
    a: 'Each series produces its own result, and universities and schools usually accept the better grade. A resit normally means sitting every paper in the subject again. Some syllabuses allow coursework or practical marks to be carried forward, so check with the exams officer before your child starts revising.',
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
  { label: 'Results dates for January 2027', id: 'results-dates' },
  { label: 'Reading the grade before you decide', id: 'reading-the-grade' },
  { label: 'Option 1: ask for a re-mark', id: 'remark' },
  { label: 'Option 2: resit in May/June 2027', id: 'resit' },
  { label: 'Option 3: accept the grade and move on', id: 'move-on' },
  { label: 'Which option fits your child', id: 'decision' },
  { label: 'For parents: the conversation on results day', id: 'for-parents' },
  { label: 'Frequently asked questions', id: 'faqs' },
  { label: 'Sources and further reading', id: 'sources' },
];

const RELATED_GUIDES = [
  {
    slug: 'how-to-read-examiner-reports-igcse-a-level',
    title: 'How to Read an Examiner Report for IGCSE, A-Level and IB',
  },
  {
    slug: 'how-to-choose-a-level-subjects-uae',
    title: 'How to Choose A-Level Subjects: A UAE Parent Guide to Year 11 Options',
  },
  {
    slug: 'igcse-preparation-past-papers-final-step',
    title: 'IGCSE Preparation: Why Past Papers Are the Final Step, Not the First',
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

/* Coded graphic: the key dates from results to the summer entry deadlines */
function DeadlineTimeline() {
  const items: { date: string; label: string; tone: 0 | 1 | 2 }[] = [
    { date: '7 Jan', label: 'Cambridge AS and A Level results, 10:00 UAE time', tone: 0 },
    { date: '14 Jan', label: 'Cambridge IGCSE and O Level results, 10:00 UAE time', tone: 0 },
    { date: '21 Jan', label: 'Pearson Edexcel International GCSE and International A Level results', tone: 0 },
    { date: '12 Feb', label: 'British Council UAE: regular registration for Cambridge May/June 2027 closes', tone: 2 },
    { date: '26 Feb', label: 'Cambridge deadline for enquiries about results (re-marks)', tone: 1 },
    { date: '12 Mar', label: 'British Council UAE: regular registration for Pearson Edexcel closes', tone: 2 },
    { date: '9 Apr', label: 'British Council UAE: late registration for Cambridge closes', tone: 2 },
  ];
  const tones = [
    { label: 'Results', bg: '#e6f0fb', fg: '#0a1f3d', dot: '#0f4a9b' },
    { label: 'Re-mark', bg: '#fbf3df', fg: '#5c4510', dot: '#C7A24A' },
    { label: 'Resit entry', bg: '#eef2f6', fg: '#334155', dot: '#64748b' },
  ];
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-white p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">Key dates, January to April 2027</span>
      <p className="text-[12px] text-gray-500 mb-3">Board and British Council dates. Schools set their own earlier internal deadlines.</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tones.map((t) => (
          <span key={t.label} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold" style={{ background: t.bg, color: t.fg }}>
            <span className="h-2 w-2 rounded-full" style={{ background: t.dot }} />
            {t.label}
          </span>
        ))}
      </div>
      <ol className="relative border-s-2 border-slate-100 ms-2 space-y-3">
        {items.map((it) => (
          <li key={it.date + it.label} className="ps-4 relative">
            <span className="absolute -start-[7px] top-1.5 h-3 w-3 rounded-full ring-2 ring-white" style={{ background: tones[it.tone].dot }} />
            <span className="block text-[12px] font-extrabold" style={{ color: tones[it.tone].dot === '#64748b' ? '#334155' : tones[it.tone].dot }}>{it.date}</span>
            <span className="block text-[12.5px] sm:text-[13px] text-gray-700 leading-snug">{it.label}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/* Coded graphic: which option each situation points towards */
function DecisionGrid() {
  const rows: { situation: string; pick: 0 | 1 | 2 }[] = [
    { situation: 'The grade meets the entry requirement for the next course', pick: 2 },
    { situation: 'The mark sits a few marks below a grade threshold', pick: 0 },
    { situation: 'The marked script shows answers that look under-marked', pick: 0 },
    { situation: 'The grade is well below target and the subject matters for sixth form or university', pick: 1 },
    { situation: 'Your child missed content or was unwell during the exams', pick: 1 },
    { situation: 'The subject will not be studied again and no course asks for it', pick: 2 },
  ];
  const picks = [
    { label: 'Re-mark', bg: '#fbf3df', fg: '#5c4510' },
    { label: 'Resit', bg: '#e6f0fb', fg: '#0a1f3d' },
    { label: 'Move on', bg: '#eaf6ef', fg: '#14532d' },
  ];
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-white p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">Which option does the situation point to?</span>
      <p className="text-[12px] text-gray-500 mb-4">A starting point for a family conversation. Some students need two of these at once.</p>
      <ul className="space-y-2 text-[12.5px] sm:text-[13px]">
        {rows.map((r) => (
          <li key={r.situation} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border border-slate-100 px-3 py-2">
            <span className="font-semibold text-gray-700 leading-snug">{r.situation}</span>
            <span className="rounded-md px-2.5 py-1.5 text-center font-bold whitespace-nowrap" style={{ background: picks[r.pick].bg, color: picks[r.pick].fg }}>
              {picks[r.pick].label}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export default function IgcseResultsJanuary2027Blog() {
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
              timeRequired: 'PT11M',
            }),
            articleSection: 'Parent Guidance',
            keywords: 'igcse results january 2027, igcse results day 2027, cambridge igcse november 2026 results, igcse remark, cambridge enquiries about results, igcse resit uae, edexcel international gcse results january 2027',
          },
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blogs' },
            { name: 'Parent Guidance', url: '/blogs/parent-guidance' },
            { name: 'January 2027 IGCSE Results', url: canonical },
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
          <a href="/blogs/parent-guidance" className="hover:text-[#0f4a9b] transition truncate max-w-[150px]">Parent Guidance</a>
          <span>/</span>
          <span className="text-[#0f4a9b] font-semibold truncate max-w-[180px]">January 2027 IGCSE Results</span>
        </div>
      </div>

      <article className="pt-7 pb-16 bg-white antialiased">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0f4a9b]/6 rounded-full mb-3 border border-[#0f4a9b]/10">
              <GraduationCap className="h-3.5 w-3.5 text-[#0f4a9b]" />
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
              It is ten o&apos;clock on a Thursday morning in Sharjah, and a Year 11 student has just opened his Cambridge results. He needed a 6 in Mathematics to take A-Level Maths next year, and the statement says 5. His first question is whether the examiner got it wrong. His mother&apos;s first question is whether he can sit it again. Both are fair questions, and both have deadlines that start running that morning.
            </p>
            <p>
              Many students who sat exams in the November 2026 series are resitting a subject, taking an early entry, or studying as private candidates. Results day for them is less about celebration and more about decisions. This guide sets out when each board releases its results, how to read the grade properly, and how to choose between a re-mark, a resit in May/June 2027 and simply moving on.
            </p>
          </div>

          {/* Quick answer */}
          <div className="my-6 p-4 sm:p-5 rounded-2xl text-white shadow-md" style={{ background: THEME_GRADIENT }}>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-[#F5D77F] font-extrabold mb-1.5">Quick answer</span>
            <p className="text-[13.5px] leading-relaxed text-white/95">
              Cambridge IGCSE results arrive on 14 January 2027 at 10:00 UAE time, and Pearson Edexcel International GCSE results on 21 January. Ask for a re-mark only if the mark is close to a grade threshold or the marked script shows missed marks; Cambridge requests must reach the board by 26 February. Resit in May/June 2027 if the grade is well short of what the next course needs; for British Council private candidates, regular Cambridge registration closes on 12 February. Otherwise, accept the grade and focus on the next step.
            </p>
          </div>

          {/* 01 */}
          <SectionHeading num="01" id="results-dates">Results dates for January 2027</SectionHeading>
          <div className={proseCls}>
            <p>
              The two main IGCSE boards in the UAE release their November 2026 results on different days. Cambridge also separates its advanced and IGCSE results by a week.
            </p>
          </div>
          <ResponsiveTable
            headers={['Qualification', 'Results released', 'Time in the UAE']}
            widths={['w-[44%]', 'w-[30%]', 'w-[26%]']}
            rows={[
              ['Cambridge International AS and A Level', 'Thursday 7 January 2027', '10:00'],
              ['Cambridge IGCSE and O Level', 'Thursday 14 January 2027', '10:00'],
              ['Pearson Edexcel International GCSE and International A Level', 'Thursday 21 January 2027', 'Set by your exam centre'],
            ]}
          />
          <div className={proseCls}>
            <p>
              Cambridge releases results at 06:00 GMT, which is 10:00 in the UAE. Schools decide how to pass results to students: some send an email, some use a results portal, and some ask students to collect a printed statement. Private candidates who entered through the British Council receive results through the British Council&apos;s own system. If you do not know how your child will receive their results, ask the school or centre this week rather than on the morning itself.
            </p>
            <p>
              The statement of results shows a grade for each subject. Cambridge IGCSE is graded either A* to G or 9 to 1, depending on the syllabus your child took, and most Pearson Edexcel International GCSE subjects are graded 9 to 1. Knowing which scale applies matters when you compare the grade with a sixth-form offer that is written in the other scale.
            </p>
          </div>
          <DeadlineTimeline />

          {/* 02 */}
          <SectionHeading num="02" id="reading-the-grade">Reading the grade before you decide</SectionHeading>
          <div className={proseCls}>
            <p>
              A grade on its own does not tell you how close your child came to the next one. Before deciding anything, gather three pieces of information:
            </p>
            <CheckList
              items={[
                <><strong>The marks for each paper.</strong> Schools can see component marks that do not appear on the statement of results. Ask the exams officer for them.</>,
                <><strong>The grade thresholds.</strong> Each board publishes the raw mark needed for each grade, paper by paper, for every series. Compare your child&apos;s marks with the threshold for the next grade up.</>,
                <><strong>The target.</strong> Write down the grade the next step actually requires: the sixth-form entry condition, a university subject requirement, or the grade needed for UAE certificate equivalency.</>,
              ]}
            />
            <p>
              A student who is two marks below the threshold for a grade 6 is in a very different position from one who is twenty marks below it. The first might gain the grade on a review. The second will not, and a review only costs time and money. The thresholds for the November series are published around results day, and your child&apos;s teachers will be looking at them too.
            </p>
            <p>
              If the result is very different from what teachers predicted, that is also worth noting. A large gap between predicted and actual grades in one paper, with no such gap in the others, is one of the signs that a paper deserves a second look.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/igcse-results-january-2027-check-script.webp"
            alt="Teenage girl at a wooden desk highlighting marks on a results slip beside a marked exam paper, with a calculator and ruler nearby"
            caption="Comparing paper marks with the published grade thresholds shows how close the next grade really was."
          />

          {/* 03 */}
          <SectionHeading num="03" id="remark">Option 1: ask for a re-mark</SectionHeading>
          <div className={proseCls}>
            <p>
              What most families call a re-mark, Cambridge calls an <strong>enquiry about results</strong>. Pearson calls its version a <strong>review of marking</strong>. In both cases the request is made by the exam centre, not by the family directly. For a school student that means the school exams officer; for a private candidate it means the centre where the exam was taken, such as the British Council.
            </p>
            <p>Cambridge offers several services after results. The ones families use most are:</p>
            <CheckList
              items={[
                <><strong>Clerical re-check:</strong> checks that every part of the script was marked and that the marks were added up and recorded correctly. It does not re-judge the answers.</>,
                <><strong>Review of marking:</strong> a senior examiner checks whether the mark scheme was applied correctly to the script. This is the service to use when you believe answers were under-marked.</>,
                <><strong>Copy of the marked script:</strong> lets the student and teacher see exactly where marks were given and lost. It is useful for deciding whether a review is worth requesting, and for planning a resit.</>,
              ]}
            />
            <p>
              The most important fact about a re-mark is that <strong>the mark can go down as well as up</strong>. If a reviewer finds that the original examiner was generous, the mark is reduced, and the grade can fall with it. This is why centres ask the student for signed consent before they submit a request.
            </p>
            <p>
              Fees are set by the board and charged through the centre, which may add its own administration fee. Cambridge invoices the centre when a review does not change the grade, so families usually pay only when the grade stays the same. Ask your centre for the current fee before you apply.
            </p>
          </div>
          <ResponsiveTable
            headers={['', 'Cambridge', 'Pearson Edexcel']}
            widths={['w-[28%]', 'w-[36%]', 'w-[36%]']}
            rows={[
              ['Name of the service', 'Enquiry about results', 'Review of marking'],
              ['Who submits it', 'The exam centre', 'The exam centre'],
              ['Deadline for the November 2026 series', '26 February 2027 (board deadline)', 'Published on Pearson\u2019s post-results key dates page; ask your centre'],
              ['Can the grade go down?', 'Yes', 'Yes'],
            ]}
          />
          <NarrativeBox>
            A re-mark is worth it when the evidence points to missed marks: a mark just below a threshold, or a marked script with answers that look under-credited. It is rarely worth it as a hope that a second examiner will be kinder.
          </NarrativeBox>

          {/* 04 */}
          <SectionHeading num="04" id="resit">Option 2: resit in May/June 2027</SectionHeading>
          <div className={proseCls}>
            <p>
              In the UAE, Cambridge IGCSE exams run in two series each year, May/June and October/November, and the main Pearson Edexcel International GCSE series is also in May/June. For most students who want to improve a November grade, the realistic next sitting is <strong>May/June 2027</strong>.
            </p>
            <p>
              The entry deadline comes before the re-mark result does. That is the trap many families fall into: they wait for the outcome of a review, and by the time it arrives, regular registration has closed. If a resit is a real possibility, register for it while the review is in progress. For private candidates entering through the British Council UAE, the published windows for May/June 2027 are:
            </p>
          </div>
          <ResponsiveTable
            headers={['Board', 'Regular registration', 'Late registration']}
            widths={['w-[28%]', 'w-[36%]', 'w-[36%]']}
            rows={[
              ['Cambridge', '7 December 2026 to 12 February 2027', '13 February to 9 April 2027, at a higher fee'],
              ['Pearson Edexcel', 'Closes 12 March 2027', 'Check the British Council UAE dates page'],
            ]}
          />
          <div className={proseCls}>
            <p>
              Students at a school enter through the school, which sets its own internal deadline, usually earlier than the board&apos;s. Private candidates should also note the British Council&apos;s conditions: a candidate can register with only one exam centre and one exam board in a series, and private candidates must not be enrolled at a UAE school recognised by the Ministry of Education.
            </p>
            <p>
              A resit normally means sitting every paper in the subject again, not only the weakest one. Some syllabuses allow coursework or practical marks to be carried forward from an earlier series, which can save a lot of work, so ask before the revision plan is made. Each series produces its own result, and schools and universities generally look at the best grade.
            </p>
            <p>
              Think hard about timing. A May/June resit sits on top of Year 12 or of the student&apos;s other summer exams. Around fifteen weeks between mid-January and the start of the summer series in late April sounds like a lot, but it includes the spring break and, for many families, Ramadan. A resit plan that starts in the third week of January, with a clear weekly schedule, has a much better chance than one that starts in March.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/igcse-results-january-2027-deadlines.webp"
            alt="Father in a white kandura pointing at a printed calendar on the kitchen table while his teenage daughter follows along, with a wall calendar behind them"
            caption="Putting the re-mark and registration deadlines on one calendar stops one decision from closing off the other."
          />

          {/* 05 */}
          <SectionHeading num="05" id="move-on">Option 3: accept the grade and move on</SectionHeading>
          <div className={proseCls}>
            <p>
              Moving on is a real option, not a failure to act. If the grade meets the requirement for the next course, a re-mark or resit adds stress and cost for little benefit. The same is true when the subject will not be studied again and no university course your child is considering asks for it.
            </p>
            <p>
              Before you decide to move on, check two things. First, confirm the exact entry condition with the sixth form, in writing if possible, because some schools accept a grade below their published requirement when a student shows strong results elsewhere. Second, check the UAE Ministry of Education equivalency rules if your child will need a UAE equivalency certificate later. Those rules count the number and level of passes, and a missing pass can matter more than a lower grade.
            </p>
            <p>
              When the result is disappointing but good enough, the most useful thing is to learn from it. Ask for a copy of the marked script, read it with a teacher, and look at the examiner report for that paper, which explains where students across the world lost marks. Our guide on <a href="/blogs/how-to-read-examiner-reports-igcse-a-level" className={linkCls}>how to read examiner reports</a> shows how to turn that report into a short list of habits to change before the next exams.
            </p>
          </div>

          {/* 06 */}
          <SectionHeading num="06" id="decision">Which option fits your child</SectionHeading>
          <div className={proseCls}>
            <p>
              Most decisions come down to two numbers: how far the mark is from the next threshold, and how much the grade matters for what comes next. Use the grid below as a starting point.
            </p>
          </div>
          <DecisionGrid />
          <div className={proseCls}>
            <p>
              Sometimes two options make sense together. A student three marks short of a grade 6 who needs that 6 for A-Level Maths can ask for a review and register for the June resit at the same time. If the review raises the grade, the resit entry may no longer be needed, so ask the centre about its withdrawal and refund rules when you register.
            </p>
            <p>
              For subjects that lead straight into A-Level, such as Maths, Physics and Chemistry, the grade matters less than whether the student actually understands the content. A student who scraped a 6 after heavy last-minute revision may struggle more in Year 12 than one who earned a solid 5. Teachers can usually tell you which of these describes your child.
            </p>
          </div>

          {/* 07 */}
          <SectionHeading num="07" id="for-parents">For parents: the conversation on results day</SectionHeading>
          <div className={proseCls}>
            <p>
              Teenagers remember how their parents reacted on results day long after they forget the grade. Before results arrive, agree on a simple plan as a family:
            </p>
            <CheckList
              items={[
                'Open the results together, or let your child open them alone first if they prefer. Ask them which they want.',
                'Wait until the afternoon before discussing options. The first hour is for feelings, not decisions.',
                'Write down the three options, the deadline for each and who has to act: the student, the parent or the school.',
                'Contact the exams officer within the first week, while the school still has time to process requests.',
                'If a resit is chosen, agree on a weekly revision plan before the end of January.',
              ]}
            />
            <p>
              If your child is resitting a subject they found hard, a few weeks of focused one-to-one help can make the difference. The aim is not more hours of revision, but finding the exact topics and question types where marks were lost and fixing them. We offer online 1-to-1 <a href="/igcse" className={linkCls}>IGCSE tutoring</a> matched to your child&apos;s board and syllabus.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/igcse-results-january-2027-online-lesson.webp"
            alt="Teenage boy wearing headphones writing in a notebook during an online lesson on a laptop at a desk by a window overlooking Abu Dhabi"
            caption="A resit plan works best when it targets the exact papers and topics where marks were lost."
          />
          <NarrativeBox>
            A January result is not the end of the story. Know the three options and their deadlines before results day, gather the paper marks before deciding, and give your child a calm first hour. The right choice is usually clear by the end of the first week.
          </NarrativeBox>

          {/* FAQs */}
          <SectionHeading num="08" id="faqs">Frequently asked questions</SectionHeading>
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
                      aria-controls={`igres-faq-${index}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[#0f4a9b] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  {/* Always in the HTML (indexable); shown when open */}
                  <div id={`igres-faq-${index}`} hidden={!isOpen} className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sources */}
          <SectionHeading num="09" id="sources">Sources and further reading</SectionHeading>
          <div className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed my-4 bg-[#f8fafd] p-5 rounded-2xl border border-slate-200">
            <p>
              <strong>Cambridge International:</strong>{' '}
              <a href="https://help.cambridgeinternational.org/hc/en-gb/articles/29567611785234-When-will-November-2026-results-be-released" target="_blank" rel="noopener noreferrer" className={linkCls}>When will November 2026 results be released</a>,{' '}
              <a href="https://www.cambridgeinternational.org/Images/746006-key-dates-for-november-2026-series-international-.pdf" target="_blank" rel="noopener noreferrer" className={linkCls}>key dates for the November 2026 series</a> and{' '}
              <a href="https://www.cambridgeinternational.org/exam-administration/cambridge-exams-officers-guide/phase-6-results-and-certificates/enquiries-about-results/" target="_blank" rel="noopener noreferrer" className={linkCls}>enquiries about results</a>.
            </p>
            <p>
              <strong>Pearson Edexcel:</strong>{' '}
              <a href="https://qualifications.pearson.com/en/support/support-topics/results-certification/key-dates-for-results.html" target="_blank" rel="noopener noreferrer" className={linkCls}>key dates for results</a> and{' '}
              <a href="https://qualifications.pearson.com/en/support/support-topics/results-certification/post-results-services/post-results-key-dates.html" target="_blank" rel="noopener noreferrer" className={linkCls}>post-results key dates</a>.
            </p>
            <p>
              <strong>British Council UAE:</strong>{' '}
              <a href="https://www.britishcouncil.ae/en/exam/igcse-school/register/registration-dates-deadlines" target="_blank" rel="noopener noreferrer" className={linkCls}>registration dates and deadlines</a> for private candidates.
            </p>
            <p>
              <strong>UAE Ministry of Education:</strong>{' '}
              <a href="https://www.moe.gov.ae/en/guides/Pages/guide-to-academic-certificate-equivalency-for-private-schools2024-2025.aspx" target="_blank" rel="noopener noreferrer" className={linkCls}>Guide to academic certificate equivalency for private schools</a>.
            </p>
            <p>Dates, fees and rules can change. Always confirm deadlines with your school exams officer or exam centre.</p>
          </div>

          {/* CTA */}
          <div className="my-10 rounded-2xl p-6 sm:p-8 border border-white/10 text-white text-center relative overflow-hidden shadow-xl"
            style={{ background: 'linear-gradient(135deg, #0a1f3d 0%, #0f3a7a 60%, #1e5ba8 100%)' }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C7A24A]/20 border border-[#C7A24A]/30 text-[#f0c96a] rounded-full mb-3 text-[10px] font-extrabold tracking-wider uppercase">
              IGCSE RESIT SUPPORT
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white mb-2 leading-snug max-w-xl mx-auto">
              Turn a January result into a stronger June grade.
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 max-w-lg mx-auto">
              Ustaad lessons are online and 1-to-1 with a subject specialist matched to your child&apos;s board and syllabus, focused on the papers where marks were lost. Enjoy a free 15-minute orientation with a paid lesson.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
              <a href={BOOKING_URL}
                className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[210px] h-11 px-6 rounded-full font-bold text-white hover:brightness-110 transition text-sm shadow-md whitespace-nowrap"
                style={{ background: 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)' }}>
                Book First Session
              </a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Ustaad about lessons"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[210px] h-11 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-bold text-sm transition shadow-md whitespace-nowrap">
                <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp Us
              </a>
            </div>
            <p className="mt-4 text-[11px] text-white/70">
              Tutors by city: <a href="/igcse-tutor-dubai" className="underline hover:text-white">IGCSE tutor Dubai</a> · <a href="/igcse-tutor-abu-dhabi" className="underline hover:text-white">IGCSE tutor Abu Dhabi</a> · <a href="/igcse-tutor-al-ain" className="underline hover:text-white">IGCSE tutor Al Ain</a>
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
                Nimra writes Ustaad&apos;s guides for UAE families on school choices, exams and how students learn, turning curriculum rules into practical steps for parents.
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
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0f4a9b] mb-3">Related Guides for Parents</h3>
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
