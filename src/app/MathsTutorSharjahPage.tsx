import { useEffect, useState, type CSSProperties, type ReactNode, type UIEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, MessageCircle, CheckCircle2, Info, School, Repeat, Globe2, Calculator, X, Check } from 'lucide-react';
import { Layout, StatsBar, RelatedContent } from './shared';
import SEOHead from './shared/SEOHead';
import { cityLocalBusinessSchema, breadcrumbSchema, serviceSchema, faqSchema } from './shared/schemas';

/*
 * Maths Tutor Sharjah — landing page.
 * Primary keyword: "maths tutor Sharjah". Secondary: math tutor Sharjah, maths tuition Sharjah,
 * online math tutor, mathematics tutor, math tutor near me (answered: online), IGCSE / GCSE /
 * A-Level / IB / American maths, home maths tuition (answered: online only).
 * Wording follows Search Console data for the other city maths pages: 'math tutor' and
 * 'online math tutor' get more impressions than 'maths tutor'.
 * First Sharjah page on the site. It covers one subject, maths, across every curriculum.
 * Copy is written for Sharjah and does not repeat the other city maths pages.
 */

const URL_PATH = '/maths-tutor-sharjah';
const BOOKING = '/contact#form';
const WA_URL = 'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20we%20live%20in%20Sharjah%20and%20need%20a%20maths%20tutor.%20Year%20group%20and%20exam%20board%3A%20';
const GOLD = 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)';
const GOLD_TEXT = { background: 'linear-gradient(92deg,#f0c96a 0%,#fde68a 50%,#C7A24A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' } as const;

const TITLE = 'Maths Tutor Sharjah | Online Math Tutor for IGCSE, A-Level & IB';
const DESCRIPTION = 'Online maths tutor and math tuition for Sharjah: IGCSE, GCSE, A-Level, IB and American maths, 1-to-1 on your child’s exam board. Free 15-min orientation.';

const NAVY = '#0f4a9b';

/* ── Content ─────────────────────────────────────────────────────────── */

const CONTEXT = [
  { Icon: School, pt: 'A', title: 'One emirate, many maths exams', text: 'Sharjah’s private schools teach British, IB, American and other curricula, each with its own maths papers. Two neighbours in Al Majaz can sit completely different exams, so lessons start from your child’s syllabus, not a general course.' },
  { Icon: Repeat, pt: 'B', title: 'No drive at the end of the school day', text: 'Many Sharjah families already spend time on the road each day. Lessons happen at home on a laptop, so the hour goes on maths, not on reaching a tuition centre in Al Nahda, Muwaileh or Aljada.' },
  { Icon: Globe2, pt: 'C', title: 'Specialists for the harder courses', text: 'Further Maths, IB Analysis and Approaches HL or AP Calculus BC need a tutor who teaches that exact course. Online, your child is matched with that specialist, wherever in the UAE they are based.' },
];

type Stage = { key: string; mark: string; label: string; title: string; boards: string; points: string[]; links: { href: string; text: string }[] };
const STAGES: Stage[] = [
  {
    key: 'y7', mark: 'Y7–9', label: 'Years 7 to 9', title: 'Lower secondary: get number work secure',
    boards: 'KS3 (British) · MYP Years 1 to 3 (IB) · Grades 6 to 8 (American)',
    points: [
      'Mental arithmetic, fractions and percentages practised until your child does them without stopping to think.',
      'Simple equations, straight-line graphs and angle rules, the topics that every later year builds on.',
      'Setting out working line by line, a habit that pays off in method marks at IGCSE and GCSE.',
    ],
    links: [{ href: '/middle-school', text: 'Middle school tutoring' }],
  },
  {
    key: 'y10', mark: 'Y10–11', label: 'Years 10 and 11', title: 'IGCSE and GCSE: the two years that set the grade',
    boards: 'Cambridge IGCSE 0580 · Edexcel IGCSE 4MA1 · GCSE AQA, Edexcel, OCR',
    points: [
      'Help choosing between Core and Extended, or Foundation and Higher, using your child’s mock results.',
      'The Extended and Higher topics that separate the top grades: functions, vectors, circle theorems and harder algebra.',
      'Full past papers under timed conditions in the months before the summer exams.',
    ],
    links: [{ href: '/igcse', text: 'IGCSE tutoring' }, { href: '/gcse', text: 'GCSE tutoring' }],
  },
  {
    key: 'al', mark: 'A-Level', label: 'Years 12 and 13 (A-Level)', title: 'A-Level Maths, with Further Maths if needed',
    boards: 'Cambridge 9709 · Edexcel International A-Level · Edexcel 9MA0 · AQA 7357',
    points: [
      'Pure maths in depth: proof, calculus and trigonometric identities, where most of the marks sit.',
      'The applied papers your school chose, Mechanics or Statistics, with the modelling questions practised separately.',
      'Further Maths for students aiming at engineering, computer science, physics or maths degrees.',
    ],
    links: [{ href: '/a-level', text: 'A-Level tutoring' }],
  },
  {
    key: 'ib', mark: 'IB DP', label: 'IB Diploma (Years 12 and 13)', title: 'IB Maths AA or AI, SL or HL',
    boards: 'Analysis and Approaches · Applications and Interpretation · SL and HL',
    points: [
      'AA: algebra, proof and calculus, including the Paper 1 sat without a calculator. AI: statistics and modelling with the GDC.',
      'HL Paper 3, the long investigative questions that reward clear, step-by-step reasoning.',
      'Guidance on the maths exploration (IA): picking a topic with enough maths in it, while the writing stays your child’s.',
    ],
    links: [{ href: '/ib-curriculum', text: 'IB tutoring' }],
  },
  {
    key: 'us', mark: 'US 9–12', label: 'American curriculum (Grades 9 to 12)', title: 'Algebra, Pre-Calculus, AP Calculus and SAT Math',
    boards: 'Algebra I and II · Geometry · Pre-Calculus · AP Calculus AB and BC · SAT Math',
    points: [
      'Algebra, Geometry and Pre-Calculus, keeping pace with the unit your child is covering at school.',
      'AP Calculus AB and BC and AP Statistics, with practice on free-response questions.',
      'Digital SAT Math, including when to use the built-in Desmos calculator.',
    ],
    links: [{ href: '/ap', text: 'AP tutoring' }, { href: '/high-school', text: 'High school tutoring' }],
  },
];

const TOPICS = [
  { key: 'algebra', name: 'Algebra', slip: 'A minus sign lost when a bracket is expanded or a term changes side.', fix: 'One step per line, so every sign change is visible and easy to check.' },
  { key: 'geometry', name: 'Circle theorems and angle proofs', slip: 'A correct angle with no reason given, which loses the reasoning mark.', fix: 'Learning the examiners’ wording for each theorem and writing it beside the answer.' },
  { key: 'trig', name: 'Trigonometry', slip: 'Degrees and radians mixed up on the calculator, or the wrong rule for the triangle.', fix: 'A quick check of the calculator mode and of what the triangle gives before starting.' },
  { key: 'calculus', name: 'Calculus', slip: 'Finding where the gradient is zero, then not working out the maximum or minimum value asked for.', fix: 'Underlining what the question wants and finishing on exactly that.' },
  { key: 'stats', name: 'Statistics', slip: 'Reading a histogram by bar height instead of area, or misreading a cumulative frequency curve.', fix: 'Describing the graph in words before any number is calculated.' },
  { key: 'prob', name: 'Probability', slip: 'Adding along tree diagram branches where the probabilities should be multiplied.', fix: 'Drawing every branch and checking each set adds up to 1.' },
];

const PAPERS = [
  { board: 'Cambridge IGCSE 0580', rule: 'Papers 1 and 2 without a calculator; Papers 3 and 4 with one.', calc: 'mixed' },
  { board: 'Edexcel IGCSE 4MA1', rule: 'Calculator allowed on both papers.', calc: 'yes' },
  { board: 'GCSE (AQA, Edexcel, OCR)', rule: 'Paper 1 without a calculator; Papers 2 and 3 with one.', calc: 'mixed' },
  { board: 'IB Maths AA', rule: 'No GDC on Paper 1; GDC on Paper 2 and HL Paper 3.', calc: 'mixed' },
  { board: 'IB Maths AI', rule: 'GDC allowed on all papers.', calc: 'yes' },
  { board: 'A-Level Maths', rule: 'Calculator allowed on all papers.', calc: 'yes' },
  { board: 'Digital SAT Math', rule: 'Calculator allowed throughout, with Desmos on screen.', calc: 'yes' },
];

const LESSON = [
  { tag: 'Check what is shaky', time: '10 min', text: 'Your child tries a few questions while the tutor watches how they work, not only whether the answer is right.' },
  { tag: 'Teach one idea', time: '20 min', text: 'A single method explained on the shared whiteboard, with your child doing the writing.' },
  { tag: 'Exam questions', time: '25 min', text: 'Questions from your child’s own board, marked the way the examiner would, including method marks.' },
  { tag: 'Agree the next step', time: '5 min', text: 'A short practice set for the week, and a note for parents if you would like one.' },
];

const STEPS = [
  { title: 'Tell us the year and exam board', text: 'By WhatsApp or the form. A photo of a recent test or report helps us match the right tutor.' },
  { title: 'First lesson, starting with a free orientation', text: 'The first 15 minutes are free: the tutor goes through recent work with your child and agrees a first goal.' },
  { title: 'A regular weekly time', text: 'Weekday evenings or weekends, moved around mocks, exams and school holidays.' },
];

const FAQS = [
  { q: 'Do you send maths tutors to homes in Sharjah?', a: 'No. Every lesson is online and one-to-one, and Ustaad does not offer home visits. Your child joins a live video lesson with a shared whiteboard from home. Being online is what lets a Sharjah student work with a tutor who teaches their exact course, such as Edexcel IGCSE Higher or IB Maths AA HL.' },
  { q: 'Which maths courses do you teach for Sharjah schools?', a: 'Cambridge IGCSE 0580 and Edexcel IGCSE 4MA1, GCSE with AQA, Edexcel and OCR, A-Level Maths and Further Maths with Cambridge, Edexcel and AQA, IB Maths AA and AI at SL and HL, the MYP, and American courses from Algebra I up to AP Calculus, AP Statistics and SAT Math.' },
  { q: 'How do I know if my child should be on the higher or lower tier?', a: 'Schools usually decide the entry after the Year 10 or Year 11 mocks. The higher tier gives access to the top grades. The lower tier limits the grade: a C for Cambridge IGCSE 0580 Core, and a 5 for Edexcel IGCSE and GCSE Foundation. If your child is close to the line, the tutor can show which topics make the difference.' },
  { q: 'What does maths tuition cost in Sharjah?', a: 'The fee depends on your child’s level and how many lessons a week you want. Send us the year group, exam board and lessons per week, and we reply with a quote on WhatsApp. You agree the fee before any lesson is booked.' },
  { q: 'Can my child study with a tutor who teaches Further Maths?', a: 'Yes. Further Maths is taught by tutors who teach it regularly, covering Further Pure and whichever Mechanics, Statistics or Decision options the school has chosen. Lessons often cover A-Level Maths and Further Maths together.' },
  { q: 'Is there a female maths tutor available?', a: 'Mention it in your first message. We match a female maths tutor whenever one is available for your child’s course and preferred times, and confirm the tutor with you before booking.' },
  { q: 'Can my child get help with homework questions between lessons?', a: 'Yes. Reply Solution on our WhatsApp and send a clear photo of the question. A written, worked solution comes back with each step shown, so your child can follow it and try the next one alone. This is for practice and homework questions; assessed work such as the IB maths exploration stays your child’s own.' },
  { q: 'Can we start close to the exam?', a: 'Yes, with realistic goals. A few weeks is enough to work on one or two high-mark topics and practise timed papers on your child’s exact board. Rebuilding weak foundations from earlier years takes longer. Send the exam date and board, and we will tell you honestly what is possible.' },
  { q: 'Do you offer a free trial maths lesson?', a: 'Ask and we can arrange one. Most families book a paid 1-hour lesson instead, as its first 15 minutes are a free orientation where the tutor looks at a recent test to find where marks are being lost, so you can judge the fit before agreeing a weekly time.' },
  { q: "I searched for a math tutor near me in Sharjah. How does online tutoring compare?", a: "Lessons are online, so where you live in Sharjah makes no difference to who can teach your child. Instead of choosing from the few tutors who can drive to your area, you get a maths tutor who teaches your child’s exact course. Your child needs a laptop or tablet, a quiet desk and a stable internet connection." },
  { q: "Do you have IB math tutors and IGCSE maths tutors for Sharjah students?", a: "Yes. IB students are matched with tutors who teach Maths AA or AI at their level, SL or HL. IGCSE students are matched by board, Cambridge 0580 or Edexcel 4MA1, and by tier. Tell us the course in your first message so the match is right from the first lesson." },
  { q: 'Do you help students at American-curriculum schools in Sharjah?', a: 'Yes. We teach grade-level maths from Algebra and Geometry to Pre-Calculus, and AP Calculus and AP Statistics where the school offers them, as well as SAT Math.' },
];

/* ── Styles ──────────────────────────────────────────────────────────── */

/* Layout is deliberately different from the other city maths pages (light split hero,
   left-aligned numbered section heads, tabs, marked script, lesson clock). */
const SHJ_CSS = `
@keyframes shj-write { from { width: 0; } to { width: var(--w, 10ch); } }
@keyframes shj-pop { 0%,60% { transform: scale(0); opacity: 0; } 80% { transform: scale(1.25); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
.shj-write { display: inline-block; overflow: hidden; white-space: nowrap; vertical-align: bottom; width: 0; animation: shj-write 1.1s steps(12) forwards; }
.shj-pop { display: inline-block; animation: shj-pop 2.6s ease-out both; }
.shj-dots { background-image: radial-gradient(rgba(15,74,155,.13) 1px, transparent 1.2px); background-size: 18px 18px; }
@media (prefers-reduced-motion: reduce) { .shj-write { animation: none; width: auto; } .shj-pop { animation: none; } }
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

/* Hero visual: an exam question being answered, the board name cycles */
const HERO_BOARDS = ['Cambridge IGCSE 0580', 'Edexcel IGCSE 4MA1', 'IB Maths AA', 'A-Level Maths', 'AP Calculus BC'];

function HeroPaper() {
  const [b, setB] = useState(0);
  useEffect(() => { const t = window.setInterval(() => setB((x) => (x + 1) % HERO_BOARDS.length), 3200); return () => window.clearInterval(t); }, []);
  return (
    <div className="relative w-full max-w-[400px] mx-auto" aria-hidden="true">
      <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-[4deg] rounded-2xl bg-[#0f4a9b]/10" />
      <div className="absolute inset-0 translate-x-2 translate-y-2 rotate-[2deg] rounded-2xl bg-white border border-slate-200" />
      <div className="relative rounded-2xl bg-white border border-slate-200 shadow-[0_30px_60px_-30px_rgba(10,31,61,0.55)] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200 bg-[#f7f9fd]">
          <AnimatePresence mode="wait">
            <motion.span key={b} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}
              className="text-[12px] font-extrabold text-[#0a1f3d]">{HERO_BOARDS[b]}</motion.span>
          </AnimatePresence>
          <span className="text-[11px] font-bold text-[#6b7a90]">[2]</span>
        </div>
        <div className="relative px-5 py-4 font-mono">
          <div className="absolute start-[38px] top-0 bottom-0 w-px bg-[#e8a0a0]" />
          <p className="ps-6 text-[13px] font-bold text-[#0a1f3d] font-sans">Question 4</p>
          <p className="ps-6 text-[13px] text-[#2c3e5c] mb-3 font-sans">Solve 2x + 3 = 11. Show your working.</p>
          <div className="ps-6 space-y-1.5 text-[15px] text-[#0f4a9b]">
            <p><span className="shj-write" style={{ '--w': '11ch', animationDelay: '0.2s' } as CSSProperties}>2x + 3 = 11</span></p>
            <p><span className="shj-write" style={{ '--w': '7ch', animationDelay: '1.1s' } as CSSProperties}>2x = 8</span></p>
            <p className="flex items-center gap-3"><span className="shj-write font-bold" style={{ '--w': '6ch', animationDelay: '2s' } as CSSProperties}>x = 4</span>
              <span className="shj-pop text-[#1f8a4c]"><Check className="w-5 h-5" strokeWidth={3} /></span></p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-5 py-2.5 border-t border-dashed border-slate-200 text-[11.5px] font-sans font-semibold text-[#4a5a72]">
          <span className="inline-flex w-5 h-5 items-center justify-center rounded-full text-[10px] font-black text-[#0a1f3d]" style={{ background: GOLD }}>M1</span>
          <span className="inline-flex w-5 h-5 items-center justify-center rounded-full text-[10px] font-black text-[#0a1f3d]" style={{ background: GOLD }}>A1</span>
          Method marks
        </div>
      </div>
    </div>
  );
}

/* 02: navy band with three reasons and example schools */
const SCHOOL_GROUPS = [
  { tag: 'British', names: ['Sharjah English School', 'Wesgreen International School'] },
  { tag: 'IB', names: ['Victoria International School of Sharjah', 'German International School Sharjah'] },
];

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
        <SwipeRow count={TOPICS.length} label="Swipe for all 6 topics" className="">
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
        <p className="text-[11.5px] sm:text-[12px] leading-snug text-blue-100/90">Cambridge updated its IGCSE maths papers for exams from 2025, so check which syllabus year your child’s school is using. Lessons include written methods without a calculator every week, so a non-calculator paper feels normal.</p>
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
        <p className="text-[12.5px] sm:text-[13.5px] text-[#2c3e5c] mb-2.5"><span className="font-extrabold text-[#0f4a9b]">Start point: </span>your child’s latest test, a homework sheet or a past paper from their board.</p>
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
        <p className="mt-2.5 text-[12.5px] sm:text-[13px] font-bold text-[#0a1f3d]">Each lesson finishes with one target for the coming week.</p>
        <p className="text-[12px] text-[#4a5a72]">In the first lesson, the opening 15 minutes are a free orientation.</p>
      </div>
    </div>
  );
}

/* 08: FAQ in two columns of cards */
function FaqCard({ i, q, a, open, onToggle }: { i: number; q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className={`rounded-xl border bg-white transition-colors ${open ? 'border-[#C7A24A] shadow-[0_10px_30px_-22px_rgba(10,31,61,0.6)]' : 'border-slate-200'}`}>
      <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={`maths-sharjah-faq-${i}`} className="w-full flex items-start gap-3 px-4 py-3 text-start">
        <span className="shrink-0 font-mono text-[11px] font-bold text-[#A8892A] mt-[3px]">{String(i + 1).padStart(2, '0')}</span>
        <h3 className="flex-1 text-[13.5px] sm:text-[14px] font-bold text-[#0a1f3d] leading-snug">{q}</h3>
        <Plus className={`w-4 h-4 mt-[2px] shrink-0 text-[#0f4a9b] transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
      </button>
      {/* Always in the HTML (indexable); shown when open */}
      <div id={`maths-sharjah-faq-${i}`} hidden={!open} className="px-4 pb-3.5 ps-[46px]">
        <p className="text-[12.5px] sm:text-[13.5px] text-[#4a5a72] leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default function MathsTutorSharjahPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const half = Math.ceil(FAQS.length / 2);

  const rawCitySchema = cityLocalBusinessSchema({
    city: 'Sharjah',
    url: URL_PATH,
    name: 'Ustaad: Maths Tutor Sharjah',
    description: DESCRIPTION,
    address: { '@type': 'PostalAddress', addressLocality: 'Sharjah', addressRegion: 'Sharjah', addressCountry: 'AE' },
  });
  const { priceRange: _p, geo: _g, ...citySchema } = rawCitySchema as Record<string, unknown>;

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Online Maths Tutoring for Sharjah Students',
    description: 'Online 1-to-1 maths tutoring from Year 7 to Year 13: IGCSE, GCSE, A-Level and Further Maths, IB Maths AA and AI, and American courses to AP Calculus and SAT Math.',
    provider: { '@type': 'EducationalOrganization', '@id': 'https://ustaad.ae/#organization', name: 'Ustaad', url: 'https://ustaad.ae' },
    url: `https://ustaad.ae${URL_PATH}`,
    educationalLevel: 'Secondary school, Years 7 to 13',
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT1H' },
    offers: { '@type': 'Offer', category: 'Paid', priceCurrency: 'AED' },
  };

  return (
    <Layout>
      <SEOHead
        title={TITLE}
        description={DESCRIPTION}
        canonical={URL_PATH}
        ogImage="/UpdatedImages/maths-tutor-sharjah-online-lesson.webp"
        placename="Sharjah, UAE"
        schema={[
          { ...citySchema, paymentAccepted: 'Credit Card, Bank Transfer' },
          breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Maths', url: '/maths' }, { name: 'Maths Tutor Sharjah', url: URL_PATH }]),
          serviceSchema('Maths Tutor Sharjah', DESCRIPTION, URL_PATH),
          courseSchema,
          faqSchema(FAQS),
        ]}
      />
      <style>{SHJ_CSS}</style>

      {/* ── 01 HERO (light, split) ── */}
      <section className="relative -mt-10 overflow-hidden bg-[#fbf8f1] pt-16 pb-8 sm:pt-20 sm:pb-12">
        <div className="absolute inset-0 shj-dots opacity-70" aria-hidden="true" />
        <div className="absolute -top-24 end-[-120px] w-[420px] h-[420px] rounded-full bg-[#C7A24A]/10 blur-3xl" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center lg:text-start">
            <p className="inline-flex items-center px-3 py-1 rounded-md text-[11px] font-extrabold tracking-wide text-[#0f4a9b] bg-white border border-[#0f4a9b]/15 mb-3">SHARJAH | YEAR 7 TO 13 | ONLINE 1-TO-1</p>
            <h1 className="font-extrabold tracking-tight text-[#0a1f3d] leading-[1.12] mb-3 text-[clamp(1.75rem,4vw,3.1rem)]">
              Maths Tutor in Sharjah{' '}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(92deg,#A8892A,#C7A24A 55%,#7A5E10)' }}>for Every Curriculum, Year 7 to 13</span>
            </h1>
            <p className="text-[#3c4d68] text-[13px] sm:text-[15px] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-5">
              Online one-to-one maths tuition for Sharjah students with a mathematics tutor who teaches your child’s own exam board, from Year 7 number work to IGCSE, A-Level Further Maths and IB Math HL.
            </p>
            <div className="flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-2.5 sm:gap-3 mb-4">
              <a href={BOOKING} className="inline-flex items-center justify-center w-full max-w-[290px] sm:w-auto sm:min-w-[210px] px-7 h-11 rounded-xl font-bold text-sm text-white bg-[#0a1f3d] hover:bg-[#0f3a7a] transition-colors shadow-lg shadow-[#0a1f3d]/20">Book Your First Session</a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 w-full max-w-[290px] sm:w-auto sm:min-w-[190px] px-6 h-11 rounded-xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] transition-colors">
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
            <ul className="flex flex-wrap items-center lg:justify-start justify-center gap-x-4 gap-y-1 text-[12px] font-semibold text-[#3c4d68]">
              {['1-to-1 online', 'Free 15-min orientation', 'Every exam board'].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#A8892A]" /> {t}</li>
              ))}
            </ul>
          </motion.div>
          <div className="hidden sm:block"><HeroPaper /></div>
        </div>
      </section>

      <StatsBar />

      {/* ── 02 SHARJAH BAND ── */}
      <section className="py-8 sm:py-12" style={{ background: 'linear-gradient(160deg,#0a1f3d 0%,#0d2f63 100%)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head dark n="01" eyebrow="Maths in Sharjah"
            title={<>Why Sharjah families choose <span style={GOLD_TEXT}>a private maths tutor</span></>}
            intro="Private schools in Sharjah are overseen by the Sharjah Private Education Authority and teach a wide range of curricula. The maths your child sits depends on the school, so a good math tutor in Sharjah works from that course." />
          <SwipeRow count={CONTEXT.length} label="Swipe for more" className="sm:grid sm:grid-cols-3 sm:gap-0">
            {CONTEXT.map(({ Icon, title, text }, i) => (
              <div key={title} className={`shrink-0 w-[80%] sm:w-auto snap-center rounded-2xl sm:rounded-none bg-white/[0.04] sm:bg-transparent border border-white/10 sm:border-0 p-4 sm:px-7 sm:py-2 ${i > 0 ? 'sm:border-s sm:border-[#C7A24A]/40' : ''}`}>
                <span className="inline-flex w-10 h-10 items-center justify-center rounded-full mb-3 text-[#0a1f3d]" style={{ background: GOLD }}><Icon className="w-5 h-5" /></span>
                <h3 className="text-[15px] sm:text-[17px] font-extrabold text-white leading-snug mb-1.5">{title}</h3>
                <p className="text-[12.5px] sm:text-[13.5px] text-blue-100/75 leading-relaxed">{text}</p>
              </div>
            ))}
          </SwipeRow>
          <div className="mt-5 sm:mt-8 pt-4 border-t border-white/10 flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#f0c96a] shrink-0">Example Sharjah schools and their curricula</p>
            <ul className="flex flex-wrap gap-1.5 sm:gap-2">
              {SCHOOL_GROUPS.map((g) => g.names.map((n) => (
                <li key={n} className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-1 text-[11px] sm:text-[12px] font-semibold text-white/90">
                  <span className="text-[9.5px] font-extrabold uppercase text-[#f0c96a]">{g.tag}</span>{n}
                </li>
              )))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 03 YEAR-GROUP TABS ── */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head n="02" eyebrow="By year group"
            title={<>Sharjah maths tuition <span style={{ color: NAVY }}>for every year group</span></>}
            intro="Pick your child’s stage to see the exam boards we teach and what the lessons cover." />
          <StageTabs />
        </div>
      </section>

      {/* ── 04 MARKED SCRIPT ── */}
      <section className="py-8 sm:py-12 bg-[#f4f7fc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head n="03" eyebrow="Where marks slip"
            title={<>Where Sharjah students <span style={{ color: NAVY }}>lose maths marks</span></>}
            intro="Read it like a marked exam script: the red note is where the mark went, the green note is how lessons win it back." />
          <MarkedScript />
          <p className="mt-3 text-[12px] sm:text-[12.5px] text-[#4a5a72]">
            Read next: <a href="/blogs/silly-mistakes-maths-exams" className="font-bold text-[#0f4a9b] underline underline-offset-2">how to cut careless errors in maths exams</a>.
          </p>
        </div>
      </section>

      {/* ── 05 CALCULATOR TILES ── */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head n="04" eyebrow="Exam papers"
            title={<>Calculator rules <span style={{ color: NAVY }}>for each maths exam</span></>}
            intro="Each exam board has its own calculator rules. A student who reaches for a calculator every time can struggle on a paper that bans it." />
          <CalcTiles />
        </div>
      </section>

      {/* ── 06 LESSON CLOCK ── */}
      <section className="py-8 sm:py-12 bg-[#fbf8f1]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head n="05" eyebrow="Inside a lesson"
            title={<>How a 60-minute <span style={{ color: NAVY }}>online math lesson is spent</span></>}
            intro="The hour is split the same way every week, so your child always knows what comes next." />
          <LessonClock />
        </div>
      </section>

      {/* ── 07 STEPS + BOOKING ── */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_1fr] gap-6 lg:gap-10 items-center">
          <div>
            <Head n="06" eyebrow="Getting started"
              title={<>Book a maths tutor in Sharjah <span style={{ color: NAVY }}>in three steps</span></>} />
            <ol className="relative ms-4 border-s-2 border-dashed border-[#C7A24A]/60 space-y-4">
              {STEPS.map((st, i) => (
                <li key={st.title} className="relative ps-7">
                  <span className="absolute -start-[15px] top-0 inline-flex w-7 h-7 items-center justify-center rounded-full bg-[#0a1f3d] text-[12px] font-black text-[#f0c96a] ring-4 ring-white">{i + 1}</span>
                  <h3 className="text-[14.5px] sm:text-[16px] font-extrabold text-[#0a1f3d] leading-snug mb-0.5">{st.title}</h3>
                  <p className="text-[12.5px] sm:text-[13.5px] text-[#4a5a72] leading-relaxed">{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl p-5 sm:p-7 text-[#0a1f3d] shadow-[0_24px_50px_-30px_rgba(122,94,16,0.8)]" style={{ background: 'linear-gradient(145deg,#f6e3a8 0%,#C7A24A 60%,#A8892A 100%)' }}>
            <h2 className="text-[20px] sm:text-[26px] font-extrabold leading-tight mb-2">Start maths tutoring in Sharjah</h2>
            <p className="text-[13px] sm:text-[14px] leading-relaxed mb-4 text-[#2a2410]">Tell us your child’s year group and exam board. We match a maths tutor for that course, and the first lesson opens with a free 15-minute orientation.</p>
            <p className="text-[12.5px] sm:text-[13px] mb-5 text-[#2a2410]">From your first message to a regular weekly maths lesson.</p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a href={BOOKING} className="inline-flex items-center justify-center h-11 px-6 rounded-xl font-bold text-sm text-white bg-[#0a1f3d] hover:bg-[#0f3a7a] transition-colors">Book First Session</a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] transition-colors">
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 08 FAQ ── */}
      <section id="faqs" className="py-8 sm:py-12 bg-[#f4f7fc] border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head n="07" eyebrow="Common questions"
            title={<>Maths tutor Sharjah: <span style={{ color: NAVY }}>questions parents ask</span></>}
            intro="Online lessons, courses, tiers, fees, tutor choice and help between lessons." />
          <div className="grid md:grid-cols-2 gap-2.5 md:gap-3 items-start">
            {[FAQS.slice(0, half), FAQS.slice(half)].map((col, c) => (
              <div key={c} className="flex flex-col gap-2.5 md:gap-3">
                {col.map((f, k) => {
                  const i = c * half + k;
                  return <FaqCard key={f.q} i={i} q={f.q} a={f.a} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />;
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedContent
        title="More maths support and Sharjah pages"
        subtitle="Other Ustaad pages for maths students in Sharjah and across the UAE."
        subjects={[
          { label: 'Maths Tutoring UAE', href: '/maths', note: 'The full maths service, for all emirates and curricula.' },
          { label: 'Maths Tutor Dubai', href: '/maths-tutor-dubai', note: 'For Sharjah families whose children attend school in Dubai.' },
          { label: 'Statistics Tutoring', href: '/statistics', note: 'Help with statistics papers at A-Level, IB and AP.' },
          { label: 'Silly Mistakes in Maths Exams', href: '/blogs/silly-mistakes-maths-exams', note: 'Why careless errors happen and how to cut them.' },
          { label: 'IGCSE Maths Revision', href: '/blogs/igcse-maths-revision-low-marks', note: 'What to change when revision is not raising the grade.' },
          { label: 'What Gradient Means', href: '/blogs/what-does-gradient-mean-maths-physics', note: 'Gradient in maths and physics, explained with examples.' },
        ]}
        curricula={[
          { label: 'IGCSE Tutoring', href: '/igcse', note: 'Every IGCSE subject for Years 9 to 11.' },
          { label: 'GCSE Tutoring', href: '/gcse', note: 'GCSE courses from AQA, Edexcel and OCR.' },
          { label: 'A-Level Tutoring', href: '/a-level', note: 'All A-Level subjects for Years 12 and 13.' },
          { label: 'IB Tutoring', href: '/ib-curriculum', note: 'MYP and Diploma students, with IA, EE and TOK support.' },
        ]}
      />
    </Layout>
  );
}
