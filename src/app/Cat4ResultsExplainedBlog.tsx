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
 * Target keyword: CAT4 test results explained (primary).
 * Secondary: CAT4 scores, CAT4 stanine, CAT4 SAS score, CAT4 test Dubai, CAT4 learning bias, CAT4 test UAE.
 * Different intent from /blogs/read-uae-school-report-card (attainment grades on a school report)
 * and /blogs/parent-teacher-meeting-questions-uae (meeting questions).
 */

const BOOKING_URL = '/contact#form';
const WA_URL =
  'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%20would%20like%20to%20talk%20about%20my%20child%27s%20CAT4%20results%20and%20schoolwork.';

const THEME_GRADIENT = 'linear-gradient(90deg, #0f4a9b 0%, #1e5ba8 100%)';

const BLOG = {
  title: 'CAT4 Test Results Explained: SAS, Stanines & Bias | UAE',
  h1: 'CAT4 Test Results Explained: A Plain-English Guide for UAE Parents',
  titleLine1: 'CAT4 Test Results Explained:',
  titleLine2: 'A Plain-English Guide for UAE Parents',
  categoryBadge: 'USTAAD UAE | PARENT GUIDANCE',
  slug: 'cat4-test-results-explained-uae',
  description:
    'What do CAT4 scores mean? A plain-English guide for UAE parents to SAS, stanines, percentiles, learning bias and indicators, and what to do with the results.',
  subtitle:
    'Four bars, numbers near 100, a stanine and a line about “spatial bias”, but no grade and no teacher comment. Here is what each part of a CAT4 report means, and what is worth doing next.',
  heroImage: '/images/blogs/cat4-test-results-explained-uae-parents.webp',
  heroAlt: 'Parent and child in Dubai reading a CAT4 test report showing four reasoning scores',
  heroCaption: 'A CAT4 report compares reasoning with children of the same age. It is not a mark out of 100.',
  datePublished: '2026-12-11',
  dateModified: '2026-12-11',
  publishedText: '11 December 2026',
  author: 'Nimra Shahzada',
  authorRole: 'Writer on learning and family guidance for UAE students',
  authorUrl: '/authors/nimra-shahzada',
  reviewer: 'Ustaad Editorial Team',
  reviewerRole: 'Every guide is checked for accuracy and parent clarity',
  reviewerUrl: '/editorial',
  readTime: '8 min read',
  tags: ['CAT4', 'GL Assessment', 'Standard Age Score', 'Stanines', 'Learning Bias', 'KHDA Benchmark Tests', 'Parent Guidance'],
};

const FAQS = [
  {
    q: 'What is a good CAT4 score?',
    a: 'There is no pass mark. A Standard Age Score (SAS) of 100 is exactly average for your child’s age, and scores in roughly the 89 to 111 range are considered average. Scores above that are above average. The pattern across the four parts of the test usually tells you more than the overall number.',
  },
  {
    q: 'What does stanine 4 mean on a CAT4 report?',
    a: 'Stanine 4 is part of the average band (stanines 4 to 6), which covers the middle 54% of children. It is not a low score.',
  },
  {
    q: 'Is CAT4 an IQ test?',
    a: 'No. CAT4 measures reasoning in four specific areas and is used to inform teaching. It is not a diagnostic IQ assessment, and schools do not use it as one.',
  },
  {
    q: 'Can my child retake the CAT4 if they had a bad day?',
    a: 'That is up to the school. In Dubai, schools test set year groups each year, so your child will often sit it again in a later year. If you think illness or anxiety affected the result, tell the school.',
  },
  {
    q: 'Do CAT4 results affect my child’s school grades?',
    a: 'No. CAT4 does not appear as a grade on the school report and does not count towards IGCSE, GCSE, IB or any other qualification.',
  },
  {
    q: 'Should I hire a tutor to improve my child’s CAT4 score?',
    a: 'We would not recommend tutoring for the test itself, because GL Assessment advises against practising for it. Support is more useful when it targets a real gap in schoolwork that the CAT4 helps to explain.',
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
  { label: 'What is the CAT4 test?', id: 'what-is-cat4' },
  { label: 'Why UAE schools use the CAT4', id: 'why-uae-schools' },
  { label: 'How to read a CAT4 report', id: 'read-the-report' },
  { label: 'What "learning bias" means', id: 'learning-bias' },
  { label: 'What CAT4 indicators are', id: 'indicators' },
  { label: 'Should my child practise?', id: 'practise' },
  { label: 'What to do after the results', id: 'next-steps' },
  { label: 'Frequently asked questions', id: 'faqs' },
  { label: 'Sources and further reading', id: 'sources' },
];

const RELATED_GUIDES = [
  { slug: 'read-uae-school-report-card', title: 'How to Read a UAE School Report Card Like an Education Counsellor' },
  { slug: 'parent-teacher-meeting-questions-uae', title: 'Parent-Teacher Meetings in the UAE: What to Ask When Your Child Is in IGCSE or A-Level' },
  { slug: 'how-to-choose-igcse-subjects-uae', title: 'How to Help Your Child Choose IGCSE Subjects: A UAE Parent Guide to Year 9 Options' },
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
    <ul className="space-y-2.5 my-3 pl-1">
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
    <div className="flex items-center gap-1.5 ml-auto">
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
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-3.5 text-left">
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
      <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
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

/* Coded graphic: the fixed stanine distribution */
function StanineChart() {
  const bands = [4, 7, 12, 17, 20, 17, 12, 7, 4];
  const max = 20;
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-[#f8fafd] p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">How pupils spread across the nine stanines</span>
      <p className="text-[12px] text-gray-500 mb-4">Share of pupils in each band. Stanines 4 to 6 together are the average band.</p>
      <div className="flex items-end gap-1.5 sm:gap-2 h-36" role="img" aria-label="Bar chart: stanine 1 4%, 2 7%, 3 12%, 4 17%, 5 20%, 6 17%, 7 12%, 8 7%, 9 4%">
        {bands.map((p, i) => {
          const s = i + 1;
          const tone = s <= 3 ? 'bg-slate-300' : s <= 6 ? 'bg-[#0f4a9b]' : 'bg-[#C7A24A]';
          return (
            <div key={s} className="flex-1 flex flex-col items-center justify-end h-full">
              <span className="text-[10px] sm:text-[11px] font-bold text-[#0a1f3d] mb-1">{p}%</span>
              <span className={`w-full rounded-t-md ${tone}`} style={{ height: `${(p / max) * 100}%` }} />
            </div>
          );
        })}
      </div>
      <div className="flex gap-1.5 sm:gap-2 mt-1.5" aria-hidden="true">
        {bands.map((_, i) => (
          <span key={i} className="flex-1 text-center text-[11px] font-extrabold text-gray-500">{i + 1}</span>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mt-3 text-[10.5px] sm:text-[11px] font-bold text-center">
        <span className="rounded-md bg-slate-100 text-slate-600 py-1">1–3 Below average</span>
        <span className="rounded-md bg-[#0f4a9b]/10 text-[#0f4a9b] py-1">4–6 Average</span>
        <span className="rounded-md bg-[#C7A24A]/15 text-[#7A5E10] py-1">7–9 Above average</span>
      </div>
    </figure>
  );
}

/* Coded graphic: an illustrative four-battery profile showing a spatial bias */
function ExampleProfile() {
  const rows = [
    { name: 'Verbal', sas: 92 },
    { name: 'Quantitative', sas: 104 },
    { name: 'Non-verbal', sas: 108 },
    { name: 'Spatial', sas: 116 },
  ];
  const lo = 70;
  const hi = 130;
  const pos = (v: number) => ((v - lo) / (hi - lo)) * 100;
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-white p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">Reading a profile: an illustrative example</span>
      <p className="text-[12px] text-gray-500 mb-4">Made-up scores, not a real student. The line marks an SAS of 100.</p>
      <div className="space-y-3">
        {rows.map((r) => {
          const left = Math.min(pos(r.sas), pos(100));
          const width = Math.abs(pos(r.sas) - pos(100));
          return (
            <div key={r.name} className="grid grid-cols-[92px_1fr_34px] sm:grid-cols-[110px_1fr_40px] items-center gap-2">
              <span className="text-[12px] font-bold text-[#0a1f3d]">{r.name}</span>
              <span className="relative h-3 rounded-full bg-slate-100">
                <span className="absolute top-0 bottom-0 w-px bg-[#0a1f3d]/40" style={{ left: `${pos(100)}%` }} />
                <span className={`absolute top-0 bottom-0 rounded-full ${r.sas >= 100 ? 'bg-[#0f4a9b]' : 'bg-[#C7A24A]'}`} style={{ left: `${left}%`, width: `${Math.max(width, 1.5)}%` }} />
              </span>
              <span className="text-[12px] font-extrabold text-[#0a1f3d] text-right">{r.sas}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-[12px] text-gray-600 leading-relaxed">
        <strong className="text-[#0a1f3d]">What it shows:</strong> every score sits in or near the average range, but spatial is well above verbal. A report would describe this as a spatial bias: this child is likely to learn best from diagrams and visual plans.
      </p>
    </figure>
  );
}

export default function Cat4ResultsExplainedBlog() {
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
            articleSection: 'Parent Guidance',
            keywords: 'CAT4 test results explained, CAT4 scores, CAT4 stanine, CAT4 SAS score, CAT4 test Dubai, CAT4 learning bias, CAT4 test UAE, what is a good CAT4 score',
          },
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blogs' },
            { name: 'Parent Guidance', url: '/blogs/parent-guidance' },
            { name: 'CAT4 Results Explained', url: canonical },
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
          <span className="text-[#0f4a9b] font-semibold truncate max-w-[180px]">CAT4 Results Explained</span>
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
              The email arrives in late autumn. Attached is a PDF from your child&apos;s school with four bars, a lot of numbers near 100, a word like &ldquo;stanine&rdquo;, and a line that says something like &ldquo;mild spatial bias&rdquo;. There is no grade, no percentage and no comment from a teacher.
            </p>
            <p>
              This guide explains what the CAT4 measures, how to read each number on the report, and what is (and is not) worth doing next.
            </p>
          </div>

          {/* Quick answer */}
          <div className="my-6 p-4 sm:p-5 rounded-2xl text-white shadow-md" style={{ background: THEME_GRADIENT }}>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-[#F5D77F] font-extrabold mb-1.5">Quick answer</span>
            <p className="text-[13.5px] leading-relaxed text-white/95">
              CAT4 measures reasoning, not what your child has learned. A Standard Age Score of 100 is average for their age, and stanines 4 to 6 are all average. A &ldquo;bias&rdquo; describes how your child learns best, not a weakness. There is no pass mark, and GL Assessment advises against practising for the test.
            </p>
          </div>

          {/* 01 */}
          <SectionHeading num="01" id="what-is-cat4">What is the CAT4 test?</SectionHeading>
          <div className={proseCls}>
            <p>
              CAT4 stands for the Cognitive Abilities Test, fourth edition. It is published by GL Assessment, part of GL Education. It is not a test of what your child has been taught. It is a test of how they reason, and it is designed so that children cannot simply revise for it.
            </p>
            <p>The test has four parts, each called a battery:</p>
            <CheckList
              items={[
                <><strong>Verbal reasoning:</strong> thinking with words, such as spotting relationships between words.</>,
                <><strong>Quantitative reasoning:</strong> thinking with numbers and patterns, without heavy calculation.</>,
                <><strong>Non-verbal reasoning:</strong> thinking with shapes and abstract patterns.</>,
                <><strong>Spatial reasoning:</strong> picturing and moving shapes in the mind, such as folding or rotating.</>,
              ]}
            />
            <p>
              Because it looks at reasoning rather than knowledge, a child who joined from a different curriculum, or who is still building their English, can still show what they are capable of, especially in the non-verbal and spatial parts.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/cat4-test-students-computer-room-uae.webp"
            alt="Students in a UAE school computer room wearing headphones and taking an on-screen CAT4-style reasoning test with a shape puzzle"
            caption="Many UAE schools run the CAT4 on screen, in school, during the autumn term."
          />

          {/* 02 */}
          <SectionHeading num="02" id="why-uae-schools">Why do UAE schools use the CAT4?</SectionHeading>
          <div className={proseCls}>
            <p>
              In Dubai, KHDA expects private schools to run external benchmark assessments each year alongside their own tests. GL Education&apos;s guidance on testing in Dubai describes three strands: a curriculum-specific assessment, a cognitive ability test (the CAT4 for most schools) and a reading skills test. The same guidance lists the target year groups as Grades 3, 5, 7 and 9 (Years 4, 6, 8 and 10), with schools new to the test advised to cover more year groups. Check with your own school, as many test more widely.
            </p>
            <p>Schools use the results for two main reasons:</p>
            <CheckList
              items={[
                <><strong>To plan teaching.</strong> CAT4 tells a teacher how a child prefers to process information, so they can adjust how they explain things.</>,
                <><strong>To check progress fairly.</strong> Comparing what a child <em>can</em> do (CAT4) with what they <em>are</em> achieving (school assessments) helps schools spot pupils who are under-achieving or quietly excelling.</>,
              ]}
            />
            <p>
              Some schools also use the CAT4 in admissions. Even then, it is usually read alongside reports and other assessments rather than used as a pass mark.
            </p>
          </div>

          {/* 03 */}
          <SectionHeading num="03" id="read-the-report">How to read a CAT4 report, number by number</SectionHeading>
          <div className={proseCls}>
            <p>A parent report usually shows the same few measures for each of the four batteries, plus an overall average.</p>
          </div>
          <h3 className="mt-6 mb-2 text-base sm:text-lg font-extrabold text-[#0a1f3d]">Standard Age Score (SAS)</h3>
          <div className={proseCls}>
            <p>
              The SAS is the headline number. It compares your child with a large reference group of children of the same age, in years and months. That matters: a child born in August is not penalised for being almost a year younger than a classmate born in September.
            </p>
            <CheckList
              items={[
                <><strong>100 is exactly average</strong> for that age group.</>,
                'Most children score fairly close to 100. Scores in roughly the 89 to 111 range are considered average.',
                <>An SAS is <strong>not a percentage</strong>. A score of 85 does not mean your child got 85% of the questions right.</>,
              ]}
            />
          </div>
          <h3 className="mt-6 mb-2 text-base sm:text-lg font-extrabold text-[#0a1f3d]">Stanine</h3>
          <div className={proseCls}>
            <p>
              &ldquo;Stanine&rdquo; is short for standard nine. It groups SAS scores into nine bands, from 1 (lowest) to 9 (highest), and the share of pupils in each band is fixed.
            </p>
          </div>
          <StanineChart />
          <div className={proseCls}>
            <p>
              Stanines 4, 5 and 6 together cover the middle 54% of children. <strong>A stanine of 4 is an average result,</strong> not a weak one. Parents are often surprised by this.
            </p>
          </div>
          <h3 className="mt-6 mb-2 text-base sm:text-lg font-extrabold text-[#0a1f3d]">National Percentile Rank (NPR)</h3>
          <div className={proseCls}>
            <p>
              The percentile tells you the percentage of children in the reference group who scored at or below your child. An NPR of 60 means your child scored as well as or better than 60 out of every 100 children of the same age. It is not a mark out of 100.
            </p>
          </div>

          {/* 04 */}
          <SectionHeading num="04" id="learning-bias">What &ldquo;learning bias&rdquo; means on a CAT4 report</SectionHeading>
          <div className={proseCls}>
            <p>This is the line that worries parents most, and it is usually the most helpful. The CAT4 compares a child&apos;s verbal score with their spatial score and places them in a profile:</p>
            <CheckList
              items={[
                <><strong>No bias (even profile):</strong> verbal and spatial scores are similar. The child can work well with both words and visuals.</>,
                <><strong>Verbal bias:</strong> verbal reasoning is stronger. These children often learn well from reading, discussion and written explanation.</>,
                <><strong>Spatial bias:</strong> spatial reasoning is stronger. These children often learn best from diagrams, models and seeing how parts fit together.</>,
              ]}
            />
            <p>The report may add &ldquo;mild&rdquo;, &ldquo;moderate&rdquo; or &ldquo;extreme&rdquo; to show how large the gap is.</p>
          </div>
          <ExampleProfile />
          <div className={proseCls}>
            <p>
              &ldquo;Bias&rdquo; here does not mean a problem. It describes a learning preference. A Year 8 student with a strong spatial bias who is struggling with History essays may understand the material perfectly well but find it hard to turn ideas into organised paragraphs. A timeline, a mind map or a visual essay plan can make a real difference. In the same way, a verbal-bias student who finds graphs in Physics confusing often benefits from talking through each step aloud.
            </p>
          </div>

          {/* 05 */}
          <SectionHeading num="05" id="indicators">What are CAT4 indicators?</SectionHeading>
          <div className={proseCls}>
            <p>
              For older students, many schools receive CAT4 indicators. These estimate likely outcomes in later qualifications, such as GCSE or IGCSE grades, based on how students with similar profiles have performed. Some reports show a &ldquo;most likely&rdquo; grade and an &ldquo;if challenged&rdquo; grade, which is what a student could reach with the right stretch.
            </p>
            <CheckList
              items={[
                <>They are <strong>statistical estimates, not predictions</strong> about your individual child.</>,
                'They do not know about effort, teaching, motivation, or the fact that your child just discovered they love Chemistry.',
                'They are a starting point for conversation, not a ceiling. Treat the "if challenged" grade as a target to discuss with teachers.',
              ]}
            />
            <p>
              If your child is choosing Year 10 options, indicators are one useful input. Our guide on <a href="/blogs/how-to-choose-igcse-subjects-uae" className={linkCls}>how to choose IGCSE subjects in the UAE</a> covers the other questions to ask.
            </p>
          </div>
          <h3 className="mt-6 mb-2 text-base sm:text-lg font-extrabold text-[#0a1f3d]">Four common misreadings</h3>
          <ResponsiveTable
            headers={['What parents think', 'What it actually means']}
            widths={['w-[42%]', 'w-[58%]']}
            rows={[
              ['"98 means my child failed."', 'There is no pass mark. 98 is within the average range.'],
              ['"Stanine 4 is below average."', 'Stanine 4 is part of the average band.'],
              ['"Spatial bias means they are bad at English."', 'Spatial reasoning is relatively stronger. It says nothing about how much English they know.'],
              ['"The indicator says a 6, so that is their grade."', 'Indicators describe what similar students tended to achieve. Plenty of students beat them.'],
            ]}
          />

          {/* 06 */}
          <SectionHeading num="06" id="practise">Should my child practise for the CAT4?</SectionHeading>
          <div className={proseCls}>
            <p>
              GL Assessment advises against preparing children for the CAT4, and the reason is practical. The test is meant to show how a child reasons when they meet something unfamiliar. Drilling question types can inflate a score for a while, and an inflated score gives teachers a false picture. The school may then pitch teaching at a level that does not match how the child really thinks.
            </p>
            <p>
              The most useful preparation is ordinary: a good night&apos;s sleep, breakfast, and a calm reminder that the test is not graded. If your child gets anxious before any assessment, our article on <a href="/blogs/exam-panic-before-exams-uae" className={linkCls}>exam panic in UAE students</a> has ideas that also apply here.
            </p>
          </div>
          <NarrativeBox label="PARENT TAKEAWAY">
            A CAT4 report is one snapshot of reasoning on one day. Use it to understand how your child learns, not to rank them or to set a score target.
          </NarrativeBox>

          {/* 07 */}
          <SectionHeading num="07" id="next-steps">What to do after you receive the results</SectionHeading>
          <h3 className="mt-2 mb-2 text-base sm:text-lg font-extrabold text-[#0a1f3d]">1. Compare CAT4 with school attainment</h3>
          <div className={proseCls}>
            <p>
              Put the CAT4 report next to the latest school report. If you are not sure how to read that one, see our guide to <a href="/blogs/read-uae-school-report-card" className={linkCls}>reading a UAE school report card</a>.
            </p>
          </div>
          <ResponsiveTable
            headers={['What you see', 'What it may mean']}
            widths={['w-[42%]', 'w-[58%]']}
            rows={[
              ['High CAT4, average school results', 'Your child may have more ability than they are showing. Worth discussing with the school.'],
              ['Average CAT4, high school results', 'Your child is working hard and making the most of their ability. Celebrate the effort.'],
              ['Similar levels on both', 'The picture is consistent.'],
            ]}
          />
          <h3 className="mt-6 mb-2 text-base sm:text-lg font-extrabold text-[#0a1f3d]">2. Ask the school specific questions</h3>
          <div className={proseCls}>
            <p>
              Ask how the school uses CAT4 results in class, whether your child&apos;s profile has been shared with their teachers, and what it recommends at home. Our list of <a href="/blogs/parent-teacher-meeting-questions-uae" className={linkCls}>questions to ask at a parent-teacher meeting</a> can help you prepare.
            </p>
          </div>
          <h3 className="mt-6 mb-2 text-base sm:text-lg font-extrabold text-[#0a1f3d]">3. Support the learning profile, not the score</h3>
          <div className={proseCls}>
            <CheckList
              items={[
                <><strong>Spatial strength:</strong> encourage diagrams, colour-coded notes and drawing out problems before writing.</>,
                <><strong>Verbal strength:</strong> encourage explaining ideas aloud, summarising in writing and discussing topics.</>,
                <><strong>Lower quantitative score:</strong> focus on number confidence and understanding, not speed. If maths stress is part of the picture, read our article on <a href="/blogs/maths-anxiety-teenagers-signs-causes-help" className={linkCls}>maths anxiety in teenagers</a>.</>,
              ]}
            />
          </div>
          <BlogFigure
            src="/images/blogs/cat4-spatial-learner-mind-map-online-lesson.webp"
            alt="Student in an online lesson drawing a colour-coded mind map and timeline to plan an essay, a visual approach that suits a spatial learning profile"
            caption="A student with a spatial bias often plans an essay better as a mind map or timeline."
          />
          <h3 className="mt-6 mb-2 text-base sm:text-lg font-extrabold text-[#0a1f3d]">When extra support can help</h3>
          <div className={proseCls}>
            <p>
              Most children need nothing beyond good teaching and a supportive home after a CAT4 report. Extra help makes sense when the CAT4 and school results point to the same gap: for example, a student whose verbal reasoning and English grades are both slipping, or a student with strong ability whose Maths results have stalled.
            </p>
            <p>
              Ustaad tutors work online, one to one, with students on British, IB and American curricula across the UAE. They start by understanding how a student learns, and a CAT4 profile is useful information for that conversation. We do not run CAT4 practice, for the reasons GL gives. Read more about <a href="/how-it-works" className={linkCls}>how our lessons work</a> or <a href="/tutors" className={linkCls}>meet our tutors</a>.
            </p>
          </div>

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
                      className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-[#0a1f3d] text-sm sm:text-base hover:bg-slate-50 transition cursor-pointer"
                      aria-expanded={isOpen}
                      aria-controls={`cat4-faq-${index}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[#0f4a9b] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  {/* Always in the HTML (indexable); shown when open */}
                  <div id={`cat4-faq-${index}`} hidden={!isOpen} className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Conclusion */}
          <div className={proseCls}>
            <p>
              A CAT4 report is not a report card and not a ranking. It is a picture of how your child reasons with words, numbers, shapes and space, compared fairly with children of the same age. Read the SAS as &ldquo;100 is average&rdquo;, read stanines 4 to 6 as &ldquo;average&rdquo;, and read any bias as a clue about how your child learns best. Then compare it with their school results, talk to their teachers, and support the way they learn rather than chasing a number.
            </p>
          </div>

          {/* Sources */}
          <SectionHeading num="09" id="sources">Sources and further reading</SectionHeading>
          <div className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed my-4 bg-[#f8fafd] p-5 rounded-2xl border border-slate-200">
            <p>
              <strong>GL Assessment:</strong>{' '}
              <a href="https://support.gl-assessment.co.uk/knowledge-base/assessments/cat4-support/after-the-test/scoring-and-reporting" target="_blank" rel="noopener noreferrer" className={linkCls}>CAT4 scoring and reporting</a>.
            </p>
            <p>
              <strong>GL Education:</strong>{' '}
              <a href="https://support.gl-education.com/knowledge-base/assessments/cat4-support/after-the-test/quick-data-guide" target="_blank" rel="noopener noreferrer" className={linkCls}>CAT4 quick data guide</a>.
            </p>
            <p>
              <strong>GL Education:</strong>{' '}
              <a href="https://support.gl-education.com/knowledge-base/guides/testing-in-the-uae/testing-in-the-uae/testing-in-dubai" target="_blank" rel="noopener noreferrer" className={linkCls}>Testing in Dubai</a>.
            </p>
            <p>
              <strong>Khaleej Times:</strong>{' '}
              <a href="https://www.khaleejtimes.com/uae/schools-and-parents/cat4-tests-explained-uae-parents-need-to-know" target="_blank" rel="noopener noreferrer" className={linkCls}>CAT4 tests explained: what UAE parents need to know</a>.
            </p>
            <p>
              <strong>KHDA (Dubai):</strong>{' '}
              <a href="https://www.khda.gov.ae" target="_blank" rel="noopener noreferrer" className={linkCls}>Knowledge and Human Development Authority</a>.
            </p>
            <p>Your child&apos;s school confirms which year groups sit the CAT4 and how it uses the results.</p>
          </div>

          {/* CTA */}
          <div className="my-10 rounded-2xl p-6 sm:p-8 border border-white/10 text-white text-center relative overflow-hidden shadow-xl"
            style={{ background: 'linear-gradient(135deg, #0a1f3d 0%, #0f3a7a 60%, #1e5ba8 100%)' }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C7A24A]/20 border border-[#C7A24A]/30 text-[#f0c96a] rounded-full mb-3 text-[10px] font-extrabold tracking-wider uppercase">
              FREE ORIENTATION
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white mb-2 leading-snug max-w-xl mx-auto">
              Not sure what the results mean for schoolwork?
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 max-w-lg mx-auto">
              Talk it through with us. We will look at the CAT4 profile alongside your child&apos;s school results and suggest whether any support would help, and in which subject. Lessons are online and 1-to-1, and every first 1-hour lesson includes a free 15-minute orientation.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
              <a href={BOOKING_URL}
                className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[210px] h-11 px-6 rounded-full font-bold text-white hover:brightness-110 transition text-sm shadow-md whitespace-nowrap"
                style={{ background: 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)' }}>
                Book First Session
              </a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Ustaad about CAT4 results"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[210px] h-11 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-bold text-sm transition shadow-md whitespace-nowrap">
                <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp Us
              </a>
            </div>
            <p className="mt-4 text-[11px] text-white/70">
              Support by curriculum: <a href="/british-curriculum" className="underline hover:text-white">British curriculum</a> · <a href="/ib-curriculum" className="underline hover:text-white">IB</a> · <a href="/american-curriculum" className="underline hover:text-white">American curriculum</a>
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
                Nimra writes Ustaad&apos;s guides for UAE families on school choices, exams and study habits, turning school rules and requirements into clear next steps.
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
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0f4a9b] mb-3">Related Guides on Parent Guidance</h3>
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
