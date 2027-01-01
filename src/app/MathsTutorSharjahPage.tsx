import { useState, type ReactNode, type UIEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, MessageCircle, CheckCircle2, Info, School, Clock3, Target, Calculator, X, Check } from 'lucide-react';
import { Layout, StatsBar, RelatedContent } from './shared';
import SEOHead from './shared/SEOHead';
import { breadcrumbSchema, faqSchema } from './shared/schemas';

/*
 * Maths Tutor Sharjah landing page (English, with an Arabic version at /ar/maths-tutor-sharjah).
 * Primary keyword: maths tutor Sharjah. Secondary: private maths tutor in Sharjah, online maths
 * tuition Sharjah, IGCSE / GCSE / A-Level / IB maths tutor Sharjah.
 * Lessons are online 1-to-1 only: no Sharjah office and no home visits.
 * All copy is written for this page; it does not reuse text from the other city maths pages.
 */

const URL_PATH = '/maths-tutor-sharjah';
const BOOKING = '/contact#form';
const WA_URL = 'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20we%20are%20in%20Sharjah%20and%20would%20like%20an%20online%20maths%20tutor.%20Year%20group%20and%20exam%20board%3A%20';
const GOLD = 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)';
const GOLD_TEXT = { background: 'linear-gradient(92deg,#f0c96a 0%,#fde68a 50%,#C7A24A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' } as const;

const TITLE = 'Maths Tutor Sharjah | Online IGCSE, A-Level & IB Maths';
const DESCRIPTION = 'Private maths tutor for Sharjah students, taught online 1-to-1. IGCSE, GCSE, A-Level and IB maths on your child’s exam board. Free 15-min orientation.';
const SHARE_IMAGE = '/UpdatedImages/online-maths-lesson-sharjah-share.webp';
const STEPS_IMAGE = '/UpdatedImages/online-maths-lesson-sharjah-student-at-home.webp';
const STEPS_IMAGE_ALT = 'Student writing in a maths exercise book at home during a one-to-one online lesson, with the tutor on a laptop and a calculator on the table';

const NAVY = '#0f4a9b';

/* ── Content ─────────────────────────────────────────────────────────── */

const CONTEXT = [
  { Icon: School, title: 'A different syllabus in almost every school', text: 'Brothers and sisters in the same family can be on Cambridge IGCSE and the American system at once. The tutor works from the specification, past papers and textbook your child’s school uses, so lessons never clash with class.' },
  { Icon: Clock3, title: 'Lessons that start once your child is home', text: 'After the school run and the evening traffic, nobody wants a second trip to a tuition centre. Lessons happen on a laptop at home, usually in the early evening or at the weekend.' },
  { Icon: Target, title: 'A specialist for the exact course', text: 'Extended IGCSE, Further Maths, IB Analysis and Approaches HL and AP Calculus BC each need someone who teaches that course often. Because lessons are online, the match is made from our tutors across the UAE.' },
];

type Stage = { key: string; mark: string; label: string; title: string; boards: string; points: string[]; links: { href: string; text: string }[] };
const STAGES: Stage[] = [
  {
    key: 'y7', mark: 'Y7–9', label: 'Years 7 to 9', title: 'Secure foundations before the exam courses begin',
    boards: 'British KS3 · IB MYP Years 1 to 3 · American Grades 6 to 8',
    points: [
      'Fractions, ratio and negative numbers practised until they are quick and accurate, since every later topic leans on them.',
      'Turning a worded problem into an equation and solving it, the skill many students find hardest by Year 10.',
      'A clear layout for written working, so a teacher can see the method and award marks for it.',
    ],
    links: [{ href: '/middle-school', text: 'Middle school tutoring' }],
  },
  {
    key: 'y10', mark: 'Y10–11', label: 'IGCSE and GCSE', title: 'IGCSE and GCSE maths: the right tier, then the top grades',
    boards: 'Cambridge IGCSE 0580 · Edexcel IGCSE 4MA1 · GCSE with AQA, Edexcel or OCR',
    points: [
      'Advice on Core or Extended, and Foundation or Higher, based on mock papers rather than guesswork.',
      'The topics that separate grades 7 to 9: algebraic fractions, functions, vectors and trigonometry in non-right-angled triangles.',
      'Timed past papers from your child’s own board in the run-up to the May and June exams.',
    ],
    links: [{ href: '/igcse', text: 'IGCSE tutoring' }, { href: '/gcse', text: 'GCSE tutoring' }],
  },
  {
    key: 'al', mark: 'A-Level', label: 'Years 12 and 13', title: 'A-Level Maths and Further Maths',
    boards: 'Cambridge International 9709 · Pearson Edexcel International A-Level · Edexcel 9MA0 · AQA 7357',
    points: [
      'Pure maths first: proof, differentiation, integration and trigonometry, which carry the largest share of marks.',
      'Mechanics and Statistics prepared separately, since each asks for its own way of modelling a problem.',
      'Further Maths for students heading towards engineering, physics, computing or maths at university.',
    ],
    links: [{ href: '/a-level', text: 'A-Level tutoring' }],
  },
  {
    key: 'ib', mark: 'IB DP', label: 'IB Diploma', title: 'IB Maths: Analysis and Approaches or Applications and Interpretation',
    boards: 'AA SL · AA HL · AI SL · AI HL',
    points: [
      'AA students rehearse Paper 1 without technology; AI students learn to use the GDC quickly for statistics and modelling.',
      'HL Paper 3 practice, where one long question builds in stages and rewards clear reasoning.',
      'Help planning the mathematical exploration (IA), while the work itself remains your child’s.',
    ],
    links: [{ href: '/ib-curriculum', text: 'IB tutoring' }],
  },
  {
    key: 'us', mark: 'US 9–12', label: 'American curriculum', title: 'From Algebra I to AP Calculus and SAT Math',
    boards: 'Algebra I and II · Geometry · Pre-Calculus · AP Calculus AB and BC · AP Statistics · SAT Math',
    points: [
      'Course-by-course support that keeps pace with the unit being taught at school.',
      'AP free-response practice for Calculus AB, Calculus BC and Statistics.',
      'Digital SAT Math, including making good use of the built-in Desmos graphing calculator.',
    ],
    links: [{ href: '/ap', text: 'AP tutoring' }],
  },
];

const TOPICS = [
  { key: 'algebra', name: 'Algebra', slip: 'Signs change wrongly when brackets are expanded or terms move across the equals sign.', fix: 'Writing each step on its own line, so a sign error is easy to spot and correct.' },
  { key: 'geometry', name: 'Angles and circle theorems', slip: 'The right angle is found, but no reason is written, so the reasoning mark is lost.', fix: 'Practising the exact wording examiners accept for each angle fact.' },
  { key: 'trig', name: 'Trigonometry', slip: 'The calculator is left in radians, or the sine rule is used where the cosine rule is needed.', fix: 'Checking the calculator mode and labelling the triangle before choosing a rule.' },
  { key: 'calculus', name: 'Calculus', slip: 'The x-value of a stationary point is found, but the question asked for the maximum value itself.', fix: 'Re-reading the last line of the question before writing the final answer.' },
  { key: 'stats', name: 'Statistics', slip: 'Histograms are read by bar height instead of area, so the frequencies come out wrong.', fix: 'Finding frequency density first and saying in words what the graph shows.' },
  { key: 'prob', name: 'Probability', slip: 'Probabilities along a branch are added when they should be multiplied.', fix: 'Completing every branch and checking that each pair of branches totals 1.' },
];

const PAPERS = [
  { board: 'Cambridge IGCSE 0580', rule: 'Core sits Papers 1 and 3, Extended sits Papers 2 and 4. Papers 1 and 2 are non-calculator.', calc: 'mixed' },
  { board: 'Edexcel IGCSE 4MA1', rule: 'Both papers allow a calculator.', calc: 'yes' },
  { board: 'GCSE (AQA, Edexcel, OCR)', rule: 'Three papers: a calculator is banned on one and allowed on two.', calc: 'mixed' },
  { board: 'IB Maths AA', rule: 'Paper 1 is without technology; Paper 2 and HL Paper 3 use a GDC.', calc: 'mixed' },
  { board: 'IB Maths AI', rule: 'A GDC is used on every paper.', calc: 'yes' },
  { board: 'A-Level Maths', rule: 'Every paper, pure or applied, is sat with a calculator.', calc: 'yes' },
  { board: 'Digital SAT Math', rule: 'A calculator is allowed on all maths questions, and Desmos is built in.', calc: 'yes' },
];

const LESSON = [
  { tag: 'Warm-up check', time: '10 min', text: 'A few short questions on recent work, so the tutor sees how your child thinks, not just the final answers.' },
  { tag: 'New method', time: '20 min', text: 'One idea taught on a shared whiteboard, with your child writing out the working.' },
  { tag: 'Exam practice', time: '25 min', text: 'Questions in the style of your child’s own board, marked the way a mark scheme would mark them.' },
  { tag: 'Next steps', time: '5 min', text: 'Short practice for the week, plus a brief update for parents if you would like one.' },
];

const STEPS = [
  { title: 'Tell us the course', text: 'Message us on WhatsApp or use the contact form. A photo of a recent report or test helps us choose the tutor.' },
  { title: 'Meet the tutor in the first lesson', text: 'The opening 15 minutes are free. The tutor looks over recent work with your child and sets a first target.' },
  { title: 'Agree a weekly slot', text: 'Pick a time after school or at the weekend, and move it around mocks and holidays when needed.' },
];

const FAQS = [
  { q: 'Can a maths tutor come to our home in Sharjah?', a: 'No. Ustaad teaches online only, with no home visits and no Sharjah centre. Your child joins a live one-to-one video lesson with a shared whiteboard, so the tutor can be chosen for your child’s exact course rather than for where they live.' },
  { q: 'Which maths courses can you help with?', a: 'Cambridge IGCSE 0580, Edexcel IGCSE 4MA1, GCSE with AQA, Edexcel or OCR, A-Level Maths and Further Maths, IB Maths AA and AI at SL and HL, MYP maths, and American courses from Algebra I to AP Calculus, AP Statistics and SAT Math.' },
  { q: 'My child is on the Core or Foundation tier. Can they move up?', a: 'Schools usually confirm entries after the Year 10 or Year 11 mocks. Core and Foundation papers limit the highest grade available, so if your child is close to the boundary, the tutor focuses on the higher-tier topics most likely to make the difference and keeps you updated before the school decides.' },
  { q: 'How much does maths tuition cost?', a: 'The fee depends on the level and how many lessons you book each week. Send us those details on WhatsApp and we reply with a quote. Nothing is booked until you have agreed the fee.' },
  { q: 'Is it too late to start a few weeks before exams?', a: 'Not if the goals are realistic. A short period works well for timed papers and one or two high-value topics on your child’s board. Gaps from earlier years take longer to close, and we will tell you honestly what can be done.' },
  { q: 'Can we ask for a female maths tutor?', a: 'Yes. Mention it when you first contact us. Where a female tutor is available for your child’s course and preferred times, we suggest one and confirm with you before the first lesson.' },
];

/* ── Styles ──────────────────────────────────────────────────────────── */

/* The hero follows the same dark centred style as the other landing pages. Below it the layout
   stays specific to this page (left-aligned numbered heads, tabs, marked script, lesson clock). */
const SHJ_CSS = `
@keyframes shj-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
.shj-grid { background-image: linear-gradient(rgba(122,163,224,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(122,163,224,.055) 1px, transparent 1px); background-size: 36px 36px; }
.shj-curve, .shj-tick { stroke-dasharray: 1; animation: shj-draw 1.8s .4s ease-out both; }
.shj-tick { animation-duration: .5s; animation-delay: 1.4s; }
@media (prefers-reduced-motion: reduce) { .shj-curve, .shj-tick { animation: none; } }
`;

/* ── Building blocks ─────────────────────────────────────────────────── */

/* Left-aligned head with a section number, intro sits beside the title on desktop */
function Head({ n, eyebrow, title, intro, dark = false }: { n: string; eyebrow: string; title: ReactNode; intro?: string; dark?: boolean }) {
  return (
    <div className="grid md:grid-cols-[1.15fr_1fr] gap-1.5 md:gap-10 items-end mb-4 sm:mb-7">
      <div>
        <p className={`flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] mb-1.5 ${dark ? 'text-[#f0c96a]' : 'text-[#0f4a9b]'}`}>
          <span className="inline-flex items-center justify-center min-w-[30px] h-[22px] rounded-md text-[11px] font-black text-[#0a1f3d]" style={{ background: GOLD }}>{n}</span>
          {eyebrow}
        </p>
        <h2 className={`text-[21px] sm:text-[28px] lg:text-[32px] font-extrabold leading-tight ${dark ? 'text-white' : 'text-[#0a1f3d]'}`}>{title}</h2>
      </div>
      {intro && <p className={`text-[12.5px] sm:text-[14px] leading-relaxed md:pb-1 ${dark ? 'text-blue-100/80' : 'text-[#4a5a72]'}`}>{intro}</p>}
    </div>
  );
}

/* Horizontal swipe row on mobile, grid from sm up */
function SwipeRow({ children, count, label, className }: { children: ReactNode; count: number; label: string; className: string }) {
  const [active, setActive] = useState(0);
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const card = el.firstElementChild as HTMLElement | null;
    if (card) setActive(Math.min(count - 1, Math.round(Math.abs(el.scrollLeft) / (card.offsetWidth + 12))));
  };
  return (
    <div>
      <div onScroll={onScroll} className={`flex overflow-x-auto snap-x snap-mandatory gap-3 -mx-4 px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}>{children}</div>
      <div className="sm:hidden mt-2.5 flex items-center justify-center gap-1.5" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => <span key={i} className={`h-1.5 rounded-full transition-all ${i === active ? 'w-5 bg-[#C7A24A]' : 'w-1.5 bg-[#0f4a9b]/25'}`} />)}
        <span className="ms-2 text-[11px] font-semibold text-[#6b7a90]">{label}</span>
      </div>
    </div>
  );
}

/* Hero backdrop: a marked exam script on each side of the centred text. Below xl the two papers sit
   in the bottom corners beside the short points, with maths symbols beside the heading. */
function HeroScripts() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true" translate="no" dir="ltr">
      <div className="absolute inset-0 shj-grid" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[420px] rounded-full bg-[#0f4a9b]/20 blur-3xl" />
      <div className="xl:hidden font-serif italic text-[#7aa3e0]/45 select-none">
        <span className="absolute left-[7%] top-[92px] text-[30px] sm:text-[40px] -rotate-12">π</span>
        <span className="absolute right-[7%] top-[88px] text-[34px] sm:text-[44px] rotate-6 text-[#C7A24A]/50">∫</span>
      </div>
      <svg viewBox="0 0 220 280" className="absolute left-[-3vw] bottom-11 w-[22vw] sm:left-[-10px] sm:w-[84px] lg:left-[2%] lg:w-[150px] xl:bottom-auto xl:top-1/2 xl:-translate-y-1/2 xl:w-[200px] 2xl:w-[230px] -rotate-6" fill="none">
        <rect x="14" y="14" width="196" height="256" rx="12" stroke="#7aa3e0" strokeOpacity=".18" />
        <rect x="4" y="4" width="196" height="256" rx="12" fill="#0a1a36" stroke="#7aa3e0" strokeOpacity=".4" />
        {[52, 84, 116, 148, 180, 212].map((y) => <line key={y} x1="4" x2="200" y1={y} y2={y} stroke="#7aa3e0" strokeOpacity=".12" />)}
        <line x1="36" x2="36" y1="4" y2="260" stroke="#e8a0a0" strokeOpacity=".4" />
        <g fontFamily="ui-monospace, Menlo, monospace" fontSize="17" fill="#a9c6f2">
          <text x="50" y="78">2x + 3 = 11</text>
          <text x="50" y="110">2x = 8</text>
          <text x="50" y="142" fill="#f0c96a" fontWeight="700">x = 4</text>
        </g>
        <path className="shj-tick" pathLength="1" d="M122 134 l8 9 l17 -21" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <g fontSize="11" fontWeight="800" fill="#0a1f3d" textAnchor="middle">
          <circle cx="62" cy="196" r="13" fill="#C7A24A" /><text x="62" y="200">M1</text>
          <circle cx="96" cy="196" r="13" fill="#C7A24A" /><text x="96" y="200">A1</text>
        </g>
      </svg>
      <svg viewBox="0 0 220 280" className="absolute right-[-3vw] bottom-11 w-[22vw] sm:right-[-10px] sm:w-[84px] lg:right-[2%] lg:w-[150px] xl:bottom-auto xl:top-1/2 xl:-translate-y-1/2 xl:w-[200px] 2xl:w-[230px] rotate-6" fill="none">
        <rect x="4" y="14" width="196" height="256" rx="12" stroke="#7aa3e0" strokeOpacity=".18" />
        <rect x="14" y="4" width="196" height="256" rx="12" fill="#0a1a36" stroke="#7aa3e0" strokeOpacity=".4" />
        <text x="32" y="38" fontFamily="ui-monospace, Menlo, monospace" fontSize="15" fill="#a9c6f2">y = x² − 4</text>
        {[72, 104, 136, 168, 200, 232].map((y) => <line key={y} x1="32" x2="192" y1={y} y2={y} stroke="#7aa3e0" strokeOpacity=".12" />)}
        {[48, 80, 112, 144, 176].map((x) => <line key={x} x1={x} x2={x} y1="56" y2="244" stroke="#7aa3e0" strokeOpacity=".12" />)}
        <path d="M32 136 H192 M112 56 V244" stroke="#7aa3e0" strokeOpacity=".55" strokeWidth="1.5" />
        <path className="shj-curve" pathLength="1" d="M56 64 Q112 336 168 64" stroke="#f0c96a" strokeWidth="2.5" strokeLinecap="round" />
        <g fill="#060f22" stroke="#f0c96a" strokeWidth="2"><circle cx="73.6" cy="136" r="4.5" /><circle cx="150.4" cy="136" r="4.5" /><circle cx="112" cy="200" r="4.5" /></g>
      </svg>
    </div>
  );
}

/* 03: year-group tabs */
function StageTabs() {
  const [i, setI] = useState(1);
  const s = STAGES[i];
  return (
    <div>
      <div role="tablist" aria-label="Choose a year group" className="flex gap-2 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {STAGES.map((st, k) => (
          <button key={st.key} type="button" role="tab" aria-selected={k === i} aria-controls="shj-stage" onClick={() => setI(k)}
            className={`shrink-0 rounded-xl border px-3.5 py-2 text-start transition-all ${k === i ? 'bg-[#0a1f3d] border-[#0a1f3d] text-white shadow-lg' : 'bg-white border-slate-200 text-[#0a1f3d] hover:border-[#0f4a9b]/50'}`}>
            <span className={`block text-[15px] font-black leading-tight ${k === i ? 'text-[#f0c96a]' : 'text-[#0f4a9b]'}`}>{st.mark}</span>
            <span className={`block text-[10.5px] font-semibold whitespace-nowrap ${k === i ? 'text-blue-100/80' : 'text-[#6b7a90]'}`}>{st.label}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={s.key} id="shj-stage" role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}
          className="mt-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-[0_18px_40px_-32px_rgba(10,31,61,0.6)]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3 sm:mb-4">
            <h3 className="text-[16px] sm:text-[20px] font-extrabold text-[#0a1f3d] leading-snug">{s.title}</h3>
            <div className="flex flex-wrap gap-1.5 shrink-0">
              {s.links.map((l) => (
                <a key={l.href} href={l.href} className="inline-flex items-center rounded-lg px-3 py-1.5 text-[12px] font-bold text-[#0a1f3d] hover:brightness-105" style={{ background: GOLD }}>{l.text}</a>
              ))}
            </div>
          </div>
          <p className="mb-3 sm:mb-4 rounded-lg bg-[#f4f7fc] px-3 py-2 text-[11.5px] sm:text-[12.5px] font-semibold text-[#0f4a9b]">{s.boards}</p>
          <ol className="grid md:grid-cols-3 gap-2 sm:gap-3">
            {s.points.map((p, k) => (
              <li key={p} className="flex md:flex-col gap-2.5 md:gap-1.5 text-[12.5px] sm:text-[13.5px] text-[#2c3e5c] leading-snug sm:leading-relaxed">
                <span className="shrink-0 text-[18px] md:text-[26px] font-black leading-none text-[#0f4a9b]/25 tabular-nums">0{k + 1}</span>{p}
              </li>
            ))}
          </ol>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* 04: topics set out as a marked exam script */
function MarkedScript() {
  return (
    <>
      <div className="hidden sm:block rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-[0_20px_44px_-34px_rgba(10,31,61,0.6)]">
        <div className="grid grid-cols-[200px_1fr_1fr] bg-[#0a1f3d] text-white text-[11px] font-extrabold uppercase tracking-[0.12em]">
          <span className="px-5 py-2.5">Topic</span>
          <span className="px-5 py-2.5 text-[#ffb4a6]">Where marks go</span>
          <span className="px-5 py-2.5 text-[#9be3b5]">What we do</span>
        </div>
        {TOPICS.map((t, i) => (
          <motion.div key={t.key} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.3, delay: i * 0.06 }}
            className="grid grid-cols-[200px_1fr_1fr] border-t border-slate-200 even:bg-[#fafbfe]">
            <h3 className="px-5 py-3 text-[14px] font-extrabold text-[#0a1f3d] flex items-center gap-2.5">
              <span className="font-mono text-[11px] font-bold text-[#6b7a90]">Q{i + 1}</span>{t.name}
            </h3>
            <p className="px-5 py-3 text-[13px] text-[#8a2f20] leading-snug flex gap-2 border-s border-slate-200"><X className="w-4 h-4 mt-[1px] shrink-0 text-[#c2412c]" strokeWidth={3} />{t.slip}</p>
            <p className="px-5 py-3 text-[13px] text-[#1d5c39] leading-snug flex gap-2 border-s border-slate-200"><Check className="w-4 h-4 mt-[1px] shrink-0 text-[#1f8a4c]" strokeWidth={3} />{t.fix}</p>
          </motion.div>
        ))}
      </div>
      <div className="sm:hidden">
        <SwipeRow count={TOPICS.length} label="Swipe to see each topic" className="">
          {TOPICS.map((t, i) => (
            <article key={t.key} className="shrink-0 w-[82%] snap-center rounded-2xl bg-white border border-slate-200 overflow-hidden">
              <h3 className="px-4 py-2.5 bg-[#0a1f3d] text-white text-[14px] font-extrabold flex items-center gap-2"><span className="font-mono text-[11px] text-[#f0c96a]">Q{i + 1}</span>{t.name}</h3>
              <p className="px-4 pt-3 text-[12.5px] text-[#8a2f20] leading-snug flex gap-2"><X className="w-4 h-4 shrink-0 text-[#c2412c]" strokeWidth={3} />{t.slip}</p>
              <p className="px-4 pt-2 pb-3 text-[12.5px] text-[#1d5c39] leading-snug flex gap-2"><Check className="w-4 h-4 shrink-0 text-[#1f8a4c]" strokeWidth={3} />{t.fix}</p>
            </article>
          ))}
        </SwipeRow>
      </div>
    </>
  );
}

/* 05: calculator rules as tiles */
function CalcTiles() {
  return (
    <SwipeRow count={PAPERS.length + 1} label="Swipe for every exam board" className="sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-3">
      {PAPERS.map((p) => {
        const all = p.calc === 'yes';
        return (
          <div key={p.board} className="shrink-0 w-[70%] sm:w-auto snap-center rounded-xl sm:rounded-2xl bg-white border border-slate-200 p-3 sm:p-4">
            <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
              <span className={`relative inline-flex w-7 h-7 sm:w-8 sm:h-8 items-center justify-center rounded-lg ${all ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                <Calculator className="w-4 h-4" />
                {!all && <span className="absolute w-[22px] h-[2px] rotate-45 bg-amber-700 rounded" aria-hidden="true" />}
              </span>
              <span className={`text-[9.5px] sm:text-[10.5px] font-extrabold uppercase tracking-wide leading-tight ${all ? 'text-emerald-700' : 'text-amber-800'}`}>{all ? 'Calculator on every paper' : 'Some papers without a calculator'}</span>
            </div>
            <h3 className="text-[12.5px] sm:text-[14px] font-extrabold text-[#0a1f3d] mb-0.5">{p.board}</h3>
            <p className="text-[11.5px] sm:text-[12.5px] text-[#4a5a72] leading-snug">{p.rule}</p>
          </div>
        );
      })}
      <div className="shrink-0 w-[80%] sm:w-auto snap-center sm:col-span-2 lg:col-span-1 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-white flex gap-2" style={{ background: 'linear-gradient(150deg,#0a1f3d,#0f3a7a)' }}>
        <Info className="w-4 h-4 mt-[2px] shrink-0 text-[#f0c96a]" />
        <p className="text-[11.5px] sm:text-[12px] leading-snug text-blue-100/90">Cambridge changed the IGCSE 0580 paper structure for exams from 2025, so make sure revision uses the current format. Every week includes some written work without a calculator.</p>
      </div>
    </SwipeRow>
  );
}

/* 06: the 60 minutes of a lesson as a clock face */
const SEG_COLORS = ['#7aa3e0', '#0f4a9b', '#0a1f3d', '#C7A24A'];

function LessonClock() {
  const R = 80, C = 2 * Math.PI * R;
  let acc = 0;
  const segs = LESSON.map((l, i) => {
    const mins = parseInt(l.time, 10);
    const seg = { ...l, mins, start: acc, color: SEG_COLORS[i] };
    acc += mins;
    return seg;
  });
  return (
    <div className="grid md:grid-cols-[260px_1fr] gap-4 md:gap-10 items-center">
      <div className="relative mx-auto w-[170px] sm:w-[240px]" aria-hidden="true">
        <svg viewBox="0 0 200 200" className="w-full -rotate-90">
          <circle cx="100" cy="100" r={R} fill="none" stroke="#eef2f9" strokeWidth="26" />
          {segs.map((g, i) => (
            <motion.circle key={g.tag} cx="100" cy="100" r={R} fill="none" stroke={g.color} strokeWidth="26"
              strokeDasharray={`${(g.mins / 60) * C - 2} ${C}`} strokeDashoffset={-(g.start / 60) * C}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.25 }} />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[30px] sm:text-[40px] font-black text-[#0a1f3d] leading-none">60</span>
          <span className="text-[11px] sm:text-[12px] font-bold text-[#6b7a90]">minutes</span>
        </div>
      </div>
      <div>
        <p className="text-[12.5px] sm:text-[13.5px] text-[#2c3e5c] mb-2.5"><span className="font-extrabold text-[#0f4a9b]">Bring: </span>a recent test, a homework sheet or a past paper from school.</p>
        <ol className="space-y-2">
          {segs.map((g) => (
            <li key={g.tag} className="flex gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 sm:py-2.5">
              <span className="mt-1 w-3 h-3 rounded-full shrink-0" style={{ background: g.color }} aria-hidden="true" />
              <p className="text-[12.5px] sm:text-[13.5px] text-[#2c3e5c] leading-snug">
                <span className="font-extrabold text-[#0a1f3d]">{g.tag}</span>
                <span className="mx-1.5 font-bold text-[#0f4a9b]">{g.time}</span>{g.text}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-2.5 text-[12.5px] sm:text-[13px] font-bold text-[#0a1f3d]">Every lesson ends with one clear goal for the week ahead.</p>
        <p className="text-[12px] text-[#4a5a72]">The first 15 minutes of the first lesson are a free orientation.</p>
      </div>
    </div>
  );
}

/* 08: FAQ in two columns of cards */
function FaqCard({ i, q, a, open, onToggle }: { i: number; q: string; a: string; open: boolean; onToggle: () => void }) {
  const tone = open ? 'bg-[#0f4a9b] text-white' : 'bg-[#0f4a9b]/[0.08] text-[#0f4a9b]';
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Mouse and touch shortcut only; the question itself is the real control */}
        <button type="button" onClick={onToggle} tabIndex={-1} aria-hidden="true" className={`shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-white font-extrabold text-base cursor-pointer transition-colors duration-300 ${tone}`}>?</button>
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={`maths-sharjah-faq-${i}`}
          className={`flex-1 min-w-0 min-h-[48px] flex items-center gap-3 ps-4 pe-3 sm:pe-4 py-[7px] rounded-[26px] border bg-white text-start shadow-xs cursor-pointer transition-colors hover:border-[#0f4a9b]/50 ${open ? 'border-[#0f4a9b]' : 'border-[#0f4a9b]/[0.12]'}`}>
          <h3 className="flex-1 font-semibold text-[#0a1f3d] text-[13.5px] sm:text-[14px] leading-snug">{q}</h3>
          <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${tone} ${open ? 'rotate-180' : ''}`}><ChevronDown className="w-4 h-4" /></span>
        </button>
      </div>
      {/* Always in the HTML (indexable); shown when open */}
      <div id={`maths-sharjah-faq-${i}`} hidden={!open} className="ms-[46px] sm:ms-[52px]">
        <div className="flex items-start gap-3 rounded-2xl border border-[#0f4a9b]/15 bg-[#f8fafc] p-4 lg:py-3 shadow-[0_4px_16px_rgba(15,74,155,0.06)]">
          <p className="flex-1 text-gray-600 text-[13px] sm:text-[13.5px] leading-relaxed">{a}</p>
          <span className="shrink-0 hidden sm:flex w-8 h-8 rounded-full items-center justify-center bg-[#0f4a9b] text-white" aria-hidden="true"><MessageCircle className="w-4 h-4" /></span>
        </div>
      </div>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default function MathsTutorSharjahPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Online Maths Tutoring for Sharjah Students',
    serviceType: 'Online private maths tutoring',
    description: DESCRIPTION,
    url: `https://ustaad.ae${URL_PATH}`,
    provider: { '@type': 'EducationalOrganization', '@id': 'https://ustaad.ae/#organization', name: 'Ustaad', url: 'https://ustaad.ae' },
    areaServed: { '@type': 'City', name: 'Sharjah', containedInPlace: { '@type': 'Country', name: 'United Arab Emirates' } },
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: `https://ustaad.ae${URL_PATH}`, availableLanguage: ['English', 'Arabic'] },
  };

  return (
    <Layout>
      <SEOHead
        title={TITLE}
        description={DESCRIPTION}
        canonical={URL_PATH}
        ogImage={SHARE_IMAGE}
        placename="Sharjah, UAE"
        schema={[
          service,
          breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Maths', url: '/maths' }, { name: 'Maths Tutor Sharjah', url: URL_PATH }]),
          faqSchema(FAQS),
        ]}
      />
      <style>{SHJ_CSS}</style>

      {/* ── HERO ── */}
      <section className="relative -mt-10 overflow-hidden bg-[#060f22] flex flex-col items-center justify-center pt-14 pb-12 sm:pt-16 sm:pb-14">
        <HeroScripts />
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl w-full">
          <p className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold text-blue-100/90 bg-white/[0.08] border border-white/15 mb-3 shadow-sm">ONLINE 1-TO-1 · SHARJAH FAMILIES · YEARS 7 TO 13</p>
          <h1 className="font-extrabold tracking-tight text-white leading-[1.14] mb-3 text-[clamp(1.75rem,4.2vw,3rem)] max-w-3xl [text-wrap:balance]">
            Maths Tutor in Sharjah{' '}
            <span style={GOLD_TEXT}>for IGCSE, GCSE, <span className="whitespace-nowrap">A-Level</span> and IB</span>
          </h1>
          <p className="text-blue-100/85 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl mb-5 px-4 font-medium">
            A private maths tutor in Sharjah who follows your child’s own exam board, with every lesson held online from home. We cover lower secondary maths, IGCSE and GCSE, A-Level and Further Maths, IB Maths and the American curriculum.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full px-4 mb-4">
            <a href={BOOKING} className="inline-flex items-center justify-center gap-2 w-full max-w-[290px] sm:w-auto sm:max-w-none sm:min-w-[220px] px-7 h-11 rounded-full font-bold text-xs sm:text-sm text-white transition-all hover:-translate-y-0.5 shadow-lg"
              style={{ background: 'linear-gradient(135deg,#1e5bb3,#0f4a9b,#0a3a79)', boxShadow: '0 4px 16px rgba(15,74,155,0.5)' }}>
              Book Your First Session
            </a>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 w-full max-w-[290px] sm:w-auto sm:max-w-none sm:min-w-[220px] px-6 h-11 rounded-full font-bold text-xs sm:text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] transition-all hover:-translate-y-0.5 shadow-md shadow-[#25D366]/20">
              <MessageCircle className="w-4 h-4" /> WhatsApp Us
            </a>
          </div>
          <ul className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-2 pt-1 text-xs text-blue-200/75">
            {['Lessons online from home', 'First 15 minutes free', 'Matched to your exam board'].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#f0c96a]" /> {t}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      <StatsBar />

      {/* ── SHARJAH CONTEXT ── */}
      <section className="py-8 sm:py-12" style={{ background: 'linear-gradient(160deg,#0a1f3d 0%,#0d2f63 100%)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head dark n="01" eyebrow="Sharjah context"
            title={<>Why Sharjah families choose <span style={GOLD_TEXT}>a private maths tutor</span></>}
            intro="Sharjah’s private schools are regulated by the Sharjah Private Education Authority (SPEA) and teach British, American, IB and other curricula side by side. Because the maths paper depends on the school, useful tutoring starts from your child’s own syllabus." />
          <SwipeRow count={CONTEXT.length} label="Swipe for more" className="sm:grid sm:grid-cols-3 sm:gap-0">
            {CONTEXT.map(({ Icon, title, text }, i) => (
              <div key={title} className={`shrink-0 w-[80%] sm:w-auto snap-center rounded-2xl sm:rounded-none bg-white/[0.04] sm:bg-transparent border border-white/10 sm:border-0 p-4 sm:px-7 sm:py-2 ${i > 0 ? 'sm:border-s sm:border-[#C7A24A]/40' : ''}`}>
                <span className="inline-flex w-10 h-10 items-center justify-center rounded-full mb-3 text-[#0a1f3d]" style={{ background: GOLD }}><Icon className="w-5 h-5" /></span>
                <h3 className="text-[15px] sm:text-[17px] font-extrabold text-white leading-snug mb-1.5">{title}</h3>
                <p className="text-[12.5px] sm:text-[13.5px] text-blue-100/75 leading-relaxed">{text}</p>
              </div>
            ))}
          </SwipeRow>
        </div>
      </section>

      {/* ── YEAR GROUPS ── */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head n="02" eyebrow="Year groups"
            title={<>Online maths tuition in Sharjah <span style={{ color: NAVY }}>by year group</span></>}
            intro="Choose a stage to see the courses we cover and what lessons focus on." />
          <StageTabs />
        </div>
      </section>

      {/* ── COMMON MISTAKES ── */}
      <section className="py-8 sm:py-12 bg-[#f4f7fc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head n="03" eyebrow="Common mistakes"
            title={<>Common maths difficulties <span style={{ color: NAVY }}>and how lessons fix them</span></>}
            intro="The same slips appear on papers from every board. Each row shows the mistake in red and the habit we build to stop it in green." />
          <MarkedScript />
          <p className="mt-3 text-[12px] sm:text-[12.5px] text-[#4a5a72]">
            More on this: <a href="/blogs/silly-mistakes-maths-exams" className="font-bold text-[#0f4a9b] underline underline-offset-2">why careless mistakes happen in maths exams</a> and <a href="/blogs/igcse-maths-revision-low-marks" className="font-bold text-[#0f4a9b] underline underline-offset-2">what to do when IGCSE maths revision is not working</a>.
          </p>
        </div>
      </section>

      {/* ── CALCULATOR RULES ── */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head n="04" eyebrow="Calculator rules"
            title={<>Calculator rules <span style={{ color: NAVY }}>on each maths paper</span></>}
            intro="Some papers allow a calculator throughout and others ban it on one paper, so practice needs to match your child’s board." />
          <CalcTiles />
        </div>
      </section>

      {/* ── LESSON PLAN ── */}
      <section className="py-8 sm:py-12 bg-[#fbf8f1]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head n="05" eyebrow="Lesson plan"
            title={<>What a one-hour <span style={{ color: NAVY }}>online maths lesson looks like</span></>}
            intro="Lessons fit into the early evening after school, and each hour follows a set pattern." />
          <LessonClock />
        </div>
      </section>

      {/* ── HOW TO START ── */}
      <section className="py-8 sm:py-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] mb-1.5 text-[#0f4a9b]">
            <span className="inline-flex items-center justify-center min-w-[30px] h-[22px] rounded-md text-[11px] font-black text-[#0a1f3d]" style={{ background: GOLD }}>06</span>
            How to start
          </p>
          <h2 className="text-[21px] sm:text-[28px] lg:text-[32px] font-extrabold leading-tight text-[#0a1f3d] mb-4 sm:mb-5 [text-wrap:balance]">Book a maths tutor in Sharjah <span style={{ color: NAVY }}>in three steps</span></h2>
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
            <div className="grid md:grid-cols-[1fr_1.15fr]">
              <img src={STEPS_IMAGE} alt={STEPS_IMAGE_ALT} width={1200} height={905} loading="lazy" decoding="async" className="block w-full h-[172px] sm:h-[280px] md:h-full object-cover object-[50%_12%] md:object-center" />
              <div className="min-w-0 px-4 sm:px-8 pt-4 sm:pt-1.5 sm:pb-1 flex flex-col justify-center">
                <SwipeRow count={STEPS.length} label="Swipe for more" className="sm:flex-col sm:gap-0 sm:divide-y sm:divide-slate-200">
                  {STEPS.map((st, i) => (
                    <div key={st.title} className="snap-center shrink-0 w-[84%] sm:w-auto flex gap-3.5 sm:gap-5 p-4 sm:px-0 sm:py-3.5 rounded-xl sm:rounded-none bg-[#f4f7fc] sm:bg-transparent">
                      <span className="shrink-0 w-5 sm:w-6 text-[26px] sm:text-[30px] font-extrabold leading-none text-[#0f4a9b]">{i + 1}</span>
                      <div>
                        <h3 className="text-[14.5px] sm:text-[16px] font-bold text-[#0a1f3d] leading-snug mb-0.5">{st.title}</h3>
                        <p className="text-[12.5px] sm:text-[13.5px] text-[#4a5a72] leading-relaxed">{st.text}</p>
                      </div>
                    </div>
                  ))}
                </SwipeRow>
                <p className="sm:border-t border-slate-200 py-3 text-[12.5px] sm:text-[13px] text-[#4a5a72]">
                  Prefer to look first? <a href="/tutors" className="font-bold text-[#0f4a9b] underline underline-offset-2">Meet our tutors</a> or send a question through our <a href="/contact" className="font-bold text-[#0f4a9b] underline underline-offset-2">contact page</a>.
                </p>
              </div>
            </div>
            <div className="bg-[#0a1f3d] px-4 sm:px-8 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-10">
              <div className="flex-1">
                <h2 className="text-[18px] sm:text-[22px] font-extrabold leading-tight mb-1.5 text-white">Start online maths lessons in Sharjah</h2>
                <p className="text-[12.5px] sm:text-[13.5px] leading-relaxed text-blue-100/80">Tell us the year group and exam board, and we will suggest a tutor who teaches that course. The first lesson opens with a free 15-minute orientation.</p>
              </div>
              <div className="grid grid-cols-2 sm:flex gap-2.5 shrink-0">
                <a href={BOOKING} className="inline-flex items-center justify-center h-11 px-2 sm:px-7 rounded-full font-bold text-[13px] sm:text-sm text-[#0a1f3d] bg-white hover:bg-blue-50 transition-colors">Book First Session</a>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 h-11 px-2 sm:px-7 rounded-full font-bold text-[13px] sm:text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] transition-colors">
                  <MessageCircle className="w-4 h-4" /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faqs" className="py-8 sm:py-12 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0f4a9b]/5 border border-[#0f4a9b]/[0.12] text-[#0f4a9b] text-xs font-bold mb-2.5">
              <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#0f4a9b]/10 text-[10px]" aria-hidden="true">?</span>
              <span>COMMON QUESTIONS</span>
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-[27px] font-extrabold text-[#0a1f3d] leading-tight mb-2">Questions from <span style={{ color: NAVY }}>Sharjah parents</span></h2>
            <p className="text-gray-600 text-xs sm:text-[13.5px] leading-relaxed">Answers about online lessons, courses, tiers and fees.</p>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-2">
            {FAQS.map((f, i) => <FaqCard key={f.q} i={i} q={f.q} a={f.a} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />)}
          </div>
        </div>
      </section>

      <RelatedContent
        title="More maths pages and guides"
        subtitle="Next steps for Sharjah families, from course pages to revision advice."
        subjects={[
          { label: 'Maths Tutoring', href: '/maths', note: 'Our maths service for every curriculum in the UAE.' },
          { label: 'Meet Our Tutors', href: '/tutors', note: 'Profiles of our curriculum specialists.' },
          { label: 'Contact Ustaad', href: '/contact', note: 'Ask a question or request a tutor.' },
          { label: 'Careless Mistakes in Maths', href: '/blogs/silly-mistakes-maths-exams', note: 'Where marks slip away and how to stop it.' },
          { label: 'When IGCSE Revision Stalls', href: '/blogs/igcse-maths-revision-low-marks', note: 'Changing how your child revises maths.' },
          { label: 'Gradient Explained', href: '/blogs/what-does-gradient-mean-maths-physics', note: 'One idea used in both maths and physics.' },
        ]}
        curricula={[
          { label: 'IGCSE', href: '/igcse', note: 'IGCSE courses and exam preparation.' },
          { label: 'GCSE', href: '/gcse', note: 'Support across AQA, Edexcel and OCR.' },
          { label: 'A-Level', href: '/a-level', note: 'Sixth-form subjects, Years 12 and 13.' },
          { label: 'IB Curriculum', href: '/ib-curriculum', note: 'MYP and Diploma Programme support.' },
        ]}
      />
    </Layout>
  );
}
