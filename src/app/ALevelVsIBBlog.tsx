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
import { useIsArabic } from '../lib/useIsArabic';
import SEOHead from './shared/SEOHead';
import { breadcrumbSchema, articleSchema } from './shared/schemas';

/*
 * Target keywords: a level vs ib (primary), ib vs a level, a level or ib which is better,
 * ib vs a level uae, is ib harder than a level, ib or a levels for university, ib vs a level for medicine.
 * Owner page for choosing between the two sixth-form pathways after IGCSE or GCSE.
 * /blogs/how-to-choose-a-level-subjects-uae covers subject choice once A-Level is chosen;
 * /blogs/ib-exams-grade-boundaries-uae covers how IB grades and points work.
 */

const BOOKING_URL = '/contact#form';
const WA_URL =
  'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%20read%20your%20A-Level%20vs%20IB%20guide%20and%20would%20like%20to%20ask%20about%20lessons.';

const THEME_GRADIENT = 'linear-gradient(90deg, #0f4a9b 0%, #1e5ba8 100%)';

const BLOG = {
  title: 'A-Level vs IB: Which Suits Your Child? UAE Guide | Ustaad',
  h1: 'A-Level vs IB in the UAE: Which Pathway Suits Your Child After IGCSE?',
  titleLine1: 'A-Level vs IB in the UAE:',
  titleLine2: 'Which Pathway Suits Your Child After IGCSE?',
  categoryBadge: 'USTAAD UAE | PARENT GUIDANCE',
  slug: 'a-level-vs-ib-uae',
  description:
    'A-Level or IB? How the two sixth-form pathways differ in subjects, workload and assessment, what universities in the UK, US and UAE expect, and how to choose.',
  subtitle:
    'Sometime in Year 11, most families in British-curriculum schools in the UAE face the same question: A-Levels or the IB Diploma? Neither is the better qualification. They suit different students, and the right choice depends far more on how your child learns than on which one sounds more impressive.',
  heroImage: '/images/blogs/a-level-vs-ib-uae-hero.webp',
  heroAlt:
    'Mother and teenage son at a marble dining table in a Dubai apartment comparing two sixth-form course booklets, with the city skyline behind them',
  heroCaption: 'The A-Level or IB decision is easier when it starts from how your child learns, not from which name sounds stronger.',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  publishedText: '21 December 2026',
  author: 'Nimra Shahzada',
  authorRole: 'Writer on learning and family guidance for UAE students',
  authorUrl: '/authors/nimra-shahzada',
  reviewer: 'Ustaad Editorial Team',
  reviewerRole: 'Every guide is checked for accuracy and parent clarity',
  reviewerUrl: '/editorial',
  readTime: '9 min read',
  tags: ['A-Level', 'IB Diploma', 'Sixth Form', 'University Admissions', 'Subject Choices', 'Parent Guidance'],
};

const FAQS = [
  {
    q: 'Is the IB harder than A-Levels?',
    a: 'It is harder in a different way. The IB asks for six subjects, two languages, maths, an extended essay, Theory of Knowledge and CAS, so the challenge is breadth and managing many deadlines at once. A-Levels ask for three or four subjects studied in more depth, so the challenge is mastering a narrower field to a high level in the final exams. A student who dislikes one compulsory area, such as a second language, often finds the IB harder; a student who thrives on variety often finds it easier.',
  },
  {
    q: 'Which is better for UK universities, A-Level or IB?',
    a: 'UK universities accept both and publish offers for each, for example A*AA at A-Level or a points total with grades in named Higher Level subjects for the IB. In the UCAS Tariff, an IB Higher Level 7 carries the same 56 points as an A* at A-Level. Neither route gives a built-in advantage; what matters is the grades your child can realistically achieve and whether their subjects match the course requirements.',
  },
  {
    q: 'Do UAE universities accept the IB and A-Levels?',
    a: 'Yes. Students from private schools need their secondary certificate made equivalent by the UAE Ministry of Education before they can enrol at a UAE-licensed university, and the Ministry sets out the rules for British-curriculum and IB students in its equivalency guide for private schools. The rules are updated each year, and individual universities add their own subject and grade requirements, so check the current guide and the target university before your child chooses subjects.',
  },
  {
    q: 'Can my child switch from IB to A-Levels after starting?',
    a: 'Sometimes, but it gets harder the longer they wait. Switching in the first weeks of Year 12 is usually manageable if the school offers both or another school has places. Switching later means catching up on content and possibly sitting A-Levels over a longer period. It is better to spend time on the decision in Year 11 than to plan on switching.',
  },
  {
    q: 'Is the IB or A-Level better for medicine?',
    a: 'Both lead to medicine. Medical schools usually expect Chemistry and often Biology at A-Level, or at Higher Level in the IB, with high grades. A-Levels let a student concentrate on the sciences; the IB requires them to keep up a language and a humanities subject at the same time. Check the subject requirements of the specific medical schools your child is considering.',
  },
  {
    q: 'Does every IB student have to take maths?',
    a: 'Yes. Every IB Diploma student takes one of the two maths courses, Analysis and Approaches or Applications and Interpretation, at Standard or Higher Level. A-Level students can drop maths entirely after IGCSE. For engineering, physics, economics and computer science, check which IB maths course and level the university asks for, as many ask for Analysis and Approaches at Higher Level.',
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
  { label: 'How A-Levels work', id: 'how-a-levels-work' },
  { label: 'How the IB Diploma works', id: 'how-ib-works' },
  { label: 'A-Level and IB side by side', id: 'side-by-side' },
  { label: 'Which kind of student suits each', id: 'which-student' },
  { label: 'What universities expect', id: 'universities' },
  { label: 'Questions to ask at a sixth-form open evening', id: 'open-evening' },
  { label: 'For parents: making the decision together', id: 'for-parents' },
  { label: 'Frequently asked questions', id: 'faqs' },
  { label: 'Sources and further reading', id: 'sources' },
];

const RELATED_GUIDES = [
  {
    slug: 'how-to-choose-a-level-subjects-uae',
    title: 'How to Choose A-Level Subjects: A UAE Parent Guide to Year 11 Options',
  },
  {
    slug: 'ib-exams-grade-boundaries-uae',
    title: 'IB Exams and Grade Boundaries Explained for UAE Students',
  },
  {
    slug: 'how-to-choose-igcse-subjects-uae',
    title: 'How to Help Your Child Choose IGCSE Subjects: A UAE Parent Guide to Year 9 Options',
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

/* Comparison graphic: an image with an Arabic version swapped in when the page is in Arabic */
function GraphicFigure({ name, alt, caption, h }: { name: string; alt: string; caption: string; h: number }) {
  const isArabic = useIsArabic();
  const src = `/images/blogs/a-level-vs-ib-${name}-${isArabic ? 'ar' : 'en'}.webp`;
  return (
    <figure className="my-7">
      <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-[#f4f6fa]">
        <img src={src} alt={alt} width={1344} height={h} loading="lazy" decoding="async" className="w-full h-auto block" />
      </div>
      <figcaption className="mt-2 text-center text-xs text-gray-400 italic">{caption}</figcaption>
    </figure>
  );
}

/* Coded graphic: which pathway each student trait points towards */
function PathwayFitGrid() {
  const rows: { trait: string; lean: 0 | 1 | 2 }[] = [
    { trait: 'Already knows the three or four subjects they love', lean: 0 },
    { trait: 'Strongest under one big set of final exams', lean: 0 },
    { trait: 'Wants to drop maths or a language after IGCSE', lean: 0 },
    { trait: 'Enjoys many subjects and is not ready to narrow down', lean: 2 },
    { trait: 'Writes well and copes with steady coursework deadlines', lean: 2 },
    { trait: 'Organised enough to juggle six subjects and the core', lean: 2 },
    { trait: 'Aiming for a competitive course with set subject requirements', lean: 1 },
  ];
  const leans = [
    { label: 'Leans A-Level', bg: '#e6f0fb', fg: '#0a1f3d' },
    { label: 'Either can work', bg: '#f1f3f6', fg: '#475569' },
    { label: 'Leans IB', bg: '#fbf3df', fg: '#5c4510' },
  ];
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-white p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">Which way does your child lean?</span>
      <p className="text-[12px] text-gray-500 mb-4">A starting point for a family conversation, not a verdict. Most students tick boxes on both sides.</p>
      <ul className="space-y-2 text-[12.5px] sm:text-[13px]">
        {rows.map((r) => (
          <li key={r.trait} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border border-slate-100 px-3 py-2">
            <span className="font-semibold text-gray-700 leading-snug">{r.trait}</span>
            <span className="rounded-md px-2.5 py-1.5 text-center font-bold whitespace-nowrap" style={{ background: leans[r.lean].bg, color: leans[r.lean].fg }}>
              {leans[r.lean].label}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export default function ALevelVsIBBlog() {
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
            articleSection: 'Parent Guidance',
            keywords: 'a level vs ib, ib vs a level, a level or ib which is better, ib vs a level uae, is ib harder than a level, ib or a levels for university, ib vs a level for medicine',
          },
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blogs' },
            { name: 'Parent Guidance', url: '/blogs/parent-guidance' },
            { name: 'A-Level vs IB', url: canonical },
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
          <span className="text-[#0f4a9b] font-semibold truncate max-w-[180px]">A-Level vs IB</span>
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
              A Year 11 student in Dubai is good at chemistry and biology, enjoys history, and has not decided between medicine and law. Her school offers both A-Levels and the IB Diploma. Her friends are split, her older cousin says the IB is &ldquo;too much work&rdquo;, and a teacher tells her A-Levels are &ldquo;too narrow&rdquo;. Each piece of advice is true for someone. None of it tells her which is true for her.
            </p>
            <p>
              The choice matters because it shapes the next two years and the subjects your child arrives at university with. It does not decide whether they get into a good university: students reach the same courses from both routes every year. This guide sets out how each pathway works, who tends to do well in each, and the questions that will help your family decide.
            </p>
          </div>

          {/* Quick answer */}
          <div className="my-6 p-4 sm:p-5 rounded-2xl text-white shadow-md" style={{ background: THEME_GRADIENT }}>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-[#F5D77F] font-extrabold mb-1.5">Quick answer</span>
            <p className="text-[13.5px] leading-relaxed text-white/95">
              A-Levels suit a student who knows which three or four subjects they want to study in depth and does best in final exams. The IB Diploma suits a student who enjoys many subjects, writes well and can manage steady coursework deadlines alongside six subjects. Universities in the UK, the US and the UAE accept both. Choose the one your child is most likely to earn high grades in.
            </p>
          </div>

          <GraphicFigure
            name="comparison-table"
            h={949}
            alt="Comparison table of A-Level and IB Diploma: number of subjects, compulsory subjects, grades, assessment, extra work and which student each suits"
            caption="A-Level and the IB Diploma compared on six points that matter most to families."
          />

          {/* 01 */}
          <SectionHeading num="01" id="how-a-levels-work">How A-Levels work</SectionHeading>
          <div className={proseCls}>
            <p>
              A-Levels are two-year courses taken in Year 12 and Year 13. Most students take <strong>three subjects</strong>, and some take four. Each subject is graded from A* to E, and the student chooses every subject: there is no compulsory maths, English or language.
            </p>
            <p>
              In UAE schools, the two main boards are <strong>Cambridge International</strong> and <strong>Pearson Edexcel International A Level</strong>. Cambridge A-Levels are mainly assessed in exams at the end of the course, with the option of sitting AS Level papers at the end of Year 12. Edexcel International A Levels are modular: students sit unit exams across the two years, in January, May/June and October sessions, which spreads the pressure but means exams come round more often.
            </p>
            <p>
              Coursework is limited in most A-Level subjects. Sciences include practical skills, which Cambridge assesses in written practical papers, and subjects such as English Literature or History may include a coursework component, but for most students the grade comes down to exam performance. Our guide on <a href="/blogs/how-to-choose-a-level-subjects-uae" className={linkCls}>how to choose A-Level subjects</a> covers picking the right combination once A-Levels are chosen.
            </p>
          </div>

          {/* 02 */}
          <SectionHeading num="02" id="how-ib-works">How the IB Diploma works</SectionHeading>
          <div className={proseCls}>
            <p>
              The IB Diploma Programme is also a two-year course, but it is built as one whole qualification rather than separate subjects. Students take <strong>six subjects</strong>: three or four at Higher Level and the rest at Standard Level. The subjects cover two languages, a humanities subject, a science and maths, and the sixth can be an arts subject or a second subject from another group. Every Diploma student therefore keeps studying maths and a second language.
            </p>
            <p>Alongside the six subjects sits the <strong>core</strong>:</p>
            <CheckList
              items={[
                <><strong>Extended Essay:</strong> an independent research essay of up to 4,000 words on a question the student chooses.</>,
                <><strong>Theory of Knowledge (TOK):</strong> a course on how we know what we claim to know, assessed through an exhibition and an essay.</>,
                <><strong>Creativity, Activity, Service (CAS):</strong> a record of activities and projects over the two years. It is not graded, but it must be completed.</>,
              ]}
            />
            <p>
              Each subject is graded from 1 to 7, and the Extended Essay and TOK together add up to 3 more points, so the maximum is <strong>45 points</strong>. A student needs at least 24 points, and has to meet several other conditions, to be awarded the Diploma. Every subject also has <strong>internal assessments</strong>, such as a lab investigation or an oral, which are marked by teachers and count towards the final grade. Our guide to <a href="/blogs/ib-exams-grade-boundaries-uae" className={linkCls}>IB grades and grade boundaries</a> explains how the points add up.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/a-level-vs-ib-extended-essay-research.webp"
            alt="Teenage girl in a grey hoodie writing a long research essay on a laptop at her desk in the evening, with open library books and annotated notes beside her"
            caption="The Extended Essay and internal assessments mean IB students carry coursework deadlines through both years."
          />

          {/* 03 */}
          <SectionHeading num="03" id="side-by-side">A-Level and IB side by side</SectionHeading>
          <ResponsiveTable
            headers={['', 'A-Levels', 'IB Diploma']}
            widths={['w-[24%]', 'w-[38%]', 'w-[38%]']}
            rows={[
              ['Number of subjects', 'Usually 3, sometimes 4', '6 subjects plus the core (Extended Essay, TOK, CAS)'],
              ['Subject choice', 'Free choice; maths and languages can be dropped', 'One from each group; maths and two languages are compulsory'],
              ['Depth or breadth', 'Depth in a few subjects', 'Breadth across many, with depth at Higher Level'],
              ['How it is assessed', 'Mostly final or unit exams', 'Final exams plus internal assessments in every subject'],
              ['Grades', 'A* to E in each subject', '1 to 7 per subject, up to 45 points in total'],
              ['Writing load', 'Depends on the subjects chosen', 'High in every combination, because of the Extended Essay and TOK'],
              ['Results', 'Subject by subject', 'One Diploma result, with grades for each subject'],
            ]}
          />
          <NarrativeBox>
            Neither column is easier overall. A-Levels concentrate the difficulty into fewer subjects and big exams; the IB spreads it across more subjects and deadlines. The right question is which kind of difficulty your child handles better.
          </NarrativeBox>

          {/* 04 */}
          <SectionHeading num="04" id="which-student">Which kind of student suits each</SectionHeading>
          <div className={proseCls}>
            <p>
              The students who struggle most in Year 12 are usually not the ones who chose the &ldquo;wrong&rdquo; qualification in theory. They are the ones whose habits did not match it. A student who leaves everything to the last week can still recover in an exam-based A-Level; the same habit causes real trouble in the IB, where internal assessments and the Extended Essay have fixed deadlines months before the final exams.
            </p>
            <p>
              The opposite is true too. A student who works steadily but freezes in exams may do better in the IB, where part of the grade is earned before exam day, than in a Cambridge A-Level that rests almost entirely on final papers.
            </p>
          </div>
          <PathwayFitGrid />
          <div className={proseCls}>
            <p>
              Look at your child&apos;s IGCSE or GCSE years for evidence. How did they handle coursework and long projects? Did their mock results match their effort, or did exams pull them down? Which subjects do they choose to read about when nobody asks them to? These answers tell you more than any league table of qualifications.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/a-level-vs-ib-past-paper-focus.webp"
            alt="Teenage boy in a white school shirt timing himself on a practice exam paper at a sunny desk, with a calculator, ruler and digital timer"
            caption="A student who does his best work under timed exam conditions often finds A-Levels a natural fit."
          />

          {/* 05 */}
          <SectionHeading num="05" id="universities">What universities expect</SectionHeading>
          <div className={proseCls}>
            <CheckList
              items={[
                <><strong>UK universities</strong> accept both and publish separate offers for each, such as A*AA at A-Level or a points total with set grades in named Higher Level subjects for the IB. In the UCAS Tariff, an IB Higher Level 7 is worth the same 56 points as an A* at A-Level, so neither route is ranked above the other.</>,
                <><strong>US universities</strong> accept both. They look at the whole application, including grades through high school, and some give course credit for strong A-Level or IB Higher Level results. Policies differ by university.</>,
                <><strong>UAE universities</strong> accept both, once the student&apos;s certificate is made equivalent by the Ministry of Education. The Ministry&apos;s equivalency guide for private schools sets out what British-curriculum and IB students need, and universities add their own subject and grade requirements on top. The rules are updated each year, so check the current guide and the target university before your child finalises their subjects.</>,
                <><strong>Competitive courses</strong> such as medicine, engineering and economics usually name required subjects, for example Chemistry for medicine or Higher Level maths for engineering. Choose the pathway in which your child can take those subjects and do well in them.</>,
              ]}
            />
            <p>
              The pattern is clear: universities care much more about the grades and the subjects than about the name of the qualification. A strong A-Level student and a strong IB student are treated as equals. A student who would get top grades in A-Levels but middling ones in the IB, or the other way round, is not.
            </p>
          </div>
          <GraphicFigure
            name="ucas-tariff-chart"
            h={908}
            alt="Bar chart of UCAS Tariff points: A* and IB Higher Level 7 both 56, A and HL 6 both 48, B 40, C and HL 5 both 32, D and HL 4 both 24, E 16, HL 3 12"
            caption="In the UCAS Tariff, top A-Level and IB Higher Level grades carry the same points."
          />

          {/* 06 */}
          <SectionHeading num="06" id="open-evening">Questions to ask at a sixth-form open evening</SectionHeading>
          <div className={proseCls}>
            <p>
              Many UAE schools offer only one of the two, and some offer both. Before your child commits, these questions are worth asking the school directly:
            </p>
            <CheckList
              items={[
                'Which exam board do you use for A-Levels, and are exams linear or modular?',
                'Which IB subjects do you offer at Higher Level, and can my child take the combination they need?',
                'What grades do students need at IGCSE or GCSE to start each subject?',
                'How do you support students with the Extended Essay and internal assessment deadlines?',
                'What did last year\u2019s students go on to study, and where?',
                'If my child finds the pathway is wrong in the first weeks, can they switch?',
              ]}
            />
          </div>
          <BlogFigure
            src="/images/blogs/a-level-vs-ib-open-evening.webp"
            alt="Father in a white kandura and his daughter in a navy school blazer talking with a teacher at a sixth-form open evening in a UAE school hall"
            caption="An open evening is the best time to ask which subject combinations the school can actually timetable."
          />

          {/* 07 */}
          <SectionHeading num="07" id="for-parents">For parents: making the decision together</SectionHeading>
          <div className={proseCls}>
            <p>
              Teenagers commit more to a choice they helped make. Rather than deciding for your child, sit down with the school&apos;s subject booklets and work through three steps together.
            </p>
            <CheckList
              items={[
                'List the university courses they are considering, even loosely, and check the required subjects for each.',
                'Mark which pathway lets them take those subjects in a combination the school actually offers.',
                <>Be honest about habits: deadlines, exams, writing and organisation. Use real evidence from Years 10 and 11, including their <a href="/blogs/mock-exams-uae-not-what-they-were" className={linkCls}>mock exam results</a>.</>,
              ]}
            />
            <p>
              If the answer is still unclear, talk to the school&apos;s careers or sixth-form team, and if your child has a gap in a subject they need, such as maths for IB or chemistry for an A-Level science route, address it before Year 12 begins. Specialist support over the summer is much easier than catching up in the first term. We offer online 1-to-1 help for both pathways: <a href="/a-level" className={linkCls}>A-Level tutoring</a> and <a href="/ib-curriculum" className={linkCls}>IB tutoring</a>.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/a-level-vs-ib-online-lesson.webp"
            alt="Teenage girl with earbuds smiling as she takes notes at a desk by a window overlooking Abu Dhabi"
            caption="A few weeks of focused online support over the summer can close a gap before Year 12 starts."
          />
          <NarrativeBox>
            The best pathway is the one your child will work hardest in and earn the highest grades in. Start from how they learn and what they want to study, and the choice usually becomes clear.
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
                      aria-controls={`alib-faq-${index}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[#0f4a9b] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  {/* Always in the HTML (indexable); shown when open */}
                  <div id={`alib-faq-${index}`} hidden={!isOpen} className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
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
              <strong>International Baccalaureate:</strong>{' '}
              <a href="https://www.ibo.org/programmes/diploma-programme/curriculum/" target="_blank" rel="noopener noreferrer" className={linkCls}>Diploma Programme curriculum</a> and{' '}
              <a href="https://www.ibo.org/about-the-ib/what-it-means-to-be-an-ib-student/recognizing-student-achievement/about-assessment/dp-passing-criteria/" target="_blank" rel="noopener noreferrer" className={linkCls}>DP passing criteria</a>.
            </p>
            <p>
              <strong>Cambridge International:</strong>{' '}
              <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-advanced/cambridge-international-as-and-a-levels/" target="_blank" rel="noopener noreferrer" className={linkCls}>Cambridge International AS &amp; A Levels</a>.
            </p>
            <p>
              <strong>Pearson Edexcel:</strong>{' '}
              <a href="https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels.html" target="_blank" rel="noopener noreferrer" className={linkCls}>Edexcel International Advanced Levels</a>.
            </p>
            <p>
              <strong>UCAS:</strong>{' '}
              <a href="https://www.ucas.com/ucas/tariff-calculator" target="_blank" rel="noopener noreferrer" className={linkCls}>UCAS Tariff calculator</a>, for comparing A-Level and IB grades.
            </p>
            <p>
              <strong>UAE Ministry of Education:</strong>{' '}
              <a href="https://www.moe.gov.ae/en/guides/Pages/guide-to-academic-certificate-equivalency-for-private-schools2024-2025.aspx" target="_blank" rel="noopener noreferrer" className={linkCls}>Guide to academic certificate equivalency for private schools</a>, and the government portal on{' '}
              <a href="https://u.ae/en/information-and-services/education/school-education-k-12/equalising-high-school-certificates" target="_blank" rel="noopener noreferrer" className={linkCls}>equalising high school certificates</a>.
            </p>
            <p>Entry requirements change from year to year. Always confirm subject and grade requirements with the universities and the school your child is applying to.</p>
          </div>

          {/* CTA */}
          <div className="my-10 rounded-2xl p-6 sm:p-8 border border-white/10 text-white text-center relative overflow-hidden shadow-xl"
            style={{ background: 'linear-gradient(135deg, #0a1f3d 0%, #0f3a7a 60%, #1e5ba8 100%)' }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C7A24A]/20 border border-[#C7A24A]/30 text-[#f0c96a] rounded-full mb-3 text-[10px] font-extrabold tracking-wider uppercase">
              A-LEVEL AND IB SPECIALISTS
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white mb-2 leading-snug max-w-xl mx-auto">
              Start Year 12 without gaps in the subjects that matter.
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 max-w-lg mx-auto">
              Ustaad lessons are online and 1-to-1 with a subject specialist for A-Level or IB, matched to your child&apos;s board and subjects. Enjoy a free 15-minute orientation with a paid lesson.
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
              Tutors by city: <a href="/a-level-tutor-dubai" className="underline hover:text-white">A-Level tutor Dubai</a> · <a href="/a-level-tutor-abu-dhabi" className="underline hover:text-white">A-Level tutor Abu Dhabi</a> · <a href="/ib-tutor-dubai" className="underline hover:text-white">IB tutor Dubai</a> · <a href="/ib-tutor-abu-dhabi" className="underline hover:text-white">IB tutor Abu Dhabi</a>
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
