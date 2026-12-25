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
  Calculator,
} from 'lucide-react';
import { Layout } from './shared';
import SEOHead from './shared/SEOHead';
import { breadcrumbSchema, articleSchema } from './shared/schemas';

/*
 * Target keywords: how to calculate moles (primary), moles formula, n = m/M, number of moles,
 * moles from mass, moles from concentration and volume, molar gas volume 24 dm3, mole ratio,
 * IGCSE and A-Level chemistry stoichiometry.
 * Owner page for mole calculations. Memory and revision habits for chemistry stay with
 * /blogs/why-chemistry-fades-from-memory; signs a child needs chemistry help with
 * /blogs/early-signs-chemistry-help-uae. /chemistry and the city chemistry pages cover tutoring
 * as a service (commercial intent), not as a how-to.
 */

const BOOKING_URL = '/contact#form';
const WA_URL =
  'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%20read%20your%20guide%20to%20calculating%20moles%20and%20would%20like%20to%20ask%20about%20chemistry%20lessons.';

const THEME_GRADIENT = 'linear-gradient(90deg, #0f4a9b 0%, #1e5ba8 100%)';

const BLOG = {
  title: 'How to Calculate Moles: Formula and Worked Examples | Ustaad',
  h1: 'How to Calculate Moles in Chemistry: The Formula, Worked Examples and the Traps That Cost Marks',
  titleLine1: 'How to Calculate Moles in Chemistry:',
  titleLine2: 'The Formula, Worked Examples and the Traps That Cost Marks',
  categoryBadge: 'USTAAD UAE · ACADEMIC & EXAM SKILLS',
  slug: 'how-to-calculate-moles-chemistry',
  description:
    'How to calculate moles from mass, solution volume and gas volume, use mole ratios and avoid the common traps, with worked IGCSE and A-Level examples.',
  subtitle:
    'Moles sit underneath almost every calculation in IGCSE, A-Level and IB chemistry. This guide covers the three formulas you need, how to use a balanced equation, and the slips that cost students marks, with every step worked through in real numbers.',
  heroImage: '/images/blogs/how-to-calculate-moles-chemistry-hero.webp',
  heroAlt:
    'Secondary school student in the UAE writing the moles formula n = m ÷ M in a notebook, with a calculator, a periodic table and a digital balance on the desk',
  heroCaption: 'One formula, n = m ÷ M, unlocks most of the calculations on a chemistry paper.',
  datePublished: '2026-12-25',
  dateModified: '2026-12-25',
  publishedText: '25 December 2026',
  author: 'Nimra Shahzada',
  authorRole: 'Writer on learning and family guidance for UAE students',
  authorUrl: '/authors/nimra-shahzada',
  reviewer: 'Ustaad Editorial Team',
  reviewerRole: 'Every guide is checked for accuracy and clarity',
  reviewerUrl: '/editorial',
  readTime: '10 min read',
  tags: ['Chemistry', 'Moles', 'Stoichiometry', 'IGCSE Chemistry', 'A-Level Chemistry', 'IB Chemistry', 'Exam Technique'],
};

const FAQS = [
  {
    q: 'What is the formula for moles?',
    a: 'For a mass of a substance, moles = mass in grams ÷ molar mass in g/mol, written n = m ÷ M. For a solution, moles = concentration in mol/dm³ × volume in dm³. For a gas at room temperature and pressure, moles = volume in dm³ ÷ 24.',
  },
  {
    q: 'What is the difference between Mr and molar mass?',
    a: 'Relative formula mass (Mr) is a number with no units, found by adding the relative atomic masses in the formula. Molar mass is the mass of one mole and has the same number, in g/mol. Water has Mr = 18, so its molar mass is 18 g/mol.',
  },
  {
    q: 'How many particles are in one mole?',
    a: 'One mole contains 6.02 × 10²³ particles. This is the Avogadro constant. The particles can be atoms, molecules, ions or formula units, so always say which ones you mean.',
  },
  {
    q: 'Why do I divide cm³ by 1000?',
    a: 'Concentration is given in moles per cubic decimetre (mol/dm³), and 1 dm³ = 1000 cm³. A volume measured with a burette or pipette in cm³ has to be changed to dm³ before you multiply by the concentration.',
  },
  {
    q: 'How many significant figures should a moles answer have?',
    a: 'Usually the same number as the least precise value in the question, which is often three. Keep every digit on your calculator until the final answer, then round once, and give exactly the number the question asks for.',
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
  { label: 'What a mole actually is', id: 'what-is-a-mole' },
  { label: 'Finding the molar mass', id: 'molar-mass' },
  { label: 'Moles from mass: n = m ÷ M', id: 'moles-from-mass' },
  { label: 'Try it: a moles calculator', id: 'moles-calculator' },
  { label: 'Using a balanced equation: mole ratios', id: 'mole-ratios' },
  { label: 'Moles in solutions and titrations', id: 'moles-in-solutions' },
  { label: 'Moles of a gas', id: 'moles-of-gas' },
  { label: 'Six traps that cost marks', id: 'common-mistakes' },
  { label: 'Where moles are assessed', id: 'exam-boards' },
  { label: 'Frequently asked questions', id: 'faqs' },
  { label: 'Sources and further reading', id: 'sources' },
];

const RELATED_GUIDES = [
  { slug: 'why-chemistry-fades-from-memory', title: 'Why Students Forget Chemistry So Quickly' },
  { slug: 'early-signs-chemistry-help-uae', title: 'Early Signs Your Child Needs Help in Chemistry' },
  { slug: 'command-words-igcse-a-level-exams', title: 'The One Word in Every Exam Question That Decides Your Marks' },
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

/* Interactive check: mass and a common substance give moles and particles */
const SUBSTANCES = [
  { name: 'Water, H₂O', mr: 18, particle: 'molecules' },
  { name: 'Carbon dioxide, CO₂', mr: 44, particle: 'molecules' },
  { name: 'Oxygen gas, O₂', mr: 32, particle: 'molecules' },
  { name: 'Sodium chloride, NaCl', mr: 58.5, particle: 'formula units' },
  { name: 'Sodium hydroxide, NaOH', mr: 40, particle: 'formula units' },
  { name: 'Calcium carbonate, CaCO₃', mr: 100, particle: 'formula units' },
  { name: 'Sulfuric acid, H₂SO₄', mr: 98, particle: 'molecules' },
];
const AVOGADRO = 6.02e23;

function sig3(x: number): string {
  if (!Number.isFinite(x) || x <= 0) return '0';
  return x >= 1000 ? Math.round(x).toString() : x.toPrecision(3);
}

function sci(x: number): React.ReactNode {
  if (!Number.isFinite(x) || x <= 0) return '0';
  const exp = Math.floor(Math.log10(x));
  const mant = (x / 10 ** exp).toFixed(2);
  return <>{mant} × 10<sup>{exp}</sup></>;
}

function MolesCalculator() {
  const [idx, setIdx] = useState(5);
  const [mass, setMass] = useState('25.0');
  const s = SUBSTANCES[idx];
  const m = parseFloat(mass);
  const valid = Number.isFinite(m) && m > 0;
  const n = valid ? m / s.mr : 0;
  return (
    <div id="moles-calculator-tool" className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-white p-4 sm:p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-1">
        <Calculator className="h-4 w-4 text-[#C7A24A]" />
        <span className="text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider">Moles calculator</span>
      </div>
      <p className="text-[12px] text-gray-500 mb-4">Pick a substance and type a mass in grams. Then check the working below against your own.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block text-[12px] font-bold text-[#0a1f3d]">
          Substance
          <select value={idx} onChange={(e) => setIdx(Number(e.target.value))}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[13px] font-medium text-gray-700 focus:border-[#0f4a9b] focus:outline-none">
            {SUBSTANCES.map((sub, i) => <option key={sub.name} value={i}>{sub.name}</option>)}
          </select>
        </label>
        <label className="block text-[12px] font-bold text-[#0a1f3d]">
          Mass in grams
          <input type="number" inputMode="decimal" min="0" step="any" value={mass} onChange={(e) => setMass(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[13px] font-medium text-gray-700 focus:border-[#0f4a9b] focus:outline-none" />
        </label>
      </div>
      <div className="mt-4 rounded-xl bg-[#f8fafd] border border-[#0f4a9b]/10 p-4 text-[13px] text-[#0a1f3d] leading-relaxed" aria-live="polite">
        {valid ? (
          <>
            <p><span className="font-bold">Molar mass:</span> M = {s.mr} g/mol</p>
            <p><span className="font-bold">Moles:</span> n = {m} ÷ {s.mr} = <span className="font-extrabold text-[#0f4a9b]">{sig3(n)} mol</span></p>
            <p><span className="font-bold">Particles:</span> {sig3(n)} × 6.02 × 10<sup>23</sup> = {sci(n * AVOGADRO)} {s.particle}</p>
          </>
        ) : (
          <p>Type a mass greater than zero to see the working.</p>
        )}
      </div>
    </div>
  );
}

/* Coded graphic: the moles triangle linking mass, moles and molar mass */
function MolesMap() {
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-white p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">Three routes into moles</span>
      <p className="text-[12px] text-gray-500 mb-4">Whatever the question gives you, change it into moles first. Moles are the only quantity a balanced equation compares.</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { from: 'Mass of a solid', unit: 'grams', rule: 'n = m ÷ M', back: 'm = n × M' },
          { from: 'Solution', unit: 'mol/dm³ and cm³', rule: 'n = c × V(dm³)', back: 'c = n ÷ V(dm³)' },
          { from: 'Gas at RTP', unit: 'dm³', rule: 'n = V ÷ 24', back: 'V = n × 24' },
        ].map((r) => (
          <div key={r.from} className="rounded-xl border border-slate-200 bg-[#f8fafd] p-3.5">
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0f4a9b]/70">{r.from}</span>
            <span className="block text-[11px] text-gray-500 mb-2">{r.unit}</span>
            <span className="block text-[15px] font-extrabold text-[#0a1f3d]">{r.rule}</span>
            <span className="block text-[12px] text-gray-600 mt-1">Back again: {r.back}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl p-3 text-center text-[12.5px] font-bold text-white" style={{ background: THEME_GRADIENT }}>
        Moles of A × (B ÷ A from the balanced equation) = moles of B
      </div>
    </figure>
  );
}

export default function MolesCalculationBlog() {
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
              timeRequired: 'PT10M',
            }),
            articleSection: 'Academic & Exam Skills',
            keywords: 'how to calculate moles, moles formula, number of moles, n = m/M, moles concentration volume, molar gas volume, mole ratio, stoichiometry IGCSE A-Level',
          },
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blogs' },
            { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' },
            { name: 'How to Calculate Moles', url: canonical },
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
          <span className="text-[#0f4a9b] font-semibold truncate max-w-[180px]">How to Calculate Moles</span>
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
              A Year 10 student in Sharjah is asked what mass of carbon dioxide forms when 25.0 g of calcium carbonate is heated. She knows the equation, she knows the relative atomic masses, and she still writes 25.0 g, because &ldquo;one goes to one&rdquo;. The answer is 11.0 g, and the method marks go with it.
            </p>
            <p>
              The equation was right. The missing step was moles. Equations compare particles, not grams, so every reacting-mass, titration and gas-volume question starts by changing what you are given into moles. Once that habit is secure, most chemistry calculations follow the same four or five lines of working.
            </p>
          </div>

          {/* Quick answer */}
          <div className="my-6 p-4 sm:p-5 rounded-2xl text-white shadow-md" style={{ background: THEME_GRADIENT }}>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-[#F5D77F] font-extrabold mb-1.5">Quick answer</span>
            <p className="text-[13.5px] leading-relaxed text-white/95">
              Moles = mass in grams ÷ molar mass (n = m ÷ M). For a solution, moles = concentration in mol/dm³ × volume in dm³. For a gas at room temperature and pressure, moles = volume in dm³ ÷ 24. Then use the balanced equation to change moles of one substance into moles of another.
            </p>
          </div>

          {/* 01 */}
          <SectionHeading num="01" id="what-is-a-mole">What a mole actually is</SectionHeading>
          <div className={proseCls}>
            <p>
              A mole is a counting unit, like a dozen, only much larger. One mole of anything contains 6.02 × 10<sup>23</sup> particles. That number is the <strong>Avogadro constant</strong>. Chemists use it because atoms are far too small to count one by one, but a mole of them is an amount you can weigh on a balance.
            </p>
            <p>
              The useful part is the link to mass. One mole of a substance has a mass in grams equal to its relative formula mass. One mole of carbon atoms has a mass of 12 g. One mole of water molecules has a mass of 18 g. So a balance in a school lab is, in effect, a particle counter.
            </p>
          </div>

          {/* 02 */}
          <SectionHeading num="02" id="molar-mass">Finding the molar mass</SectionHeading>
          <div className={proseCls}>
            <p>
              Add up the relative atomic masses (A<sub>r</sub>) of every atom in the formula, using the periodic table your exam provides. The total is the relative formula mass (M<sub>r</sub>). The molar mass M is the same number, in g/mol.
            </p>
          </div>
          <ResponsiveTable
            headers={['Substance', 'Working', 'Molar mass']}
            widths={['w-[30%]', 'w-[44%]', 'w-[26%]']}
            rows={[
              ['Water, H₂O', '(2 × 1) + 16', '18 g/mol'],
              ['Oxygen gas, O₂', '2 × 16', '32 g/mol'],
              ['Carbon dioxide, CO₂', '12 + (2 × 16)', '44 g/mol'],
              ['Sodium chloride, NaCl', '23 + 35.5', '58.5 g/mol'],
              ['Calcium carbonate, CaCO₃', '40 + 12 + (3 × 16)', '100 g/mol'],
              ['Sulfuric acid, H₂SO₄', '(2 × 1) + 32 + (4 × 16)', '98 g/mol'],
            ]}
          />
          <div className={proseCls}>
            <p>
              Brackets in a formula multiply everything inside them. Calcium hydroxide, Ca(OH)<sub>2</sub>, contains two oxygen atoms and two hydrogen atoms: 40 + (2 × 16) + (2 × 1) = 74 g/mol.
            </p>
          </div>

          {/* 03 */}
          <SectionHeading num="03" id="moles-from-mass">Moles from mass: n = m ÷ M</SectionHeading>
          <Formula label="Moles from mass">
            Moles (mol) = mass (g) ÷ molar mass (g/mol)
          </Formula>
          <div className={proseCls}>
            <p>
              <strong>Example 1: mass to moles.</strong> How many moles are in 25.0 g of calcium carbonate? n = 25.0 ÷ 100 = 0.250 mol.
            </p>
            <p>
              <strong>Example 2: moles to mass.</strong> What is the mass of 0.150 mol of sodium hydroxide? Rearrange to m = n × M, so m = 0.150 × 40 = 6.00 g.
            </p>
            <p>
              <strong>Example 3: moles to particles.</strong> How many formula units are in that 0.250 mol of calcium carbonate? 0.250 × 6.02 × 10<sup>23</sup> = 1.51 × 10<sup>23</sup>.
            </p>
            <p>
              Write the formula first, then substitute with units, then calculate. A line like &ldquo;n = m ÷ M = 25.0 ÷ 100&rdquo; earns the method mark even if a later step slips.
            </p>
          </div>

          {/* 04 */}
          <SectionHeading num="04" id="moles-calculator">Try it: a moles calculator</SectionHeading>
          <div className={proseCls}>
            <p>
              Work the answer out on paper first, then use the calculator to check it. It shows each line of working, so you can see where your own answer went a different way.
            </p>
          </div>
          <MolesCalculator />

          {/* 05 */}
          <SectionHeading num="05" id="mole-ratios">Using a balanced equation: mole ratios</SectionHeading>
          <div className={proseCls}>
            <p>
              The numbers in front of each formula in a balanced equation give the ratio of moles that react. This is the step the Sharjah student skipped. The method is the same every time:
            </p>
            <CheckList
              items={[
                'Change what you are given into moles.',
                'Use the balanced equation to find the moles of the substance you want.',
                'Change those moles into the unit the question asks for: grams, dm³ or mol/dm³.',
              ]}
            />
          </div>
          <MolesMap />
          <h3 className="mt-5 mb-1 text-base sm:text-lg font-extrabold text-[#0a1f3d]">Worked example: heating calcium carbonate</h3>
          <Formula label="Balanced equation">
            CaCO₃ → CaO + CO₂
          </Formula>
          <div className={proseCls}>
            <p>
              25.0 g of CaCO<sub>3</sub> is 25.0 ÷ 100 = 0.250 mol. The ratio of CaCO<sub>3</sub> to CO<sub>2</sub> is 1 : 1, so 0.250 mol of CO<sub>2</sub> forms. Its mass is 0.250 × 44 = 11.0 g.
            </p>
          </div>
          <h3 className="mt-5 mb-1 text-base sm:text-lg font-extrabold text-[#0a1f3d]">When the ratio is not 1 : 1</h3>
          <Formula label="Balanced equation">
            2H₂ + O₂ → 2H₂O
          </Formula>
          <div className={proseCls}>
            <p>
              What mass of oxygen reacts with 4.0 g of hydrogen? Hydrogen gas is H<sub>2</sub>, so M = 2 g/mol and n = 4.0 ÷ 2 = 2.0 mol. The ratio of H<sub>2</sub> to O<sub>2</sub> is 2 : 1, so 1.0 mol of O<sub>2</sub> reacts. Its mass is 1.0 × 32 = 32 g. The same 2.0 mol of hydrogen makes 2.0 mol of water, which is 36 g.
            </p>
          </div>
          <NarrativeBox label="STUDENT TAKEAWAY">
            Before you multiply or divide by a ratio, write it out with the formulas: &ldquo;H₂ : O₂ = 2 : 1&rdquo;. It takes five seconds and stops the most common slip in reacting-mass questions, using the ratio upside down.
          </NarrativeBox>

          {/* 06 */}
          <SectionHeading num="06" id="moles-in-solutions">Moles in solutions and titrations</SectionHeading>
          <Formula label="Moles in a solution">
            Moles (mol) = concentration (mol/dm³) × volume (dm³), and volume in dm³ = volume in cm³ ÷ 1000
          </Formula>
          <div className={proseCls}>
            <p>
              Titration questions use this formula twice: once for the solution whose concentration you know, and once, rearranged, for the one you are finding.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/titration-burette-conical-flask-moles.webp"
            alt="Close-up of a student controlling a burette tap during a titration in a UAE school chemistry lab, with a conical flask on a white tile and a results table beside it"
            caption="A titration gives two volumes and one known concentration. Moles connect them."
          />
          <h3 className="mt-5 mb-1 text-base sm:text-lg font-extrabold text-[#0a1f3d]">Worked example: finding an acid concentration</h3>
          <div className={proseCls}>
            <p>
              25.0 cm<sup>3</sup> of 0.100 mol/dm<sup>3</sup> sodium hydroxide is neutralised by 20.0 cm<sup>3</sup> of hydrochloric acid. What is the concentration of the acid?
            </p>
          </div>
          <ResponsiveTable
            headers={['Step', 'Working', 'Result']}
            widths={['w-[30%]', 'w-[44%]', 'w-[26%]']}
            rows={[
              ['Moles of NaOH', '0.100 × (25.0 ÷ 1000)', '0.00250 mol'],
              ['Ratio from NaOH + HCl → NaCl + H₂O', 'NaOH : HCl = 1 : 1', '0.00250 mol HCl'],
              ['Concentration of HCl', '0.00250 ÷ (20.0 ÷ 1000)', '0.125 mol/dm³'],
            ]}
          />
          <div className={proseCls}>
            <p>
              Now change the acid to sulfuric acid, with the same volumes: H<sub>2</sub>SO<sub>4</sub> + 2NaOH → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O. The ratio is now H<sub>2</sub>SO<sub>4</sub> : NaOH = 1 : 2, so only 0.00125 mol of acid reacts, and its concentration is 0.00125 ÷ 0.0200 = 0.0625 mol/dm<sup>3</sup>. Same readings, half the answer. That is why the ratio step is never optional.
            </p>
          </div>

          {/* 07 */}
          <SectionHeading num="07" id="moles-of-gas">Moles of a gas</SectionHeading>
          <Formula label="Gas at room temperature and pressure">
            Moles (mol) = volume (dm³) ÷ 24, or volume (cm³) ÷ 24 000
          </Formula>
          <div className={proseCls}>
            <p>
              At room temperature and pressure (RTP), one mole of any gas takes up about 24 dm<sup>3</sup>. This is the molar gas volume used on IGCSE papers. In the calcium carbonate example, 0.250 mol of CO<sub>2</sub> would fill 0.250 × 24 = 6.00 dm<sup>3</sup>.
            </p>
            <p>
              At A-Level and IB, questions at other temperatures and pressures use the ideal gas equation, pV = nRT, with pressure in pascals, volume in m<sup>3</sup> and temperature in kelvin. If a question does not say RTP, check which conditions it gives before reaching for 24.
            </p>
          </div>

          {/* 08 */}
          <SectionHeading num="08" id="common-mistakes">Six traps that cost marks</SectionHeading>
          <div className={proseCls}>
            <p>
              These slips appear again and again in chemistry scripts. Most of them are about units and formulas, not about understanding:
            </p>
          </div>
          <ResponsiveTable
            headers={['Trap', 'What happens', 'The fix']}
            widths={['w-[26%]', 'w-[40%]', 'w-[34%]']}
            rows={[
              ['Grams through the ratio', 'Using the equation ratio on masses, not moles', 'Change to moles before using the equation'],
              ['cm³ left as cm³', 'An answer 1000 times too large', 'Divide by 1000 before multiplying by concentration'],
              ['O instead of O₂', 'Using 16 for oxygen gas instead of 32', 'Write the formula of the substance before finding M'],
              ['Ratio upside down', 'Multiplying by 2 when you should halve', 'Write the ratio with formulas: A : B = 1 : 2'],
              ['Rounding too early', 'A final answer one or two digits out', 'Keep calculator values, round once at the end'],
              ['No units', 'A correct number with no unit can lose the mark', 'Write mol, g, dm³ or mol/dm³ every time'],
            ]}
          />
          <div className={proseCls}>
            <p>
              Many of these look like careless errors but come from habits that only show under time pressure. Our guide to <a href="/blogs/silly-mistakes-maths-exams" className={linkCls}>silly mistakes in exams</a> explains why they happen and how to train them out, and the <a href="/blogs/command-words-igcse-a-level-exams" className={linkCls}>command words guide</a> shows what &ldquo;calculate&rdquo;, &ldquo;determine&rdquo; and &ldquo;deduce&rdquo; expect you to write.
            </p>
          </div>

          {/* 09 */}
          <SectionHeading num="09" id="exam-boards">Where moles are assessed in UAE schools</SectionHeading>
          <div className={proseCls}>
            <p>
              Students in British, IB and American schools across Dubai, Abu Dhabi, Sharjah and Al Ain meet mole calculations at different stages:
            </p>
          </div>
          <ResponsiveTable
            headers={['Course', 'Where it appears']}
            widths={['w-[34%]', 'w-[66%]']}
            rows={[
              ['Cambridge IGCSE Chemistry (0620)', 'The Stoichiometry topic. Much of the mole work, including concentration and gas volume calculations, is Supplement content for Extended candidates.'],
              ['Pearson Edexcel International GCSE Chemistry', 'Calculations with moles, reacting masses and solutions in the Principles of chemistry section.'],
              ['Cambridge AS & A Level Chemistry (9701)', 'Atoms, molecules and stoichiometry, then used in almost every later topic, including equilibria and the practical papers.'],
              ['IB Diploma Chemistry', 'Structure 1.4, counting particles by mass: the mole, and the reactivity topics built on it.'],
            ]}
          />
          <div className={proseCls}>
            <p>
              The rules are the same on every board, so once the steps are secure, past papers are the best practice. Mock exams in January are a good moment to check them, and our guide to <a href="/blogs/igcse-preparation-past-papers-final-step" className={linkCls}>using past papers</a> explains how to get the most from each one. If formulas and methods seem to slip away between topics, <a href="/blogs/why-chemistry-fades-from-memory" className={linkCls}>why chemistry fades from memory</a> covers the habits that make them stick.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/online-chemistry-lesson-mole-ratio-whiteboard.webp"
            alt="Student at home in the UAE in an online one-to-one chemistry lesson on a laptop, with a shared whiteboard showing a balanced equation and a mole ratio table"
            caption="In an online lesson, the tutor and student work through the same equation on a shared whiteboard, one line of working at a time."
          />

          {/* FAQs */}
          <SectionHeading num="10" id="faqs">Frequently asked questions</SectionHeading>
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
                      aria-controls={`mol-faq-${index}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[#0f4a9b] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  {/* Always in the HTML (indexable); shown when open */}
                  <div id={`mol-faq-${index}`} hidden={!isOpen} className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sources */}
          <SectionHeading num="11" id="sources">Sources and further reading</SectionHeading>
          <div className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed my-4 bg-[#f8fafd] p-5 rounded-2xl border border-slate-200">
            <p>
              <strong>BIPM:</strong>{' '}
              <a href="https://www.bipm.org/en/measurement-units/si-base-units" target="_blank" rel="noopener noreferrer" className={linkCls}>SI base units</a>, including the definition of the mole and the Avogadro constant.
            </p>
            <p>
              <strong>Cambridge International:</strong>{' '}
              <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-chemistry-0620/" target="_blank" rel="noopener noreferrer" className={linkCls}>Cambridge IGCSE Chemistry (0620)</a> and{' '}
              <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-chemistry-9701/" target="_blank" rel="noopener noreferrer" className={linkCls}>Cambridge International AS &amp; A Level Chemistry (9701)</a>.
            </p>
            <p>
              <strong>International Baccalaureate:</strong>{' '}
              <a href="https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/chemistry/" target="_blank" rel="noopener noreferrer" className={linkCls}>Diploma Programme Chemistry</a>.
            </p>
            <p>Relative atomic masses here are the rounded values printed on most exam periodic tables. Use the table your own exam provides.</p>
          </div>

          {/* CTA */}
          <div className="my-10 rounded-2xl p-6 sm:p-8 border border-white/10 text-white text-center relative overflow-hidden shadow-xl"
            style={{ background: 'linear-gradient(135deg, #0a1f3d 0%, #0f3a7a 60%, #1e5ba8 100%)' }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C7A24A]/20 border border-[#C7A24A]/30 text-[#f0c96a] rounded-full mb-3 text-[10px] font-extrabold tracking-wider uppercase">
              CHEMISTRY CALCULATIONS
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white mb-2 leading-snug max-w-xl mx-auto">
              Losing marks on mole calculations?
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 max-w-lg mx-auto">
              An Ustaad chemistry specialist works through your child&apos;s own past-paper answers, finds the step that goes wrong, and practises it until it is secure. Lessons are online and 1-to-1 across the UAE, and every first 1-hour lesson includes a free 15-minute orientation.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
              <a href={BOOKING_URL}
                className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[210px] h-11 px-6 rounded-full font-bold text-white hover:brightness-110 transition text-sm shadow-md whitespace-nowrap"
                style={{ background: 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)' }}>
                Book First Session
              </a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Ustaad about chemistry lessons"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[210px] h-11 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-bold text-sm transition shadow-md whitespace-nowrap">
                <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp Us
              </a>
            </div>
            <p className="mt-4 text-[11px] text-white/70">
              Chemistry support: <a href="/chemistry" className="underline hover:text-white">Chemistry tutoring</a> · <a href="/chemistry-tutor-dubai" className="underline hover:text-white">Chemistry tutor Dubai</a> · <a href="/chemistry-tutor-abu-dhabi" className="underline hover:text-white">Chemistry tutor Abu Dhabi</a> · <a href="/chemistry-tutor-al-ain" className="underline hover:text-white">Chemistry tutor Al Ain</a> · <a href="/igcse" className="underline hover:text-white">IGCSE tutoring</a> · <a href="/a-level" className="underline hover:text-white">A-Level tutoring</a> · <a href="/how-it-works" className="underline hover:text-white">How Ustaad works</a>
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
              <p className="text-xs text-gray-500 leading-relaxed">Nimra writes Ustaad&apos;s guides for UAE families on school choices, exams and how students learn, turning curriculum rules into practical steps for parents.</p>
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
