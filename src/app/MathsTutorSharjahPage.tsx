import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type UIEvent } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { ChevronDown, MessageCircle, CheckCircle2, Info, School, Repeat, Globe2 } from 'lucide-react';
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
const INK = '#0a1f3d';
const GOLD_C = '#C7A24A';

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
  { key: 'geometry', name: 'Geometry and circle theorems', slip: 'A correct angle with no reason given, which loses the reasoning mark.', fix: 'Learning the examiners’ wording for each theorem and writing it beside the answer.' },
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

/* ── Animation styles ────────────────────────────────────────────────── */

const MATH_CSS = `
@keyframes mta-draw { from { stroke-dashoffset: var(--len, 600); } to { stroke-dashoffset: 0; } }
@keyframes mta-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@keyframes mta-tilt { 0%,15% { transform: rotate(-9deg); } 45%,100% { transform: rotate(0deg); } }
@keyframes mta-grow { 0% { transform: scaleY(0); } 40%,100% { transform: scaleY(1); } }
@keyframes mta-spin { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
@keyframes mta-fade { 0%,30% { opacity: 0; } 50%,100% { opacity: 1; } }
@keyframes mta-blink { 0%,49% { opacity: 1; } 50%,100% { opacity: 0; } }
@keyframes mta-type { from { width: 0; } to { width: var(--w, 14ch); } }
.mta-draw { stroke-dasharray: var(--len, 600); animation: mta-draw 3.2s cubic-bezier(.45,.05,.3,1) infinite alternate; }
.mta-float { animation: mta-float 6s ease-in-out infinite; animation-delay: var(--d, 0s); }
.mta-tilt { transform-box: fill-box; transform-origin: 50% 100%; animation: mta-tilt 3.6s ease-in-out infinite alternate; }
.mta-grow { transform-box: fill-box; transform-origin: 50% 100%; animation: mta-grow 3s ease-out infinite alternate; animation-delay: var(--d, 0s); }
.mta-spin { transform-box: view-box; transform-origin: 70px 70px; animation: mta-spin 6s linear infinite; }
.mta-fade { animation: mta-fade 3.2s ease-in-out infinite alternate; animation-delay: var(--d, 0s); }
.mta-cursor { animation: mta-blink 1s steps(1) infinite; }
.mta-type { display: inline-block; overflow: hidden; white-space: nowrap; vertical-align: bottom; animation: mta-type 1.6s steps(16) both; }
.mta-grid { background-image: linear-gradient(rgba(15,74,155,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(15,74,155,.07) 1px, transparent 1px); background-size: 28px 28px; }
.mta-paper { background-image: linear-gradient(transparent 31px, rgba(15,74,155,.12) 32px); background-size: 100% 32px; }
@media (prefers-reduced-motion: reduce) {
  .mta-draw, .mta-float, .mta-tilt, .mta-grow, .mta-spin, .mta-fade, .mta-cursor, .mta-type { animation: none !important; }
  .mta-draw { stroke-dashoffset: 0 !important; }
}
`;
const d = (s: number) => ({ '--d': `${s}s` }) as CSSProperties;
const len = (n: number) => ({ '--len': n }) as CSSProperties;

/* ── Small building blocks ───────────────────────────────────────────── */

function SectionHead({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-7">
      <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8a6a1f] mb-2">
        <span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />{eyebrow}<span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />
      </span>
      <h2 className="text-[22px] sm:text-[28px] lg:text-[32px] font-extrabold text-[#0a1f3d] leading-tight mb-2">{title}</h2>
      {intro && <p className="text-[13px] sm:text-[14.5px] text-[#4a5a72] leading-relaxed">{intro}</p>}
    </div>
  );
}

/* Hero: graph paper with a curve being plotted, a point riding the curve with its tangent, floating symbols */
function HeroGraph() {
  const curve = 'M-20 470 C 180 470, 260 120, 520 160 S 860 520, 1120 260 S 1380 60, 1480 120';
  const symbols: [string, string, number][] = [
    ['π', 'left-[6%] top-[18%] text-4xl', 0], ['√x', 'left-[12%] bottom-[16%] text-3xl', 1.2], ['∑', 'right-[8%] top-[20%] text-4xl', 0.6],
    ['∫', 'right-[14%] bottom-[14%] text-5xl', 1.8], ['x²', 'left-[24%] top-[8%] text-2xl', 2.4], ['θ', 'right-[26%] top-[9%] text-2xl', 3],
  ];
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(rgba(147,197,253,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,.07) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice">
        <line x1="0" y1="470" x2="1440" y2="470" stroke="rgba(147,197,253,.22)" strokeWidth="1.5" />
        <line x1="120" y1="0" x2="120" y2="560" stroke="rgba(147,197,253,.22)" strokeWidth="1.5" />
        <path d={curve} fill="none" stroke="url(#mta-hero-g)" strokeWidth="3" strokeLinecap="round" className="mta-draw" style={len(1800)} />
        <g>
          <line x1="-70" y1="0" x2="70" y2="0" stroke="#f0c96a" strokeWidth="2" strokeDasharray="6 5" opacity=".8" />
          <circle r="7" fill="#f0c96a" />
          <circle r="14" fill="none" stroke="#f0c96a" strokeOpacity=".35" />
          <animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path={curve} />
        </g>
        <defs>
          <linearGradient id="mta-hero-g" x1="0" x2="1">
            <stop offset="0" stopColor="#60a5fa" stopOpacity=".15" />
            <stop offset=".5" stopColor="#93c5fd" stopOpacity=".55" />
            <stop offset="1" stopColor="#f0c96a" stopOpacity=".4" />
          </linearGradient>
        </defs>
      </svg>
      {symbols.map(([s, pos, delay]) => (
        <span key={s} className={`absolute ${pos} hidden sm:block font-serif italic text-blue-200/20 mta-float`} style={d(delay)}>{s}</span>
      ))}
    </div>
  );
}

/* Section 2: schools strip + three reason cards, each with its own small maths diagram */
const SCHOOL_GROUPS = [
  { tag: 'British', names: ['Sharjah English School', 'Wesgreen International School'] },
  { tag: 'IB', names: ['Victoria International School of Sharjah', 'German International School Sharjah'] },
];

function SharjahReasons() {
  return (
    <div className="grid lg:grid-cols-[5fr_7fr] gap-2.5 sm:gap-4 lg:gap-6 items-stretch">
      {/* left: heading panel */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl p-4 sm:p-8 text-white flex flex-col" style={{ background: 'linear-gradient(155deg,#0a1f3d 0%,#0f3a7a 70%,#164a96 100%)' }}>
        <span className="hidden sm:block absolute right-6 bottom-4 text-[130px] leading-none font-serif italic text-white/[0.06] select-none" aria-hidden="true">π</span>
        <span className="relative inline-flex items-center gap-2 text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#f0c96a] mb-1.5 sm:mb-3">
          <span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />Maths in Sharjah
        </span>
        <h2 className="relative text-[19px] sm:text-[30px] font-extrabold leading-tight mb-1.5 sm:mb-3">
          Why Sharjah families choose <span style={GOLD_TEXT}>a private maths tutor</span>
        </h2>
        <p className="relative text-[12px] sm:text-[14px] text-blue-100/80 leading-snug sm:leading-relaxed mb-2.5 sm:mb-5">
          Private schools in Sharjah are overseen by the Sharjah Private Education Authority and teach a wide range of curricula. The maths your child sits depends on the school, so a good math tutor in Sharjah works from that course.
        </p>
        <ul className="relative grid grid-cols-2 sm:grid-cols-1 gap-x-2 gap-y-1 sm:gap-y-2 sm:mb-6" aria-label="Examples of Sharjah schools and the curricula they teach">
          {SCHOOL_GROUPS.map((g) => g.names.map((n) => (
            <li key={n} className="flex items-center gap-1.5 sm:gap-2.5 text-[11px] sm:text-[13px] font-semibold text-white/90 leading-tight">
              <span className="w-[46px] sm:w-[62px] shrink-0 text-center rounded-full bg-white/10 border border-white/15 py-0.5 text-[8.5px] sm:text-[10px] font-extrabold uppercase tracking-wide text-[#f0c96a]">{g.tag}</span>{n}
            </li>
          )))}
        </ul>
      </div>
      {/* right: numbered reasons */}
      <ol className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 shadow-[0_1px_2px_rgba(10,31,61,0.04),0_18px_40px_-30px_rgba(10,31,61,0.5)] divide-y divide-slate-200/80 overflow-hidden">
        {CONTEXT.map(({ title, text }, i) => (
          <motion.li key={title} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.4, delay: i * 0.1 }}
            className="group flex gap-3 sm:gap-5 px-4 py-3 sm:p-7 hover:bg-[#f7f9fd] transition-colors">
            <span className="shrink-0 w-8 sm:w-14 text-[22px] sm:text-[38px] font-black leading-none tabular-nums text-transparent bg-clip-text" style={{ backgroundImage: GOLD }}>0{i + 1}</span>
            <div>
              <h3 className="text-[14px] sm:text-[18px] font-extrabold text-[#0a1f3d] leading-snug mb-0.5 sm:mb-1.5">{title}</h3>
              <p className="text-[12px] sm:text-[14px] text-[#4a5a72] leading-snug sm:leading-relaxed">{text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

/* Section 3: number line selector for the year group */
const LAST = STAGES.length - 1;
const DWELL_MS = 3200;

function NumberLine() {
  const [active, setActive] = useState(0);     // card on show
  const [heading, setHeading] = useState(0);   // point the line is travelling to
  const [pausedUntil, setPausedUntil] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.2 });
  const s = STAGES[active];
  const pct = (heading / LAST) * 100;
  const looping = heading < active;

  // after a pause on each point, send the line on to the next point
  useEffect(() => {
    if (!inView || heading !== active) return;
    const wait = Math.max(DWELL_MS, pausedUntil - Date.now());
    const t = window.setTimeout(() => setHeading(active === LAST ? 0 : active + 1), wait);
    return () => window.clearTimeout(t);
  }, [active, heading, inView, pausedUntil]);

  const pick = (i: number) => { setHeading(i); setActive(i); setPausedUntil(Date.now() + DWELL_MS); };

  return (
    <div ref={rootRef}>
      <div className="relative px-4 sm:px-10 pt-2 pb-1" role="tablist" aria-label="Choose a year group">
        <div className="relative h-[3px] bg-[#0f4a9b]/15 rounded-full mt-[18px]">
          <motion.div className="absolute left-0 top-0 h-full rounded-full" style={{ background: GOLD }}
            initial={false} animate={{ width: `${pct}%` }}
            transition={{ duration: looping ? 0.7 : 1.3, ease: looping ? 'easeInOut' : 'linear' }}
            onAnimationComplete={() => { if (heading !== active) setActive(heading); }}>
            {/* travelling head of the line */}
            <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 block w-3 h-3 rounded-full bg-[#f0c96a] shadow-[0_0_0_4px_rgba(240,201,106,0.3),0_0_14px_rgba(199,162,74,0.8)]" aria-hidden="true" />
          </motion.div>
          <svg className="absolute -right-3 -top-[7px] w-4 h-4 text-[#0f4a9b]/40" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2 L14 8 L2 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div className="absolute inset-x-4 sm:inset-x-10 top-2">
          {STAGES.map((st, i) => {
            const on = i === active;
            const passed = i < active;
            return (
              <button key={st.key} type="button" role="tab" aria-selected={on} aria-controls="mta-stage-panel" onClick={() => pick(i)}
                className="absolute top-0 flex flex-col items-center group" style={{ left: `${(i / (STAGES.length - 1)) * 100}%`, transform: 'translateX(-50%)' }}>
                <span className={`block rounded-full transition-all duration-300 ${on ? 'w-9 h-9 bg-[#0a1f3d] ring-4 ring-[#f0c96a]/50 shadow-lg' : passed ? 'w-5 h-5 mt-2 bg-[#C7A24A]' : 'w-5 h-5 mt-2 bg-white border-2 border-[#0f4a9b]/35 group-hover:border-[#0f4a9b]'}`}>
                  {on && <span className="flex w-full h-full items-center justify-center text-[#f0c96a] text-[11px] font-black">{i + 1}</span>}
                </span>
                <span className={`mt-2 whitespace-nowrap text-[11px] sm:text-[13px] font-extrabold ${on ? 'text-[#0a1f3d]' : 'text-[#6b7a90] group-hover:text-[#0f4a9b]'}`}>{st.mark}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="h-14 sm:h-14" />
      <AnimatePresence mode="wait">
        <motion.div key={s.key} id="mta-stage-panel" role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
          className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 shadow-[0_1px_2px_rgba(10,31,61,0.04),0_18px_40px_-28px_rgba(10,31,61,0.5)] overflow-hidden min-h-[430px] md:min-h-[222px]">
          <div className="grid md:grid-cols-[260px_1fr] md:min-h-[222px]">
            <div className="relative px-4 py-3.5 sm:p-5 text-white overflow-hidden" style={{ background: 'linear-gradient(150deg,#0a1f3d 0%,#0f3a7a 100%)' }}>
              <span className="absolute -right-2 -bottom-5 whitespace-nowrap text-[72px] leading-none font-black text-white/[0.06] select-none" aria-hidden="true">{s.mark}</span>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#f0c96a] mb-1">{s.label}</p>
              <h3 className="text-[16px] sm:text-[19px] font-extrabold leading-snug mb-1.5 sm:mb-3">{s.title}</h3>
              <p className="text-[11.5px] sm:text-[12px] text-blue-100/80 leading-snug sm:leading-relaxed">{s.boards}</p>
            </div>
            <div className="px-4 py-3.5 sm:p-5">
              <ul className="space-y-1.5 sm:space-y-2.5 mb-3 sm:mb-4">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[12.5px] sm:text-[13.5px] text-[#2c3e5c] leading-snug sm:leading-relaxed">
                    <span className="mt-[3px] flex w-4 h-4 shrink-0 items-center justify-center rounded-[4px] bg-[#0f4a9b]/[0.08] text-[#0f4a9b] text-[11px] font-black" aria-hidden="true">+</span>{p}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {s.links.map((l) => (
                  <a key={l.href} href={l.href} className="inline-flex items-center rounded-full bg-[#f4f7fc] border border-[#0f4a9b]/15 px-3.5 py-1.5 text-[12.5px] font-bold text-[#0f4a9b] hover:border-[#0f4a9b]/45 transition-colors">{l.text}</a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* Section 4: one small animated diagram per topic */
function TopicArt({ k }: { k: string }) {
  const stroke = { fill: 'none', stroke: '#0f4a9b', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (k === 'algebra') return (
    <svg viewBox="0 0 220 140" className="w-full h-full">
      <path d="M110 120 L96 132 H124 Z" fill="#C7A24A" />
      <line x1="110" y1="120" x2="110" y2="58" {...stroke} />
      <g className="mta-tilt" style={{ transformOrigin: '110px 58px' }}>
        <line x1="40" y1="58" x2="180" y2="58" stroke="#C7A24A" strokeWidth="3" strokeLinecap="round" />
        <line x1="50" y1="58" x2="50" y2="80" {...stroke} /><line x1="170" y1="58" x2="170" y2="80" {...stroke} />
        <rect x="22" y="80" width="56" height="26" rx="6" fill="#eef3fb" stroke="#0f4a9b" />
        <text x="50" y="98" textAnchor="middle" fill="#0a1f3d" fontSize="13" fontWeight="700" fontFamily="ui-monospace,monospace">2x+3</text>
        <rect x="142" y="80" width="56" height="26" rx="6" fill="#eef3fb" stroke="#0f4a9b" />
        <text x="170" y="98" textAnchor="middle" fill="#0a1f3d" fontSize="13" fontWeight="700" fontFamily="ui-monospace,monospace">11</text>
      </g>
      <text x="110" y="28" textAnchor="middle" fill="#9a7a1c" fontSize="13" fontWeight="700" fontFamily="ui-monospace,monospace" className="mta-fade">x = 4</text>
    </svg>
  );
  if (k === 'geometry') return (
    <svg viewBox="0 0 220 140" className="w-full h-full">
      <circle cx="110" cy="74" r="54" {...stroke} strokeOpacity=".5" />
      <circle cx="110" cy="74" r="3" fill="#0f4a9b" />
      <path d="M64 102 L110 74 L156 102" {...stroke} />
      <path d="M64 102 L110 20 L156 102" fill="none" stroke="#C7A24A" strokeOpacity=".25" strokeWidth="2" strokeLinejoin="round" />
      <path d="M64 102 L110 20 L156 102" fill="none" stroke="#C7A24A" strokeWidth="2" strokeLinejoin="round" className="mta-draw" style={len(260)} />
      <path d="M100 80 A 12 12 0 0 0 120 80" fill="none" stroke="#0f4a9b" strokeWidth="2" />
      <path d="M104 31 A 12 12 0 0 0 116 31" fill="none" stroke="#C7A24A" strokeWidth="2" />
      <text x="110" y="122" textAnchor="middle" fill="#0f4a9b" fontSize="11" fontWeight="700">2θ</text>
      <text x="138" y="44" fill="#9a7a1c" fontSize="11" fontWeight="700" className="mta-fade">θ</text>
    </svg>
  );
  if (k === 'trig') return (
    <svg viewBox="0 0 220 140" className="w-full h-full">
      <circle cx="70" cy="70" r="44" {...stroke} strokeOpacity=".5" />
      <line x1="20" y1="70" x2="210" y2="70" stroke="#0f4a9b" strokeOpacity=".3" />
      <g className="mta-spin"><line x1="70" y1="70" x2="114" y2="70" stroke="#C7A24A" strokeWidth="2.5" strokeLinecap="round" /><circle cx="114" cy="70" r="4.5" fill="#C7A24A" /></g>
      <path d="M120 70 C 130 26, 140 26, 150 70 S 170 114, 180 70 S 200 26, 210 70" {...stroke} strokeOpacity=".25" />
      <path d="M120 70 C 130 26, 140 26, 150 70 S 170 114, 180 70 S 200 26, 210 70" {...stroke} className="mta-draw" style={len(260)} />
      <text x="168" y="22" fill="#0f4a9b" fontSize="11" fontWeight="700" fontFamily="ui-monospace,monospace">sin θ</text>
    </svg>
  );
  if (k === 'calculus') {
    const p = 'M14 118 C 60 118, 70 24, 110 24 S 160 118, 206 118';
    return (
      <svg viewBox="0 0 220 140" className="w-full h-full">
        <path d={p} {...stroke} />
        <g>
          <line x1="-34" y1="0" x2="34" y2="0" stroke="#C7A24A" strokeWidth="2.5" strokeLinecap="round" />
          <circle r="4.5" fill="#C7A24A" />
          <animateMotion dur="5s" repeatCount="indefinite" rotate="auto" path={p} />
        </g>
        <line x1="110" y1="24" x2="110" y2="128" stroke="#0f4a9b" strokeOpacity=".35" strokeDasharray="4 4" />
        <text x="118" y="16" fill="#9a7a1c" fontSize="11" fontWeight="700" fontFamily="ui-monospace,monospace" className="mta-fade">dy/dx = 0</text>
      </svg>
    );
  }
  if (k === 'stats') return (
    <svg viewBox="0 0 220 140" className="w-full h-full">
      <line x1="20" y1="122" x2="206" y2="122" {...stroke} />
      {[[30, 30], [62, 58], [94, 86], [126, 64], [158, 38], [190, 18]].map(([x, h], i) => (
        <rect key={x} x={x - 2} y={122 - h - 4} width="28" height={h + 4} rx="3" fill={i === 2 ? '#C7A24A' : '#5b86c9'} className="mta-grow" style={d(i * 0.15)} />
      ))}
      <line x1="106" y1="14" x2="106" y2="122" stroke="#C7A24A" strokeWidth="1.5" strokeDasharray="4 4" />
      <text x="112" y="22" fill="#9a7a1c" fontSize="11" fontWeight="700" fontFamily="ui-monospace,monospace">median</text>
    </svg>
  );
  return (
    <svg viewBox="0 0 220 140" className="w-full h-full">
      <circle cx="24" cy="70" r="4" fill="#C7A24A" />
      {[[24, 70, 100, 36], [24, 70, 100, 104], [100, 36, 190, 18], [100, 36, 190, 54], [100, 104, 190, 86], [100, 104, 190, 122]].map(([x1, y1, x2, y2], i) => (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0f4a9b" strokeOpacity=".3" strokeWidth="2" strokeLinecap="round" />
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={i === 0 || i === 2 ? '#C7A24A' : '#0f4a9b'} strokeWidth="2" strokeLinecap="round" className="mta-draw" style={{ ...len(100), animationDelay: `${i < 2 ? 0 : 0.6}s` }} />
          <circle cx={x2} cy={y2} r="3" fill={i === 0 || i === 2 ? '#C7A24A' : '#0f4a9b'} />
        </g>
      ))}
      <text x="52" y="44" fill="#0f4a9b" fontSize="11" fontWeight="700" fontFamily="ui-monospace,monospace">0.3</text>
      <text x="140" y="20" fill="#9a7a1c" fontSize="11" fontWeight="700" fontFamily="ui-monospace,monospace">0.6</text>
      <text x="124" y="136" fill="#9a7a1c" fontSize="11" fontWeight="700" fontFamily="ui-monospace,monospace" className="mta-fade">0.3 × 0.6</text>
    </svg>
  );
}

function TopicLab() {
  const [active, setActive] = useState(0);
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    setActive(Math.min(TOPICS.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + 12))));
  };
  return (
    <div>
      <div onScroll={onScroll}
        className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TOPICS.map((t, i) => (
          <article key={t.key}
            className="group shrink-0 w-[84%] sm:w-auto snap-center rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-[0_1px_2px_rgba(10,31,61,0.04),0_14px_32px_-24px_rgba(10,31,61,0.45)] hover:-translate-y-1 transition-transform">
            <div className="relative h-[120px] sm:h-[88px] px-6 pt-2 pb-1 mta-grid bg-gradient-to-b from-[#f7f9fd] to-white border-b border-slate-200/80 transition-transform duration-500 group-hover:scale-[1.04]" aria-hidden="true">
              <TopicArt k={t.key} />
            </div>
            <div className="px-4 py-3">
              <h3 className="text-[15px] sm:text-[14.5px] font-extrabold text-[#0a1f3d] mb-1">{t.name}</h3>
              <p className="text-[12.5px] sm:text-[12px] text-[#4a5a72] leading-snug mb-1"><span className="font-extrabold text-[#b4432f]">Where marks go: </span>{t.slip}</p>
              <p className="text-[12.5px] sm:text-[12px] text-[#4a5a72] leading-snug"><span className="font-extrabold text-[#0f4a9b]">What we do: </span>{t.fix}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="sm:hidden mt-2.5 flex items-center justify-center gap-1.5" aria-hidden="true">
        {TOPICS.map((t, i) => (
          <span key={t.key} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-5 bg-[#C7A24A]' : 'w-1.5 bg-[#0f4a9b]/25'}`} />
        ))}
        <span className="ms-2 text-[11px] font-semibold text-[#6b7a90]">Swipe for all 6 topics</span>
      </div>
    </div>
  );
}

/* Section 5: calculator body with an LCD, next to the paper rules */
function CalculatorPapers() {
  const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'];
  return (
    <div className="grid lg:grid-cols-[300px_1fr] gap-5 lg:gap-8 items-start">
      <div className="mx-auto w-full max-w-[250px] sm:max-w-[300px] rounded-[28px] p-4 shadow-[0_24px_50px_-24px_rgba(10,31,61,0.65)]" style={{ background: 'linear-gradient(160deg,#1b2d4f 0%,#0a1f3d 100%)' }} aria-hidden="true">
        <div className="flex items-center justify-between px-1 mb-2">
          <span className="text-[10px] font-extrabold tracking-[0.2em] text-[#f0c96a]">USTAAD fx</span>
          <span className="flex gap-1">{[0, 1, 2, 3].map((i) => <span key={i} className="w-3 h-2 rounded-[2px] bg-[#3a4d70]" />)}</span>
        </div>
        <div className="rounded-xl px-3 py-2.5 mb-3 font-mono text-[#0a2a12] shadow-inner" style={{ background: 'linear-gradient(180deg,#c9dcb6,#b2c99c)' }}>
          <div className="text-[10px] opacity-60 flex justify-between"><span>MATH</span><span>DEG</span></div>
          <div className="text-[14px] font-bold leading-tight text-end"><span className="mta-type" style={{ '--w': '16ch' } as CSSProperties}>PAPER 1: NO CALC</span><span className="mta-cursor">▌</span></div>
          <div className="text-[11px] text-end opacity-70">show every step</div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {keys.map((k) => (
            <span key={k} className={`flex h-9 items-center justify-center rounded-lg text-[14px] font-bold ${k === '=' ? 'text-[#0a1f3d]' : ['÷', '×', '−', '+'].includes(k) ? 'bg-[#2c4a7d] text-[#f0c96a]' : 'bg-[#26395c] text-white'}`} style={k === '=' ? { background: GOLD } : undefined}>{k}</span>
          ))}
        </div>
      </div>
      <div>
        <ul className="divide-y divide-slate-200/80 rounded-2xl bg-white border border-slate-200/80 overflow-hidden" aria-label="Calculator rules by exam">
          {PAPERS.map((p) => (
            <li key={p.board} className="flex items-start sm:items-center gap-3 px-4 py-2.5">
              <span className={`mt-0.5 sm:mt-0 shrink-0 inline-flex items-center justify-center w-[74px] rounded-full px-2 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wide ${p.calc === 'yes' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'}`}>{p.calc === 'yes' ? 'Calc' : 'Mixed'}</span>
              <div className="sm:flex sm:items-baseline sm:gap-3 min-w-0">
                <p className="text-[13.5px] font-extrabold text-[#0a1f3d] sm:w-[190px] shrink-0">{p.board}</p>
                <p className="text-[12.5px] sm:text-[13px] text-[#4a5a72] leading-snug">{p.rule}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex items-start gap-2 text-[12px] text-[#4a5a72] leading-relaxed">
          <Info className="w-4 h-4 mt-[1px] text-[#0f4a9b] shrink-0" />
          Cambridge updated its IGCSE maths papers for exams from 2025, so check which syllabus year your child’s school is using. Lessons include written methods without a calculator every week, so a non-calculator paper feels normal.
        </p>
      </div>
    </div>
  );
}

/* Section 6: a lesson written out like a worked solution in an exercise book */
function WorkedLesson() {
  return (
    <div className="relative rounded-2xl bg-[#fffdf7] border border-[#e9dfc4] shadow-[0_20px_44px_-30px_rgba(10,31,61,0.55)] overflow-hidden">
      <div className="absolute left-[46px] sm:left-[64px] top-0 bottom-0 w-[2px] bg-[#e8a0a0]/70" aria-hidden="true" />
      <div className="mta-paper relative ps-[60px] sm:ps-[84px] pe-4 sm:pe-8 py-5">
        <p className="text-[13px] sm:text-[14px] text-[#2c3e5c] leading-8"><span className="font-mono font-bold text-[#0f4a9b]">Given:</span> your child’s latest test, a homework sheet or a past paper from their board.</p>
        <ol className="mt-1">
          {LESSON.map((l, i) => (
            <motion.li key={l.tag} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.35, delay: i * 0.12 }}
              className="relative leading-8">
              <span className="absolute -left-[50px] sm:-left-[70px] top-0 font-mono text-[12px] font-bold text-[#b4432f]">({i + 1})</span>
              <p className="text-[13px] sm:text-[14px] text-[#2c3e5c]">
                <span className="font-extrabold text-[#0a1f3d]">{l.tag}</span>
                <span className="mx-1.5 inline-flex items-center rounded-full bg-[#0f4a9b]/[0.07] px-2 text-[11px] font-bold text-[#0f4a9b] leading-5 align-middle">{l.time}</span>
                {l.text}
              </p>
            </motion.li>
          ))}
        </ol>
        <p className="mt-1 text-[13px] sm:text-[14px] leading-8 text-[#0a1f3d] font-bold">
          <span className="font-mono text-[#b4432f] me-1">∴</span>Each lesson finishes with one target for the coming week.
          <span className="ms-2 inline-block align-middle rounded-md border-2 border-[#0f4a9b] px-1.5 leading-5 text-[11px] font-black text-[#0f4a9b]">60 min</span>
        </p>
        <p className="text-[12.5px] text-[#4a5a72] leading-8">In the first lesson, the opening 15 minutes are a free orientation.</p>
      </div>
    </div>
  );
}

/* Section 7: three steps drawn as a rising staircase */
function StaircaseSteps() {
  return (
    <div>
      <ol className="grid md:grid-cols-3 gap-3 md:gap-4 md:items-end">
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative">
            <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-[0_1px_2px_rgba(10,31,61,0.04),0_12px_30px_-24px_rgba(10,31,61,0.4)]">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="font-serif italic text-[18px] font-bold text-[#0f4a9b]">a<sub className="text-[11px] not-italic font-sans font-black text-[#A8892A]">{i + 1}</sub></span>
                <h3 className="text-[14.5px] font-extrabold text-[#0a1f3d] leading-snug">{s.title}</h3>
              </div>
              <p className="text-[12.5px] sm:text-[13px] text-[#4a5a72] leading-relaxed">{s.text}</p>
            </div>
            <div className="hidden md:block mt-2 rounded-t-lg" style={{ height: 18 + i * 26, background: i === 2 ? GOLD : `rgba(15,74,155,${0.15 + i * 0.12})` }} aria-hidden="true" />
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default function MathsTutorSharjahPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
      <style>{MATH_CSS}</style>

      {/* ── 01 HERO ── */}
      <section className="relative -mt-10 overflow-hidden bg-[#060f22] flex flex-col items-center justify-center pt-14 pb-12 sm:pt-16 sm:pb-14">
        <HeroGraph />
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl w-full">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold text-blue-100/90 bg-white/[0.08] border border-white/15 mb-3 shadow-sm">
            SHARJAH | YEAR 7 TO 13 | ONLINE 1-TO-1
          </div>
          <h1 className="font-extrabold tracking-tight text-white leading-[1.14] mb-3 text-[clamp(1.75rem,4.2vw,3rem)] max-w-3xl">
            Maths Tutor in Sharjah{' '}
            <span style={GOLD_TEXT}>for Every Curriculum, Year 7 to 13</span>
          </h1>
          <p className="text-blue-100/85 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl mb-5 px-4 font-medium">
            Online one-to-one maths tuition for Sharjah students with a mathematics tutor who teaches your child’s own exam board, from Year 7 number work to IGCSE, A-Level Further Maths and IB Math HL.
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
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs text-blue-200/75">
            {['1-to-1 online', 'Free 15-min orientation', 'Every exam board'].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#f0c96a]" /> {t}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      <StatsBar />

      {/* ── 02 MATHS IN AL AIN ── */}
      <section className="py-4 sm:py-8 bg-white">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
          <SharjahReasons />
        </div>
      </section>

      {/* ── 03 NUMBER LINE ── */}
      <section className="py-8 sm:py-10 bg-[#f4f7fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="By year group"
            title={<>Maths at every stage, <span style={{ color: NAVY }}>Year 7 to Year 13</span></>}
            intro="The line moves through each school stage. Tap any stage to pause it and read what lessons cover."
          />
          <NumberLine />
        </div>
      </section>

      {/* ── 04 TOPIC LAB ── */}
      <section className="py-6 sm:py-6 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Where marks slip"
            title={<>Six topics that <span style={{ color: NAVY }}>cost students marks</span></>}
            intro="These slips appear on every exam board. Each card shows the mistake and how lessons put it right."
          />
          <TopicLab />
          <p className="mt-3 text-center text-[12px] sm:text-[12.5px] text-[#4a5a72]">
            Read next: <a href="/blogs/silly-mistakes-maths-exams" className="font-bold text-[#0f4a9b] underline underline-offset-2">how to cut careless errors in maths exams</a>.
          </p>
        </div>
      </section>

      {/* ── 05 CALCULATOR PAPERS ── */}
      <section className="py-8 sm:py-10 bg-[#f6f8fc] border-y border-[#0f4a9b]/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Exam papers"
            title={<>Calculator and <span style={{ color: NAVY }}>non-calculator papers</span></>}
            intro="Each exam board has its own calculator rules. A student who reaches for a calculator every time can struggle on a paper that bans it."
          />
          <CalculatorPapers />
        </div>
      </section>

      {/* ── 06 INSIDE A LESSON ── */}
      <section className="py-8 sm:py-10 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Inside a lesson"
            title={<>What happens in <span style={{ color: NAVY }}>one online maths lesson</span></>}
            intro="Every hour follows the same plan, set out here like a worked answer in an exercise book."
          />
          <WorkedLesson />
        </div>
      </section>

      {/* ── 07 GETTING STARTED ── */}
      <section className="py-8 sm:py-10 bg-[#f4f7fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Getting started" title={<>Getting started <span style={{ color: NAVY }}>in three steps</span></>} intro="From your first message to a regular weekly maths lesson." />
          <StaircaseSteps />
        </div>
      </section>

      {/* ── 08 FAQ ── */}
      <section id="faqs" className="py-8 sm:py-10 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-4 flex flex-col items-start text-start lg:sticky lg:top-20">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0f4a9b]/5 border border-[#0f4a9b]/12 text-[#0f4a9b] text-xs font-bold mb-2.5">
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#0f4a9b]/10 text-[10px]">?</span>
                COMMON QUESTIONS
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-[27px] font-extrabold text-[#0a1f3d] leading-tight mb-2">
                Questions Parents Ask <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0f4a9b] to-[#1e5ba8]">About Maths Tutoring</span>
              </h2>
              <p className="text-gray-600 text-xs sm:text-[13.5px] leading-relaxed">
                Online lessons, courses, tiers, fees, tutor choice and help between lessons.
              </p>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-2">
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i;
                const tone = { background: isOpen ? '#0f4a9b' : 'rgba(15,74,155,0.08)', color: isOpen ? '#fff' : '#0f4a9b' };
                return (
                  <div key={faq.q} className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => setOpenFaq(isOpen ? null : i)} aria-label={`Toggle FAQ: ${faq.q}`}
                        className="flex-shrink-0 flex items-center justify-center font-extrabold text-base rounded-full"
                        style={{ width: 40, height: 40, minWidth: 40, minHeight: 40, ...tone, transition: 'background 300ms ease, color 300ms ease', cursor: 'pointer', border: 'none', boxShadow: 'inset 0 0 0 2px #fff' }}>
                        ?
                      </button>
                      <button type="button" onClick={() => setOpenFaq(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`maths-sharjah-faq-${i}`}
                        className="flex-1 flex items-center gap-3 text-start rounded-full border bg-white shadow-xs transition-colors hover:border-[#0f4a9b]/50"
                        style={{ minHeight: '44px', padding: '7px 16px', cursor: 'pointer', borderColor: isOpen ? '#0f4a9b' : 'rgba(15,74,155,0.12)' }}>
                        <h3 className="flex-1 font-semibold text-[#0a1f3d] text-[13.5px] sm:text-[14px] leading-snug">{faq.q}</h3>
                        <span className="flex-shrink-0 flex items-center justify-center"
                          style={{ width: 32, height: 32, minWidth: 32, minHeight: 32, borderRadius: '50%', ...tone, transition: 'background 300ms ease, color 300ms ease, transform 300ms cubic-bezier(0.22,1,0.36,1)', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>
                    </div>
                    {/* Always in the HTML (indexable); shown when open */}
                    <div id={`maths-sharjah-faq-${i}`} hidden={!isOpen} className="ms-[52px]">
                      <div className="flex items-start gap-3 rounded-2xl border p-4 lg:px-4 lg:py-3 bg-[#f8fafc]" style={{ borderColor: 'rgba(15,74,155,0.15)', boxShadow: '0 4px 16px rgba(15,74,155,0.06)' }}>
                        <p className="flex-1 text-gray-600 text-[13px] sm:text-[13.5px] leading-relaxed">{faq.a}</p>
                        <span className="flex-shrink-0 flex items-center justify-center rounded-full" style={{ width: 32, height: 32, minWidth: 32, minHeight: 32, background: '#0f4a9b', color: '#fff' }}>
                          <MessageCircle className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 09 CTA ── */}
      <section className="py-8 sm:py-10 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl p-6 sm:p-8 text-center text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${INK} 0%, #0f3a7a 60%, #1e5ba8 100%)` }}>
            <span className="absolute -left-2 -top-6 text-[110px] font-serif italic text-white/[0.05] select-none" aria-hidden="true">∫</span>
            <span className="absolute right-3 -bottom-8 text-[110px] font-serif italic text-white/[0.05] select-none" aria-hidden="true">π</span>
            <h2 className="relative text-xl sm:text-2xl lg:text-[26px] font-extrabold mb-2">Start maths tutoring in Sharjah</h2>
            <p className="relative text-blue-100/85 text-xs sm:text-sm leading-relaxed max-w-lg mx-auto mb-5">
              Tell us your child’s year group and exam board. We match a maths tutor for that course, and the first lesson opens with a free 15-minute orientation.
            </p>
            <div className="relative flex flex-col sm:flex-row justify-center items-center gap-2.5">
              <a href={BOOKING} className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[190px] h-10 px-6 rounded-full font-bold text-xs sm:text-sm text-white shadow-md hover:brightness-110 transition" style={{ background: GOLD }}>Book First Session</a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[190px] h-10 px-6 rounded-full font-bold text-xs sm:text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-md transition">
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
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
