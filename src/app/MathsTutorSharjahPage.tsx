import { useEffect, useRef, useState, type ReactNode, type UIEvent } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, MessageCircle, CheckCircle2, Info, School, CalendarDays, Target, Calculator } from 'lucide-react';
import { Layout, StatsBar, RelatedContent } from './shared';
import SharjahStartSteps from './SharjahStartSteps';
import SharjahYearGroups, { type Stage } from './SharjahYearGroups';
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
const DESCRIPTION = 'Online maths tutor for Sharjah students. IGCSE, GCSE, A-Level, IB and American maths on your child’s exam board. 15 minutes free with a paid lesson.';
const SHARE_IMAGE = '/UpdatedImages/online-maths-lesson-sharjah-share.webp';

const NAVY = '#0f4a9b';

/* ── Content ─────────────────────────────────────────────────────────── */

const CONTEXT = [
  { Icon: School, title: 'A different syllabus in almost every school', text: 'Brothers and sisters in the same family can be on Cambridge IGCSE and the American system at once. The tutor works from the specification, past papers and textbook your child’s school uses, so lessons never clash with class.' },
  { Icon: CalendarDays, title: 'Lessons that fit a four-day school week', text: 'Private schools in Sharjah teach Monday to Thursday. Your child can use Friday for a full timed paper at home, then go through the marked answers with the tutor in a Saturday or Sunday lesson. Weekday lessons are in the evening, after school.' },
  { Icon: Target, title: 'A specialist for the exact course', text: 'Extended IGCSE, Further Maths, IB Analysis and Approaches HL and AP Calculus BC each need someone who teaches that course often. Because lessons are online, the match is made from our tutors across the UAE.' },
];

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
      'The topics that decide the top grades, A and A* on Cambridge 0580 or 7 to 9 on Edexcel and GCSE: algebraic fractions, functions, vectors and trigonometry in non-right-angled triangles.',
      'Timed past papers from your child’s own board before the summer exams, which start on 26 April 2027 for Cambridge.',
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

const WA_TUTOR = 'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20we%20are%20in%20Sharjah%20and%20would%20like%20';
const WA_TUTOR_END = '%20for%20maths.%20Year%20group%20and%20exam%20board%3A%20';

/* Lesson days must match the availability on each profile page (src/content/tutors.ts) */
const TUTORS = [
  {
    name: 'Fahad Khan', role: 'Maths Tutor at Ustaad', request: 'Request Fahad',
    photo: '/images/tutors/fahad-khan-cover.jpg', alt: 'Fahad Khan, online maths tutor for IGCSE and A-Level students in Sharjah',
    profile: '/tutors/fahad-khan', wa: `${WA_TUTOR}Fahad%20Khan${WA_TUTOR_END}`,
    rows: [
      ['Experience', 'BS Mathematics and B.Ed, 10+ years of teaching'],
      ['Teaches', 'IGCSE, GCSE and A-Level Maths, Cambridge and Edexcel'],
      ['In lessons', 'Works backwards from the exam with past papers and mark schemes, and is patient with students who feel nervous about maths'],
      ['Lesson days', 'Monday to Thursday evenings, Saturday and Sunday evenings'],
    ],
  },
  {
    name: 'Tabraiz Khan', role: 'Maths and Statistics Tutor at Ustaad', request: 'Request Tabraiz',
    photo: '/images/tutors/tabraiz-khan-cover.jpg', alt: 'Tabraiz Khan, online maths tutor for IB, A-Level and IGCSE students in Sharjah',
    profile: '/tutors/tabraiz-khan', wa: `${WA_TUTOR}Tabraiz%20Khan${WA_TUTOR_END}`,
    rows: [
      ['Experience', 'Master’s in Statistics, Cambridge Certified Teacher, 9 years of teaching'],
      ['Teaches', 'IGCSE, GCSE, A-Level, IB (SL and HL) and American maths'],
      ['In lessons', 'The idea first, then the technique, then the exam question'],
      ['Lesson days', 'Monday, Tuesday and Thursday evenings, Saturday and Sunday'],
    ],
  },
];

const SWITCHES = [
  { title: 'From an American school', text: 'Algebra and Geometry are usually taught as separate year-long courses. IGCSE examines them together, so the tutor first checks which topics your child has not met yet.' },
  { title: 'From an Indian or Ministry school', text: 'Much of the content overlaps, so the work is on the paper itself: how questions are worded, how marks are given for working, and which papers need a scientific calculator.' },
  { title: 'From Edexcel to Cambridge', text: 'Edexcel 4MA1 allows a calculator on both papers. Cambridge 0580 has one paper without, so regular practice by hand starts straight away.' },
];

const PAPERS = [
  { board: 'Cambridge IGCSE 0580', rule: 'Core sits Papers 1 and 3, Extended sits Papers 2 and 4. Papers 1 and 2 are non-calculator.', calc: 'mixed' },
  { board: 'Edexcel IGCSE 4MA1', rule: 'Both papers allow a calculator.', calc: 'yes' },
  { board: 'GCSE (AQA, Edexcel, OCR)', rule: 'Three papers: a calculator is banned on one and allowed on two.', calc: 'mixed' },
  { board: 'IB Maths AA', rule: 'Paper 1 is without technology; Paper 2 and HL Paper 3 use a GDC.', calc: 'mixed' },
  { board: 'IB Maths AI', rule: 'A GDC is used on every paper.', calc: 'yes' },
  { board: 'A-Level Maths', rule: 'A calculator is allowed on every paper. Cambridge International 9709 does not accept graphic calculators.', calc: 'yes' },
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
  { title: 'Agree a weekly slot', text: 'Pick a weekday evening or a time on Saturday or Sunday, and move it around mocks and holidays when needed.' },
];

const FAQS = [
  { q: 'Can a maths tutor come to our home in Sharjah?', a: 'No. Ustaad teaches online only, with no home visits and no Sharjah centre. Your child joins a live one-to-one video lesson with a shared whiteboard, so the tutor can be chosen for your child’s exact course rather than for where they live.' },
  { q: 'Which days can my child have maths lessons?', a: 'Any day except Friday. Weekday lessons are in the evening, and Saturday and Sunday have the most open hours. Tell us which days suit your family and we will suggest a time.' },
  { q: 'The school put my child in Core. Can they still change to Extended?', a: 'The school decides, and the date matters. Core stops at grade C, so raise it early. Cambridge’s entry deadline for the June 2027 exams is 21 February, and the school may set an earlier one. Send us the latest mock paper and we will show you which Extended topics are missing.' },
  { q: 'What will maths lessons cost us?', a: 'It depends on the level and how many lessons you want each week. Send both on WhatsApp and we will reply with the fee. Nothing is booked until you agree to it.' },
  { q: 'Can we ask for a female maths tutor?', a: 'Yes. Mention it when you first contact us. Where a female tutor is available for your child’s course and preferred times, we suggest one and confirm with you before the first lesson.' },
];

/* ── Styles ──────────────────────────────────────────────────────────── */

/* The hero follows the same dark centred style as the other landing pages. Below it the layout
   stays specific to this page (left-aligned heads, tabs, marked script, lesson clock). */
const SHJ_CSS = `
@keyframes shj-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
.shj-grid { background-image: linear-gradient(rgba(122,163,224,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(122,163,224,.055) 1px, transparent 1px); background-size: 36px 36px; }
.shj-curve, .shj-tick { stroke-dasharray: 1; animation: shj-draw 1.8s .4s ease-out both; }
.shj-tick { animation-duration: .5s; animation-delay: 1.4s; }
@media (prefers-reduced-motion: reduce) { .shj-curve, .shj-tick { animation: none; } }
`;

/* ── Building blocks ─────────────────────────────────────────────────── */

/* Left-aligned head, intro sits beside the title on desktop */
function Head({ eyebrow, title, intro, dark = false }: { eyebrow: string; title: ReactNode; intro?: string; dark?: boolean }) {
  return (
    <div className="grid md:grid-cols-[1.15fr_1fr] gap-1.5 md:gap-10 items-end mb-4 sm:mb-7">
      <div>
        <p className={`text-[11px] font-extrabold uppercase tracking-[0.16em] mb-1.5 ${dark ? 'text-[#f0c96a]' : 'text-[#0f4a9b]'}`}>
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
        <span className="ms-2 text-[11px] font-semibold text-[#536178]">{label}</span>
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
/* 05: calculator rules as tiles */
function CalcTiles() {
  return (
    <SwipeRow count={PAPERS.length + 1} label="Swipe for every exam board" className="sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-3">
      {PAPERS.map((p) => {
        const all = p.calc === 'yes';
        return (
          <div key={p.board} className={`shrink-0 w-[70%] sm:w-auto snap-center flex flex-col overflow-hidden rounded-xl sm:rounded-2xl bg-white border shadow-[0_10px_24px_-18px_rgba(10,31,61,0.45)] ${all ? 'border-[#cfe5d8]' : 'border-[#ecd9b4]'}`}>
            <div className="flex-1 px-3.5 sm:px-4 pt-3 sm:pt-3.5 pb-2.5 sm:pb-3">
              <h3 className="flex text-[14px] sm:text-[16px] font-extrabold text-[#0a1f3d] leading-snug mb-1">{p.board}</h3>
              <p className="text-[12.5px] sm:text-[13px] text-[#4a5a72] leading-snug">{p.rule}</p>
            </div>
            <p className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 text-[11.5px] sm:text-[12px] font-bold leading-tight ${all ? 'bg-[#eef8f2] text-[#17663a]' : 'bg-[#fdf5e3] text-[#8a4b08]'}`}>
              <span className="relative inline-flex shrink-0 items-center justify-center" aria-hidden="true">
                <Calculator className="w-[18px] h-[18px]" />
                {!all && <span className="absolute w-[24px] h-[2px] rotate-45 bg-[#8a4b08] ring-2 ring-[#fdf5e3] rounded" />}
              </span>
              <span>{all ? 'Calculator on every paper' : 'Some papers without a calculator'}</span>
            </p>
          </div>
        );
      })}
      <div className="shrink-0 w-[80%] sm:w-auto snap-center sm:col-span-2 lg:col-span-1 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 bg-[#0a1f3d] flex items-center gap-3">
        <Info className="w-5 h-5 shrink-0 self-start mt-px text-[#f0c96a]" aria-hidden="true" />
        <p className="text-[12.5px] leading-snug text-blue-50">Cambridge changed the IGCSE 0580 paper structure for exams from 2025, so make sure revision uses the current format. Every week includes some written work without a calculator.</p>
      </div>
    </SwipeRow>
  );
}

/*
 * The 60 minutes of a lesson as a clock. It fills when the visitor scrolls to it, each part of the
 * plan lights up as the clock reaches it, and it plays again after the section has left the screen.
 * Without JavaScript, or with reduced motion on, the finished clock is shown.
 */
const SEG_COLORS = ['#7aa3e0', '#0f4a9b', '#0a1f3d', '#C7A24A'];
const CLOCK_MS = 4200;

function LessonClock() {
  const R = 78, C = 2 * Math.PI * R;
  const box = useRef<HTMLDivElement>(null);
  const [min, setMin] = useState(60);
  let acc = 0;
  const segs = LESSON.map((l, i) => {
    const mins = parseInt(l.time, 10);
    const seg = { ...l, mins, start: acc, color: SEG_COLORS[i] };
    acc += mins;
    return seg;
  });

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0, armed = false;
    const play = () => {
      armed = false;
      let t0 = 0;
      const tick = (t: number) => {
        t0 = t0 || t;
        const k = Math.min(1, (t - t0) / CLOCK_MS);
        setMin(k * 60);
        if (k < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { cancelAnimationFrame(frame); armed = true; setMin(0); }
      else if (armed && e.intersectionRatio >= 0.4) play();
    }, { threshold: [0, 0.4] });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  const running = min < 60;
  return (
    <div ref={box} className="grid md:grid-cols-[270px_1fr] lg:grid-cols-[300px_1fr] gap-3 md:gap-10 lg:gap-16 items-center">
      <div className="relative mx-auto w-[148px] sm:w-[220px] md:w-full" aria-hidden="true">
        <svg viewBox="0 0 200 200" className="w-full -rotate-90">
          <circle cx="100" cy="100" r={R} fill="none" stroke="#ece5d3" strokeWidth="28" />
          {segs.map((g) => {
            const len = (Math.max(0, Math.min(min - g.start, g.mins)) / 60) * C - 2;
            return len > 0 && <circle key={g.tag} cx="100" cy="100" r={R} fill="none" stroke={g.color} strokeWidth="28" strokeDasharray={`${len} ${C}`} strokeDashoffset={-(g.start / 60) * C} />;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[34px] sm:text-[48px] lg:text-[56px] font-black text-[#0a1f3d] leading-none tabular-nums" translate="no">{Math.round(min)}</span>
          <span className="mt-0.5 text-[12px] sm:text-[14px] font-bold text-[#4a5a72]">minutes</span>
        </div>
      </div>
      <div>
        <ol>
          {segs.map((g) => {
            const reached = min > g.start;
            const now = running && reached && min <= g.start + g.mins;
            return (
              <li key={g.tag} className={`relative ps-4 sm:ps-5 py-2 sm:py-3 border-b border-[#e6dcc3] transition-opacity duration-500 ${reached ? 'opacity-100' : 'opacity-30'}`}>
                <span className={`absolute start-0 top-2.5 sm:top-3.5 bottom-2.5 sm:bottom-3.5 rounded-full transition-all duration-300 ${now ? 'w-[7px]' : 'w-1'}`} style={{ background: g.color }} aria-hidden="true" />
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[15px] sm:text-[17px] font-extrabold text-[#0a1f3d] leading-snug">{g.tag}</h3>
                  <span className="shrink-0 text-[14px] sm:text-[17px] font-extrabold text-[#0f4a9b]">{g.time}</span>
                </div>
                <p className="mt-0.5 text-[13px] sm:text-[14.5px] text-[#2c3e5c] leading-snug sm:leading-relaxed">{g.text}</p>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-[13px] sm:text-[14.5px] text-[#2c3e5c] leading-snug"><span className="font-extrabold text-[#0f4a9b]">Bring: </span>a recent test, a homework sheet or a past paper from school.</p>
        <p className="mt-1.5 text-[13px] sm:text-[14.5px] font-bold text-[#0a1f3d] leading-snug">Every lesson ends with one clear goal for the week ahead.</p>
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
            {['Lessons online from home', '15 minutes free with a paid lesson', 'Matched to your exam board'].map((t) => (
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
          <Head dark eyebrow="Sharjah context"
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

      {/* ── MATHS TUTORS ── */}
      <section className="py-8 sm:py-12 bg-[#f4f7fc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head eyebrow="Maths tutors"
            title={<>Maths tutors for <span style={{ color: NAVY }}>Sharjah students</span></>}
            intro="Both teach online, so your child gets the tutor who fits the course, wherever you live in Sharjah." />
          <SwipeRow count={TUTORS.length} label="Swipe for both tutors" className="sm:grid sm:grid-cols-1 lg:grid-cols-2 sm:gap-5">
            {TUTORS.map((t) => (
              <article key={t.name} className="shrink-0 w-[86%] sm:w-auto snap-center flex flex-col sm:flex-row overflow-hidden rounded-2xl bg-white border border-[#dbe5f4] shadow-[0_14px_34px_-24px_rgba(10,31,61,0.5)]">
                <div className="relative h-36 sm:h-auto sm:w-[170px] shrink-0 bg-white sm:border-e border-[#e6edf7]">
                  <img src={t.photo} alt={t.alt} width={1200} height={800} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top" />
                </div>
                <div className="flex-1 flex flex-col p-4 sm:p-5">
                  <h3 className="flex text-[17px] sm:text-[19px] font-extrabold text-[#0a1f3d] leading-tight">{t.name}</h3>
                  <p className="mt-0.5 text-[12.5px] sm:text-[13px] font-bold text-[#0f4a9b]">{t.role}</p>
                  <dl className="mt-2.5 pt-2.5 border-t border-[#e6edf7] space-y-1.5 sm:space-y-2 flex-1">
                    {t.rows.map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-[11px] sm:text-[11.5px] font-bold text-[#8a6d1c]">{k}</dt>
                        <dd className="text-[12.5px] sm:text-[13px] text-[#2c3e5c] leading-snug">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-3.5 grid grid-cols-2 gap-2">
                    <a href={t.profile} className="inline-flex items-center justify-center text-center leading-tight h-11 sm:h-10 px-2 rounded-full border border-[#0f4a9b]/30 text-[12.5px] font-bold text-[#0f4a9b] hover:bg-[#0f4a9b]/5 transition-colors">View profile</a>
                    <a href={t.wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 text-center leading-tight h-11 sm:h-10 px-2 rounded-full text-[12.5px] font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] transition-colors"><MessageCircle className="w-4 h-4 shrink-0" /><span>{t.request}</span></a>
                  </div>
                </div>
              </article>
            ))}
          </SwipeRow>
        </div>
      </section>

      {/* ── YEAR GROUPS ── */}
      <section className="py-7 sm:py-9 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head eyebrow="Year groups"
            title={<>Online maths tuition in Sharjah <span style={{ color: NAVY }}>by year group</span></>}
            intro="Choose a stage to see the courses we cover and what lessons focus on." />
          <SharjahYearGroups stages={STAGES} />
        </div>
      </section>

      {/* ── NEW TO IGCSE ── */}
      <section className="py-8 sm:py-12 bg-[#f4f7fc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head eyebrow="New to IGCSE"
            title={<>Changing to IGCSE maths <span style={{ color: NAVY }}>from another curriculum</span></>}
            intro="Sharjah’s private schools teach many different curricula, so a change of school can mean a new maths syllabus partway through Year 9 or 10." />
          <SwipeRow count={SWITCHES.length} label="Swipe for more" className="sm:grid sm:grid-cols-3 sm:gap-4">
            {SWITCHES.map(({ title, text }) => (
              <div key={title} className="shrink-0 w-[80%] sm:w-auto snap-center rounded-2xl bg-white border border-[#dbe5f4] border-t-[3px] border-t-[#C7A24A] p-4 sm:p-6">
                <h3 className="text-[15.5px] sm:text-[17.5px] font-extrabold text-[#0a1f3d] leading-snug mb-2">{title}</h3>
                <p className="text-[13px] sm:text-[14px] text-[#4a5a72] leading-relaxed">{text}</p>
              </div>
            ))}
          </SwipeRow>
          <p className="mt-4 sm:mt-5 text-[12.5px] sm:text-[13px] text-[#4a5a72]">
            More on this: <a href="/blogs/american-to-british-curriculum-uae" className="font-bold text-[#0f4a9b] underline underline-offset-2">moving from the American to the British curriculum</a> and <a href="/blogs/igcse-maths-revision-low-marks" className="font-bold text-[#0f4a9b] underline underline-offset-2">what to do when IGCSE maths revision is not working</a>.
          </p>
        </div>
      </section>

      {/* ── CALCULATOR RULES ── */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head eyebrow="Which calculator"
            title={<>Which calculator your child needs, <span style={{ color: NAVY }}>by exam board</span></>}
            intro="Check the board before you buy one. IB Maths needs a graphic calculator, and some boards refuse them." />
          <CalcTiles />
        </div>
      </section>

      {/* ── LESSON PLAN ── */}
      <section className="py-7 sm:py-10 bg-[#fbf8f1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head eyebrow="Lesson plan"
            title={<>What a one-hour <span style={{ color: NAVY }}>online maths lesson looks like</span></>}
            intro="Lessons fit into the early evening after school, and each hour follows a set pattern." />
          <LessonClock />
        </div>
      </section>

      {/* ── HOW TO START ── */}
      <section className="py-8 sm:py-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] mb-1.5 text-[#0f4a9b]">
            How to start
          </p>
          <h2 className="text-[21px] sm:text-[28px] lg:text-[32px] font-extrabold leading-tight text-[#0a1f3d] mb-4 sm:mb-5 [text-wrap:balance]">Book a maths tutor in Sharjah <span style={{ color: NAVY }}>in three steps</span></h2>
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
            <SharjahStartSteps steps={STEPS}>
              <p className="py-3 text-[12.5px] text-[#4a5a72]">
                  Prefer to look first? <a href="/tutors" className="font-bold text-[#0f4a9b] underline underline-offset-2">Meet our tutors</a> or send a question through our <a href="/contact" className="font-bold text-[#0f4a9b] underline underline-offset-2">contact page</a>.
                </p>
            </SharjahStartSteps>
            <div className="bg-[#0a1f3d] px-4 sm:px-8 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-10">
              <div className="flex-1">
                <h2 className="text-[18px] sm:text-[22px] font-extrabold leading-tight mb-1.5 text-white">Start online maths lessons in Sharjah</h2>
                <p className="text-[12.5px] sm:text-[13.5px] leading-relaxed text-blue-100/80">Tell us the year group and exam board, and we will suggest a tutor who teaches that course.</p>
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
            <p className="text-gray-600 text-xs sm:text-[13.5px] leading-relaxed">Online lessons, lesson days, tiers and fees.</p>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-2">
            {FAQS.map((f, i) => <FaqCard key={f.q} i={i} q={f.q} a={f.a} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />)}
          </div>
        </div>
      </section>

      <RelatedContent
        title="More maths pages and guides"
        subtitle="Next steps for Sharjah families, from course pages to revision advice."
        subjectsTitle="Keep reading"
        subjectsNote="Maths guides, tutors and how to reach us"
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
          { label: 'American Curriculum', href: '/american-curriculum', note: 'Algebra I to AP Calculus and SAT Math.' },
        ]}
      />
    </Layout>
  );
}
