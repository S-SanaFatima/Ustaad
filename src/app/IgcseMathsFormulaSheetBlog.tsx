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
  Download,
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
 * Target keywords: igcse maths formula sheet (primary), igcse maths formula sheet 2027, 0580 formula sheet,
 * cambridge igcse maths formulas, edexcel 4ma1 formula sheet, igcse maths formulas to memorise.
 * Owner page for which maths formulas are printed in the exam and which must be learned.
 * /blogs/igcse-physics-formulas-exam covers physics; /blogs/silly-mistakes-maths-exams covers careless errors.
 * Formula lists checked against the Cambridge 0580 syllabus for 2025 to 2027 (pages 60 and 61) and the
 * Pearson Edexcel 4MA1 specification, Issue 2 (Appendices 4 and 5).
 */

const BOOKING_URL = '/contact#form';
const WA_URL =
  'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%20read%20your%20IGCSE%20maths%20formula%20sheet%20guide%20and%20would%20like%20to%20ask%20about%20lessons.';
const PDF_URL = '/downloads/igcse-maths-formula-sheet-ustaad.pdf';

const THEME_GRADIENT = 'linear-gradient(90deg, #0f4a9b 0%, #1e5ba8 100%)';

const BLOG = {
  title: 'IGCSE Maths Formula Sheet 2027: What You Must Memorise | Ustaad',
  h1: 'IGCSE Maths Formula Sheet 2027: What You Must Memorise',
  titleLine1: 'IGCSE Maths Formula Sheet 2027:',
  titleLine2: 'What You Must Memorise',
  categoryBadge: 'USTAAD UAE | ACADEMIC & EXAM SKILLS',
  slug: 'igcse-maths-formula-sheet',
  description:
    'The IGCSE maths formulas printed in the 2027 exam and the ones you must learn by heart, for Cambridge 0580 Core and Extended and Edexcel 4MA1, with a free PDF.',
  subtitle:
    'Every IGCSE Maths paper comes with a list of formulas inside it. The list is shorter than most students expect, and it changes with your exam board and your tier. Here is what is printed for you, what is not, and a sheet you can print and keep on your desk.',
  heroImage: '/images/blogs/igcse-maths-formula-sheet-hero.webp',
  heroAlt:
    'Teenage girl in a navy polo shirt sorting revision cards into two piles beside an open maths notebook and a calculator, at a desk overlooking the Dubai skyline',
  heroCaption: 'Two piles are enough: formulas the exam gives you, and formulas you have to bring.',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  publishedText: '1 January 2027',
  author: 'Nimra Shahzada',
  authorRole: 'Writer on learning and family guidance for UAE students',
  authorUrl: '/authors/nimra-shahzada',
  reviewer: 'Ustaad Editorial Team',
  reviewerRole: 'Every guide is checked for accuracy and clarity',
  reviewerUrl: '/editorial',
  readTime: '8 min read',
  tags: ['IGCSE Maths', 'Formula Sheet', 'Cambridge 0580', 'Edexcel 4MA1', 'Exam Technique', 'Revision'],
};

const FAQS = [
  {
    q: 'Do you get a formula sheet in IGCSE Maths?',
    a: 'Yes. Cambridge 0580 prints a List of formulas on page 2 of every question paper, with a shorter list for Core and a longer one for Extended. Pearson Edexcel 4MA1 includes a formulae sheet in every paper too, with separate versions for Foundation and Higher Tier.',
  },
  {
    q: 'Is the quadratic formula given in IGCSE Maths?',
    a: 'It is printed on the Cambridge Extended papers (Paper 2 and Paper 4) and on the Edexcel Higher Tier papers. It is not on the Cambridge Core list or the Edexcel Foundation Tier sheet.',
  },
  {
    q: 'Is Pythagoras’ theorem on the IGCSE formula sheet?',
    a: 'No. Neither Cambridge nor Edexcel prints it. Both expect students to know it and use it, along with the sine, cosine and tangent ratios for right-angled triangles.',
  },
  {
    q: 'Can I take my own formula sheet into the exam?',
    a: 'No. You can only use the formulas printed inside the question paper. Use your own sheet for revision, then practise with the exam version so you know where each formula sits.',
  },
  {
    q: 'Is the Cambridge 0580 formula list the same for 2027?',
    a: 'Yes. One syllabus covers the 2025, 2026 and 2027 exams, so the list is the same across those years. Older past papers were written for earlier syllabuses, so they may not show the same list.',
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
  { label: 'Cambridge 0580: printed on page 2', id: 'cambridge-printed' },
  { label: 'Cambridge 0580: learn by heart', id: 'cambridge-learn' },
  { label: 'Edexcel 4MA1: a different sheet', id: 'edexcel' },
  { label: 'Print the sheet', id: 'print' },
  { label: 'Three questions where the formula is not enough', id: 'not-enough' },
  { label: 'How to learn the missing ones', id: 'how-to-learn' },
  { label: 'Frequently asked questions', id: 'faqs' },
  { label: 'Sources', id: 'sources' },
];

const RELATED_GUIDES = [
  { slug: 'silly-mistakes-maths-exams', title: 'Silly Mistakes in Maths Exams: Why They Happen and a 3-Minute Checking Routine' },
  { slug: 'igcse-maths-revision-low-marks', title: 'Hours of Revision, Still Low Marks' },
  { slug: 'igcse-physics-formulas-exam', title: 'Why IGCSE Physics Formulas Stop Working in Exams' },
];

type Row = [name: string, formula: string];

const PRINTED_ALL: Row[] = [
  ['Area of a triangle', 'A = ½bh'],
  ['Area of a circle', 'A = πr²'],
  ['Circumference of a circle', 'C = 2πr'],
  ['Curved surface area of a cylinder', 'A = 2πrh'],
  ['Curved surface area of a cone', 'A = πrl'],
  ['Surface area of a sphere', 'A = 4πr²'],
  ['Volume of a prism', 'V = Al'],
  ['Volume of a pyramid', 'V = ⅓Ah'],
  ['Volume of a cylinder', 'V = πr²h'],
  ['Volume of a cone', 'V = ⅓πr²h'],
  ['Volume of a sphere', 'V = ⁴⁄₃πr³'],
];

const PRINTED_EXTENDED: Row[] = [
  ['Quadratic formula', 'x = (−b ± √(b² − 4ac)) ÷ 2a'],
  ['Sine rule', 'a/sin A = b/sin B = c/sin C'],
  ['Cosine rule', 'a² = b² + c² − 2bc cos A'],
  ['Area of any triangle', '½ab sin C'],
];

const LEARN_ALL: Row[] = [
  ['Area of a rectangle', 'length × width'],
  ['Area of a parallelogram', 'base × height'],
  ['Area of a trapezium', '½(a + b)h'],
  ['Arc length', '(θ ÷ 360) × 2πr'],
  ['Sector area', '(θ ÷ 360) × πr²'],
  ['Pythagoras’ theorem', 'a² + b² = c²'],
  ['Sine ratio', 'sin θ = opp ÷ hyp'],
  ['Cosine ratio', 'cos θ = adj ÷ hyp'],
  ['Tangent ratio', 'tan θ = opp ÷ adj'],
  ['Average speed', 'total distance ÷ total time'],
  ['Percentage change', '(change ÷ original) × 100'],
  ['Simple interest', 'I = Prn ÷ 100'],
  ['Compound interest (final amount)', 'P(1 + r ÷ 100)ⁿ'],
  ['Gradient', 'rise ÷ run'],
  ['Angle sum of a polygon', '(n − 2) × 180°'],
];

const LEARN_EXTENDED: Row[] = [
  ['Gradient from two points', '(y₂ − y₁) ÷ (x₂ − x₁)'],
  ['Midpoint', '((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2)'],
  ['Length of a line segment', '√((x₂ − x₁)² + (y₂ − y₁)²)'],
  ['Gradients of perpendicular lines', 'm₁ × m₂ = −1'],
  ['Exact values: sine', 'sin 30° = ½, sin 45° = 1/√2, sin 60° = √3/2'],
  ['Exact values: cosine', 'cos 30° = √3/2, cos 45° = 1/√2, cos 60° = ½'],
  ['Exact values: tangent', 'tan 30° = 1/√3, tan 45° = 1, tan 60° = √3'],
];

const EDEXCEL_FOUNDATION: Row[] = [
  ['Area of a trapezium', '½(a + b)h'],
  ['Volume of a prism', 'area of cross section × length'],
  ['Volume of a cylinder', 'πr²h'],
  ['Curved surface area of a cylinder', '2πrh'],
];

const EDEXCEL_HIGHER: Row[] = [
  ['Sum of an arithmetic series', 'Sₙ = (n ÷ 2)[2a + (n − 1)d]'],
  ['Quadratic formula', 'x = (−b ± √(b² − 4ac)) ÷ 2a'],
  ['Sine rule', 'a/sin A = b/sin B = c/sin C'],
  ['Cosine rule', 'a² = b² + c² − 2bc cos A'],
  ['Area of any triangle', '½ab sin C'],
  ['Volume of a cone', '⅓πr²h'],
  ['Curved surface area of a cone', 'πrl'],
  ['Volume of a sphere', '⁴⁄₃πr³'],
  ['Surface area of a sphere', '4πr²'],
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

function NarrativeBox({ label = 'THE SHORT VERSION', children }: { label?: string; children: React.ReactNode }) {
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

/* Symbols stay left to right and untranslated on the Arabic page; formulas written in words are translated */
function Fx({ children }: { children: string }) {
  if (/[a-z]{4,}/i.test(children)) return <span className="inline-block font-semibold text-[#0a1f3d]">{children}</span>;
  return <span translate="no" dir="ltr" className="inline-block font-semibold text-[#0a1f3d]">{children}</span>;
}

function FormulaCard({ title, note, rows, tone }: { title: string; note: string; rows: Row[]; tone: 'printed' | 'learn' }) {
  const printed = tone === 'printed';
  return (
    <div className={`rounded-2xl border overflow-hidden shadow-sm bg-white ${printed ? 'border-[#0f4a9b]/20' : 'border-[#C7A24A]/50'}`}>
      <div className={`px-4 py-3 ${printed ? 'bg-[#0a1f3d] text-white' : 'bg-[#fbf3df] text-[#5c4510]'}`}>
        <span className="block text-[13px] font-extrabold">{title}</span>
        <span className={`block text-[11.5px] ${printed ? 'text-white/75' : 'text-[#5c4510]/80'}`}>{note}</span>
      </div>
      <dl className="divide-y divide-slate-100">
        {rows.map(([name, formula]) => (
          <div key={name + formula} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-3 px-4 py-2 text-[12.5px] sm:text-[13.5px] items-center">
            <dt className="text-gray-600 leading-snug">{name}</dt>
            <dd className="m-0 text-end"><Fx>{formula}</Fx></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function PdfButton() {
  return (
    <a href={PDF_URL} download target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full font-bold text-white text-sm shadow-md hover:brightness-110 transition"
      style={{ background: THEME_GRADIENT }}>
      <Download className="h-4 w-4" /> Download the formula sheet (PDF)
    </a>
  );
}

function Worked({ n, title, question, steps, answer, trap }: { n: number; title: string; question: string; steps: [label: string, working: string][]; answer: string; trap: string }) {
  return (
    <div className="my-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
      <h3 className="text-[15px] sm:text-base font-extrabold text-[#0a1f3d] mb-1.5 flex items-start gap-2">
        <span className="shrink-0 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0f4a9b] text-white text-[12px]">{n}</span>
        <span>{title}</span>
      </h3>
      <p className="text-sm text-gray-700 leading-relaxed mb-3">{question}</p>
      <div className="rounded-xl bg-[#f8fafd] border-s-4 border-[#0f4a9b] px-4 py-3 space-y-1 text-[13.5px]">
        {steps.map(([label, working]) => (
          <div key={working}>{label ? `${label} ` : null}<Fx>{working}</Fx></div>
        ))}
        <div className="pt-1 text-[#0f4a9b] font-extrabold" translate="no" dir="ltr">{answer}</div>
      </div>
      <p className="mt-3 text-[13px] text-gray-700 leading-relaxed">
        <strong className="text-[#5c4510]">Where marks go:</strong> {trap}
      </p>
    </div>
  );
}

export default function IgcseMathsFormulaSheetBlog() {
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
            keywords: 'igcse maths formula sheet, igcse maths formula sheet 2027, 0580 formula sheet, cambridge igcse maths formulas, edexcel 4ma1 formula sheet, igcse maths formulas to memorise',
          },
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blogs' },
            { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' },
            { name: 'IGCSE Maths Formula Sheet', url: canonical },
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
          <span className="text-[#0f4a9b] font-semibold truncate max-w-[180px]">IGCSE Maths Formula Sheet</span>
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
              Some of the formulas you are memorising tonight are printed on page 2 of the exam. The volume of a sphere is there. So is the curved surface of a cone. Pythagoras is not, and neither is compound interest.
            </p>
            <p>
              That makes revision simpler than it looks. Sort every formula into two piles, printed and not printed, and spend your memorising time on the second pile. The catch is that the piles are different for Cambridge and Edexcel, and different again for each tier, so check which exam you are sitting before you start.
            </p>
          </div>

          {/* Quick answer */}
          <div className="my-6 p-4 sm:p-5 rounded-2xl text-white shadow-md" style={{ background: THEME_GRADIENT }}>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-[#F5D77F] font-extrabold mb-1.5">Quick answer</span>
            <p className="text-[13.5px] leading-relaxed text-white/95">
              Cambridge 0580 prints 11 formulas on Core papers and 15 on Extended papers. Edexcel 4MA1 prints 4 on Foundation papers and 13 on Higher papers. In every version you must still know Pythagoras, the sine, cosine and tangent ratios, average speed and compound interest by heart.
            </p>
          </div>
          <div className="my-6 text-center"><PdfButton /></div>

          {/* 01 */}
          <SectionHeading num="01" id="cambridge-printed">Cambridge 0580: printed on page 2</SectionHeading>
          <div className={proseCls}>
            <p>
              Cambridge calls it the List of formulas. It appears in all four papers, including the two where calculators are not allowed: Paper 1 for Core and Paper 2 for Extended. The same list covers the 2025, 2026 and 2027 exams.
            </p>
          </div>
          <div className="my-5 space-y-4">
            <FormulaCard tone="printed" title="Core and Extended" note="Printed in Papers 1, 2, 3 and 4" rows={PRINTED_ALL} />
            <FormulaCard tone="printed" title="Extended only" note="Added in Papers 2 and 4" rows={PRINTED_EXTENDED} />
          </div>
          <div className={proseCls}>
            <p>
              The letters matter. In the cone formula, l is the sloping edge and h is the vertical height. In the prism and pyramid formulas, A is an area you usually have to work out first.
            </p>
          </div>

          {/* 02 */}
          <SectionHeading num="02" id="cambridge-learn">Cambridge 0580: learn by heart</SectionHeading>
          <div className={proseCls}>
            <p>
              The syllabus says plainly that not all required formulas are given. These are the ones students most often expect to find on page 2 and do not.
            </p>
          </div>
          <div className="my-5 space-y-4">
            <FormulaCard tone="learn" title="Core and Extended" note="Not printed anywhere in the paper" rows={LEARN_ALL} />
            <FormulaCard tone="learn" title="Extended only" note="Learn these as well" rows={LEARN_EXTENDED} />
          </div>
          <div className={proseCls}>
            <p>
              Two of these are smaller jobs than they look. Arc length and sector area are the circle formulas from page 2 multiplied by a fraction of the full turn, so you only need to remember the fraction. Density and pressure are not on this list because Cambridge gives those formulas in the question when you need them.
            </p>
          </div>

          {/* 03 */}
          <SectionHeading num="03" id="edexcel">Edexcel 4MA1: a different sheet</SectionHeading>
          <div className={proseCls}>
            <p>
              If your paper says Pearson Edexcel International GCSE Mathematics A, ignore the Cambridge lists above. Calculators may be used in both papers, and the printed sheet depends on your tier.
            </p>
          </div>
          <div className="my-5 space-y-4">
            <FormulaCard tone="printed" title="Foundation and Higher Tier" note="The only four formulas on the Foundation sheet" rows={EDEXCEL_FOUNDATION} />
            <FormulaCard tone="printed" title="Higher Tier only" note="Added to the four above" rows={EDEXCEL_HIGHER} />
          </div>
          <div className={proseCls}>
            <p>Three differences catch students who revise from the wrong board&apos;s sheet:</p>
            <CheckList
              items={[
                'Edexcel prints the area of a trapezium. Cambridge does not.',
                'Cambridge prints the area and circumference of a circle and the basic area of a triangle. Edexcel does not, so Edexcel students must know all three.',
                'Edexcel gives the formula for pressure when a question needs it, but not for density. Learn density = mass ÷ volume.',
              ]}
            />
            <p>
              The rest of the learning list is close to the Cambridge one: Pythagoras, right-angled trigonometry, speed, compound interest and gradient all come from memory. Higher Tier students add arc length and sector area.
            </p>
          </div>

          {/* 04 */}
          <SectionHeading num="04" id="print">Print the sheet</SectionHeading>
          <div className="my-4 rounded-2xl border border-[#0f4a9b]/15 bg-[#f8fafd] p-5 text-center">
            <p className="text-sm text-gray-700 leading-relaxed mb-4 max-w-md mx-auto">
              We put everything above on two pages: one for Cambridge 0580 and one for Edexcel 4MA1. Print the page for your board, and cover the formulas to test yourself.
            </p>
            <PdfButton />
            <p className="mt-3 text-[11.5px] text-gray-500">Free, no sign-up. For revision only: you cannot take it into the exam.</p>
          </div>

          {/* 05 */}
          <SectionHeading num="05" id="not-enough">Three questions where the formula is not enough</SectionHeading>
          <div className={proseCls}>
            <p>Having the formula in front of you is only the first step. Try each of these before you read the working.</p>
          </div>
          <Worked n={1} title="Perimeter of a sector"
            question="A sector has radius 9 cm and angle 40°. Find its perimeter."
            steps={[['Arc length:', '(40 ÷ 360) × 2 × π × 9 = 6.283…'], ['Perimeter:', '6.283… + 9 + 9']]}
            answer="= 24.3 cm (3 s.f.)"
            trap="stopping at the arc. The perimeter goes all the way round, so it includes both straight edges." />
          <Worked n={2} title="Radius from a volume"
            question="A sphere has a volume of 500 cm³. Find its radius."
            steps={[['', '500 = ⁴⁄₃ × π × r³'], ['', 'r³ = (3 × 500) ÷ (4 × π) = 119.36…'], ['', 'r = ∛119.36…']]}
            answer="= 4.92 cm (3 s.f.)"
            trap="taking a square root in the last step, or rounding r³ too early. Keep the full value on your calculator until the end." />
          <Worked n={3} title="Angle from the cosine rule (Extended and Higher)"
            question="A triangle has sides of 5 cm, 7 cm and 8 cm. Find the angle opposite the 8 cm side."
            steps={[['', '8² = 5² + 7² − 2 × 5 × 7 × cos A'], ['', '64 = 74 − 70 cos A'], ['', 'cos A = 10 ÷ 70']]}
            answer="A = 81.8° (1 d.p.)"
            trap="working out 74 − 70 first. The 70 is multiplied by cos A, so it cannot be subtracted from 74 on its own." />
          <div className={proseCls}>
            <p>
              None of these mistakes is about memory. They come from rushing the step after the formula, which is also where most careless marks disappear. Our guide to <a href="/blogs/silly-mistakes-maths-exams" className={linkCls}>silly mistakes in maths exams</a> shows how to find your own pattern.
            </p>
          </div>

          {/* 06 */}
          <SectionHeading num="06" id="how-to-learn">How to learn the missing ones</SectionHeading>
          <div className={proseCls}>
            <CheckList
              items={[
                <><strong>Start with a blank page.</strong> Write every formula you can remember from the learning list, then check. Only the ones you missed need work.</>,
                <><strong>Make one card for each miss.</strong> Put the name on the front. Put the formula and one worked example on the back.</>,
                <><strong>Test again after two days, then after a week.</strong> Writing a formula from memory tells you more than reading it again.</>,
                <><strong>Do past papers with the real page 2.</strong> Use papers from 2025 onwards for Cambridge, so the list matches the one you will see in the exam.</>,
              ]}
            />
            <p>
              If the formulas are secure but the marks are not moving, the gap is usually in choosing the right one or setting up the working. That is what our online 1-to-1 <a href="/maths" className={linkCls}>maths tutoring</a> focuses on, matched to your board and tier.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/igcse-maths-formula-sheet-online-lesson.webp"
            alt="Teenage boy wearing headphones drawing a triangle in a squared notebook during an online 1-to-1 maths lesson on a laptop at dusk"
            caption="Practice on real questions shows whether a formula is learned or only recognised."
          />
          <NarrativeBox>
            Find out your board and tier, print the matching page, and put your effort into the formulas the exam will not give you. Then practise the step that comes after the formula.
          </NarrativeBox>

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
                      aria-controls={`igform-faq-${index}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[#0f4a9b] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  {/* Always in the HTML (indexable); shown when open */}
                  <div id={`igform-faq-${index}`} hidden={!isOpen} className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sources */}
          <SectionHeading num="08" id="sources">Sources</SectionHeading>
          <div className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed my-4 bg-[#f8fafd] p-5 rounded-2xl border border-slate-200">
            <p>
              <strong>Cambridge International:</strong>{' '}
              <a href="https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf" target="_blank" rel="noopener noreferrer" className={linkCls}>IGCSE Mathematics 0580 syllabus for 2025, 2026 and 2027</a>, pages 60 and 61 for the two lists.
            </p>
            <p>
              <strong>Pearson Edexcel:</strong>{' '}
              <a href="https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20A/2016/Specification%20and%20sample%20assessments/international-gcse-in-mathematics-spec-a.pdf" target="_blank" rel="noopener noreferrer" className={linkCls}>International GCSE Mathematics A (4MA1) specification</a>, Appendices 4 and 5 for the two sheets.
            </p>
            <p>Both documents were checked on 1 January 2027. Ask your school which board and tier you are entered for.</p>
          </div>

          {/* CTA */}
          <div className="my-10 rounded-2xl p-6 sm:p-8 border border-white/10 text-white text-center relative overflow-hidden shadow-xl"
            style={{ background: 'linear-gradient(135deg, #0a1f3d 0%, #0f3a7a 60%, #1e5ba8 100%)' }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C7A24A]/20 border border-[#C7A24A]/30 text-[#f0c96a] rounded-full mb-3 text-[10px] font-extrabold tracking-wider uppercase">
              IGCSE MATHS SUPPORT
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white mb-2 leading-snug max-w-xl mx-auto">
              Knowing the formula is step one. Using it is where the marks are.
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 max-w-lg mx-auto">
              Ustaad maths lessons are online and 1-to-1 with a tutor matched to your child&apos;s board and tier, so practice goes into the questions that are costing marks. Enjoy a free 15-minute orientation with a paid lesson.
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
              Tutors by city: <a href="/maths-tutor-dubai" className="underline hover:text-white">Maths tutor Dubai</a> · <a href="/maths-tutor-abu-dhabi" className="underline hover:text-white">Maths tutor Abu Dhabi</a> · <a href="/maths-tutor-sharjah" className="underline hover:text-white">Maths tutor Sharjah</a>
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
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0f4a9b] mb-3">Related Guides</h3>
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
