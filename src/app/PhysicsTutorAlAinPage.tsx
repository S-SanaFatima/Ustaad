import { useState, type ReactNode, type UIEvent } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, MessageCircle, CheckCircle2, Zap, Waves, Magnet, Atom, Thermometer, MoveRight, PenLine, MonitorPlay, FileCheck2, NotebookPen } from 'lucide-react';
import { Layout, StatsBar, RelatedContent } from './shared';
import SEOHead from './shared/SEOHead';
import { breadcrumbSchema, faqSchema } from './shared/schemas';

/*
 * Physics Tutor Al Ain — landing page.
 * Primary keyword: "physics tutor in Al Ain".
 * Secondary: physics tuition Al Ain, private physics tutor Al Ain, online physics tutor Al Ain,
 * IGCSE / GCSE / A-Level / IB physics tutor, Grade 12 and AP Physics, maths and physics tutor.
 * Long-tail answered honestly: home physics tutor Al Ain (online only), choosing a good tutor, fees.
 *
 * How this page differs from the other physics pages:
 * - /physics-tutor-dubai is built around the IB (MYP criteria, DP themes, the IA).
 * - /physics-tutor-abu-dhabi is built around Cambridge papers, practical papers and equation rearranging.
 * - This page is built around course choice across four curricula in Al Ain, the slip each topic
 *   invites, and physics taught alongside maths (units, gradients, vectors), for Al Ain search intent.
 * - The Al Ain curriculum pages cover every subject for one curriculum; this page covers one subject.
 *
 * Schema: Service with areaServed Al Ain and a provider reference to the Ustaad organisation.
 * No LocalBusiness with an Al Ain address: Ustaad teaches online and has no office in Al Ain.
 */

const URL_PATH = '/physics-tutor-al-ain';
const BOOKING = '/contact#form';
const WA_URL = 'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%27m%20in%20Al%20Ain%20and%20looking%20for%20a%20physics%20tutor.%20My%20child%27s%20grade%20or%20year%20and%20course%20are%3A%20';
const HERO_IMG = '/UpdatedImages/physics-tutor-al-ain-online-lesson.webp';

const TITLE = 'Physics Tutor in Al Ain | Online 1-to-1 Physics Tuition';
const DESCRIPTION = 'Physics tutor in Al Ain for IGCSE, A-Level, IB and AP: private online lessons that fix the maths, units and wording behind lost marks. Free 15-min orientation.';

const NAVY = '#0f4a9b';
const INK = '#0a1f3d';
const GOLD = 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)';
const GOLD_TEXT = { background: 'linear-gradient(92deg,#f0c96a 0%,#fde68a 50%,#C7A24A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' } as const;
const linkCls = 'text-[#0f4a9b] font-semibold underline decoration-[#0f4a9b]/30 underline-offset-2 hover:decoration-[#0f4a9b]';

/* ── Content ─────────────────────────────────────────────────────────── */

const REASONS = [
  {
    sym: 'F₁', tag: 'Maths', label: 'Physics that turns into maths',
    text: 'Plenty of students follow the physics in class, then lose the marks when an answer needs a rearranged equation, a unit converted from milliamps or kilojoules, or a value read off a graph.',
    fix: 'Fix: the algebra, units and graph steps are practised inside physics questions.',
  },
  {
    sym: 'F₂', tag: 'Wording', label: 'Explanations that need precise words',
    text: 'Describe and explain questions reward exact wording: naming the force, giving its direction, linking each cause to its effect. Knowing the idea is not the same as writing it the way the mark scheme does.',
    fix: 'Fix: answers are rewritten against the mark scheme until the wording earns every point.',
  },
  {
    sym: 'F₃', tag: 'Specialist', label: 'A specialist for one exact course',
    text: 'AP Physics C, A-Level Physics and IB Physics HL each need a tutor who teaches that course every week. Online lessons give Al Ain students the same choice of specialist as families anywhere else in the UAE.',
    fix: 'Fix: your child is matched to a tutor who teaches that exact course and exam board.',
  },
];

type Course = { key: string; band: string; title: string; who: string; boards: string; focus: string[]; link: { href: string; text: string } };
const COURSES: Course[] = [
  {
    key: 'igcse', band: 'Year 10–11', title: 'IGCSE and GCSE Physics',
    who: 'British-curriculum students in Years 10 and 11, including Combined Science.',
    boards: 'Cambridge IGCSE 0625, Edexcel International GCSE 4PH1, and UK GCSE with AQA, Edexcel or OCR.',
    focus: ['Core or Extended, Foundation or Higher: which tier, and what it changes', 'Required practicals and the questions written about them', 'Six-mark explanations, built one linked point at a time'],
    link: { href: '/igcse-tutor-al-ain', text: 'IGCSE support in Al Ain' },
  },
  {
    key: 'alevel', band: 'Year 12–13', title: 'A-Level Physics',
    who: 'Sixth-form students, often taking physics with maths for engineering or science degrees.',
    boards: 'Cambridge 9702, Edexcel International A Level, AQA and OCR.',
    focus: ['Fields, circular motion and oscillations, where the maths steps up', 'Logarithms and exponentials in decay and capacitor questions', 'Planning and data-analysis questions on the practical skills papers'],
    link: { href: '/a-level-tutor-al-ain', text: 'A-Level tutoring in Al Ain' },
  },
  {
    key: 'ib', band: 'MYP and DP', title: 'IB Physics',
    who: 'MYP Sciences students and Diploma students at SL or HL.',
    boards: 'IB MYP Sciences and the current DP Physics course, Themes A to E.',
    focus: ['Data-based questions and uncertainty, which many students rush', 'Internal Assessment guidance: the tutor advises, the student writes', 'HL extension topics that need extra practice time'],
    link: { href: '/ib-tutor-al-ain', text: 'IB tutoring for Al Ain students' },
  },
  {
    key: 'us', band: 'Grade 9–12', title: 'American Physics and AP',
    who: 'Students at American-curriculum schools, from Grade 9 physical science to Grade 12 physics.',
    boards: 'High school physics, AP Physics 1, AP Physics 2 and AP Physics C.',
    focus: ['Grade 11 and 12 unit tests and the semester exams that follow', 'Free-response questions that ask students to justify a claim', 'Calculus-based mechanics and electricity for AP Physics C'],
    link: { href: '/ap', text: 'AP course support' },
  },
];

const TOPICS = [
  { Icon: MoveRight, title: 'Forces and motion', color: '#2563eb',
    answer: 'A car slows from 20 m/s to 5 m/s in 5 s, so its acceleration is +3 m/s².',
    slip: 'Dropping the sign on a velocity or force, so an object slowing down appears to speed up.',
    fix: 'Write a = (v − u) ÷ t with the numbers in that order: (5 − 20) ÷ 5 = −3 m/s². The minus sign is the answer.' },
  { Icon: Zap, title: 'Electricity and circuits', color: '#d97706',
    answer: 'In a parallel circuit, every branch carries the same current.',
    slip: 'Mixing up the rules: current is shared in parallel branches, while voltage is shared in series.',
    fix: 'Parallel branches share the current and each gets the full voltage. Series components share the voltage and carry the same current.' },
  { Icon: Waves, title: 'Waves and light', color: '#0d9488',
    answer: 'Light slows down when it enters glass, so the ray bends away from the normal.',
    slip: 'Confusing wavelength with frequency, or bending a refracted ray the wrong way at the boundary.',
    fix: 'Into a slower medium, the ray bends towards the normal; into a faster one, away. Frequency stays the same, wavelength changes.' },
  { Icon: Thermometer, title: 'Energy and thermal physics', color: '#dc2626',
    answer: 'Water heated from 20 °C to 80 °C: E = mcθ, so I used θ = 80.',
    slip: 'Using the final temperature instead of the change, or giving efficiency as a percentage above 100.',
    fix: 'Use the change, Δθ = 80 − 20 = 60 °C. And check any efficiency answer: it can never be more than 100%.' },
  { Icon: Magnet, title: 'Magnetism and induction', color: '#7c3aed',
    answer: 'To find the force on a current-carrying wire, I used Fleming’s right-hand rule.',
    slip: 'Reaching for the wrong hand rule, then explaining the direction of a force that points the other way.',
    fix: 'Force on a wire (motor effect): left-hand rule. Induced current (generator effect): right-hand rule.' },
  { Icon: Atom, title: 'Atomic and nuclear physics', color: '#0f4a9b',
    answer: 'Uranium-238 emits an alpha particle, so its mass number drops by 2.',
    slip: 'Unbalanced decay equations, and half-life read from the wrong point on the graph.',
    fix: 'Alpha decay lowers the mass number by 4 and the atomic number by 2. Check both totals balance on each side.' },
];

const MATHS_LINKS = [
  { mark: 'kΩ → Ω', title: 'Prefixes and standard form', text: 'A current in milliamps or a resistance in kilohms has to become amps and ohms before it goes into an equation. Getting the power of ten wrong changes the answer a thousandfold.' },
  { mark: 'Δv ÷ Δt', title: 'A gradient that means something', text: 'On a velocity-time graph the gradient is the acceleration, with a unit. Students who see it as just "rise over run" lose the interpretation mark.' },
  { mark: 'F cos θ', title: 'Resolving a vector', text: 'Forces on a slope or a projectile’s launch speed have to be split into components first. That is trigonometry, and it is where many mechanics answers go wrong.' },
];

const LESSON = [
  { Icon: PenLine, title: 'Diagrams on a shared whiteboard', text: 'Free-body diagrams, circuits and ray diagrams are drawn together, then your child draws the next one.' },
  { Icon: MonitorPlay, title: 'Real data for practical questions', text: 'Results tables and graphs from real experiments are worked through, so lab-style questions feel familiar.' },
  { Icon: FileCheck2, title: 'Past papers from the exact course', text: 'Questions come from your child’s own board or course and are marked against its mark scheme in the lesson.' },
  { Icon: NotebookPen, title: 'A short note after each lesson', text: 'Parents see what was covered, what improved and what to practise before the next lesson.' },
];

const STEPS = [
  { title: 'Tell us the course', text: 'Send the grade or year group, the physics course or exam board and, if you have one, a recent test or report.' },
  { title: 'We match a physics tutor', text: 'We choose a tutor who teaches that exact course each week, and who also teaches maths if you want one tutor for both.' },
  { title: 'First lesson and orientation', text: 'The first lesson includes a free 15-minute orientation. The tutor checks where the marks are going before setting a plan.' },
  { title: 'A weekly plan to the next exam', text: 'Lessons follow a plan towards the next test, mock or final exam, and you receive a short update after each one.' },
];

const FAQS = [
  { q: 'Is there a home physics tutor in Al Ain?', a: 'Ustaad teaches online only, so tutors do not travel to homes in Al Ain. Lessons are live and one to one on a shared whiteboard, which lets us match your child with a physics specialist for their exact course rather than whoever lives nearby.' },
  { q: 'Which physics courses do you teach for Al Ain students?', a: 'Cambridge and Edexcel IGCSE Physics, UK GCSE Physics including Combined Science, A-Level Physics (Cambridge, Edexcel International A Level, AQA and OCR), IB MYP Sciences and DP Physics at SL and HL, and American high school physics through to AP Physics 1, 2 and C.' },
  { q: 'Can my child get help with Grade 12 or AP Physics?', a: 'Yes. Students at American-curriculum schools get help with Grade 11 and 12 physics units and semester exams, and with AP Physics 1, 2 or C, including the free-response questions and, for Physics C, the calculus.' },
  { q: 'My child understands physics in class but scores low in tests. Why?', a: 'Usually the marks go on the steps around the physics: rearranging an equation, converting units, reading a graph, or writing an explanation with the precise words the mark scheme looks for. The first lesson finds which of these it is.' },
  { q: 'Can practical and lab questions be taught online?', a: 'Yes, for the written parts that carry the marks. Your child works with real results tables, plots graphs, finds gradients and evaluates methods, which is what practical and data-analysis questions test on paper.' },
  { q: 'Do you have tutors who teach both maths and physics?', a: 'Many of our physics tutors also teach maths. Where your child’s levels match, one tutor can cover both, which helps when physics marks are being lost on algebra, trigonometry or graphs.' },
  { q: 'How do I choose a good physics tutor in Al Ain?', a: 'Look for a tutor who teaches your child’s exact course every week, uses past papers from that board, marks against the real mark scheme and tells you clearly what has improved. Ask how they will find the gaps before agreeing a plan.' },
  { q: 'How much do physics lessons cost?', a: 'Each lesson is one hour. The fee depends on the course, the level and how many lessons a week your child takes. Message us with those details and we share the price before the first lesson is booked.' },
  { q: 'Can we ask for a female physics tutor?', a: 'Yes. Mention it in your first message and we look for a female physics specialist for that course; if none is free at your preferred times, we tell you before booking.' },
];

/* ── Small components ────────────────────────────────────────────────── */

function SectionHead({ eyebrow, title, intro, dark }: { eyebrow: string; title: ReactNode; intro?: ReactNode; dark?: boolean }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
      <span className={`inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] mb-2 ${dark ? 'text-[#f0c96a]' : 'text-[#8a6a1f]'}`}>
        <span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />{eyebrow}<span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />
      </span>
      <h2 className={`text-[22px] sm:text-[28px] lg:text-[32px] font-extrabold leading-tight mb-2 ${dark ? 'text-white' : 'text-[#0a1f3d]'}`}>{title}</h2>
      {intro && <p className={`text-[13px] sm:text-[14.5px] leading-relaxed ${dark ? 'text-blue-100/80' : 'text-[#4a5a72]'}`}>{intro}</p>}
    </div>
  );
}

/* Hero backdrop: a quiet grid, one slow wave, and thin line drawings (circuit, pendulum, vectors)
   at low opacity. One colour only. */
function HeroScope() {
  const stroke = 'rgba(191,219,254,0.16)';
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="pal-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(191,219,254,0.05)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1200" height="560" fill="url(#pal-grid)" />
        <g className="pal-wave-move">
          <path d="M0 470 Q 75 440 150 470 T 300 470 T 450 470 T 600 470 T 750 470 T 900 470 T 1050 470 T 1200 470 T 1350 470 T 1500 470"
            fill="none" stroke="rgba(191,219,254,0.22)" strokeWidth="1.5" />
        </g>
        <g className="hidden sm:inline" fill="none" stroke={stroke} strokeWidth="1.4">
          {/* circuit, left */}
          <path d="M70 200 H150 M150 188 V212 M158 194 V206 M158 200 H220 l6 -8 l10 16 l10 -16 l10 16 l6 -8 H300 V290 H70 V200" />
          {/* pendulum, right */}
          <path d="M1000 120 H1120 M1060 120 L1100 250" />
          <circle cx="1104" cy="262" r="12" />
          <path d="M1060 120 L1060 260" strokeDasharray="4 6" />
          <path d="M1060 200 A 80 80 0 0 0 1086 196" />
          {/* force vectors, lower right */}
          <path d="M960 380 H1060 M1052 374 L1060 380 L1052 386 M960 380 V320 M954 328 L960 320 L966 328" />
        </g>
      </svg>
      <span className="hidden sm:block absolute left-[8%] top-[14%] font-serif italic text-2xl text-white/[0.07]">F = ma</span>
      <span className="hidden sm:block absolute right-[9%] bottom-[12%] font-serif italic text-2xl text-white/[0.07]">v = fλ</span>
    </div>
  );
}

const PAGE_CSS = `
@keyframes pal-wave-scroll { from { transform: translateX(0); } to { transform: translateX(-300px); } }
.pal-wave-move { animation: pal-wave-scroll 9s linear infinite; }
@media (prefers-reduced-motion: reduce) { .pal-wave-move { animation: none; } }
`;

/* Small monoline glyphs, navy, for the reason cards */
const REASON_GLYPHS = [
  // a rearranged equation
  <svg key="a" viewBox="0 0 48 32" className="w-12 h-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 12h12M10 6v12M24 9l6 6m0-6l-6 6M36 12h8M4 24h40" /></svg>,
  // a written explanation
  <svg key="b" viewBox="0 0 48 32" className="w-12 h-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 8h40M4 16h32M4 24h24" /><path d="M36 24l4 4 6-8" /></svg>,
  // a target course
  <svg key="c" viewBox="0 0 48 32" className="w-12 h-8" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="24" cy="16" r="12" /><circle cx="24" cy="16" r="6" /><circle cx="24" cy="16" r="1.5" fill="currentColor" /></svg>,
];

/* Why-support: three plain cards, all text visible */
function ReasonCards() {
  const [slide, setSlide] = useState(0);
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget; const card = el.firstElementChild as HTMLElement | null;
    if (card) setSlide(Math.round(el.scrollLeft / (card.offsetWidth + 12)));
  };
  return (
    <div>
    <div onScroll={onScroll} className="flex md:grid md:grid-cols-3 gap-3 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar">
      {REASONS.map((r, i) => (
        <div key={r.label} className="shrink-0 w-[85%] md:w-auto snap-center rounded-2xl border border-slate-200 bg-white p-4 md:p-6">
          <div className="flex items-center justify-between mb-2 md:mb-4">
            <span className="text-[#0f4a9b]">{REASON_GLYPHS[i]}</span>
            <span className="text-[11px] font-bold text-slate-400 tracking-wider">0{i + 1}</span>
          </div>
          <h3 className="text-[15.5px] md:text-[17px] font-extrabold text-[#0a1f3d] leading-snug mb-1.5">{r.label}</h3>
          <p className="text-[13px] md:text-[14px] text-[#4a5a72] leading-relaxed mb-3">{r.text}</p>
          <p className="text-[12.5px] md:text-[13px] text-[#0a1f3d] leading-snug border-t border-slate-100 pt-3">
            <span className="font-bold text-[#8a6a1f]">How lessons help: </span>{r.fix.replace(/^Fix: /, '')}
          </p>
        </div>
      ))}
    </div>
    <div className="flex md:hidden justify-center gap-1.5 mt-3" aria-hidden="true">
      {REASONS.map((r, i) => <span key={r.label} className="h-1.5 rounded-full transition-all" style={{ width: i === slide ? 16 : 6, background: i === slide ? NAVY : '#cbd5e1' }} />)}
    </div>
    </div>
  );
}

/* Courses: a plain segmented control and one panel. Every panel stays in the HTML. */
function CourseTabs() {
  const [active, setActive] = useState(0);
  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-1 p-1 rounded-2xl bg-white border border-slate-200" role="tablist" aria-label="Physics courses">
        {COURSES.map((c, i) => {
          const on = i === active;
          return (
            <button key={c.key} type="button" role="tab" aria-selected={on} aria-controls={`pal-course-${c.key}`} onClick={() => setActive(i)}
              className={`rounded-xl px-3 py-2 md:py-2.5 text-left transition-colors ${on ? 'bg-[#0a1f3d] text-white' : 'text-[#0a1f3d] hover:bg-slate-50'}`}>
              <span className={`block text-[10px] font-bold uppercase tracking-[0.12em] ${on ? 'text-white/60' : 'text-slate-400'}`}>{c.band}</span>
              <span className="block text-[12.5px] md:text-[13.5px] font-bold leading-tight">{c.title}</span>
            </button>
          );
        })}
      </div>
      {COURSES.map((c, i) => (
        <div key={c.key} id={`pal-course-${c.key}`} role="tabpanel" hidden={i !== active}
          className="mt-3 rounded-2xl border border-slate-200 bg-white p-4 md:p-7">
          <div className="grid md:grid-cols-[1fr_1.1fr] gap-4 md:gap-8">
            <div>
              <h3 className="text-lg md:text-xl font-extrabold text-[#0a1f3d] mb-1.5">{c.title}</h3>
              <p className="text-[13.5px] text-[#4a5a72] leading-relaxed mb-2">{c.who}</p>
              <p className="text-[12.5px] text-[#4a5a72] leading-relaxed mb-3"><span className="font-semibold text-[#0a1f3d]">Courses: </span>{c.boards}</p>
              <a href={c.link.href} className={`text-[13px] ${linkCls}`}>{c.link.text}</a>
            </div>
            <div className="md:border-l md:border-slate-100 md:pl-8">
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400 mb-2">Lessons focus on</span>
              <ul className="flex flex-col gap-2">
                {c.focus.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[13.5px] text-[#26364f] leading-snug">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#0f4a9b]" />{f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* Topics: six quiet cards with the mistake and the fix, all visible. Swipe row on mobile. */
function TopicCards() {
  const [slide, setSlide] = useState(0);
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget; const card = el.firstElementChild as HTMLElement | null;
    if (card) setSlide(Math.round(el.scrollLeft / (card.offsetWidth + 12)));
  };
  return (
    <div>
      <div onScroll={onScroll} className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar">
        {TOPICS.map(({ Icon, title, slip, fix }) => (
          <div key={title} className="shrink-0 w-[85%] sm:w-auto snap-center rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="inline-flex w-9 h-9 rounded-full items-center justify-center border border-[#0f4a9b]/20 text-[#0f4a9b] flex-shrink-0"><Icon className="w-4 h-4" /></span>
              <h3 className="text-[15px] font-extrabold text-[#0a1f3d] leading-tight">{title}</h3>
            </div>
            <p className="text-[13px] text-[#4a5a72] leading-normal mb-2"><span className="font-semibold text-[#0a1f3d]">Common mistake: </span>{slip}</p>
            <p className="text-[13px] text-[#4a5a72] leading-normal"><span className="font-semibold text-[#8a6a1f]">The fix: </span>{fix}</p>
          </div>
        ))}
      </div>
      <div className="flex sm:hidden justify-center gap-1.5 mt-3" aria-hidden="true">
        {TOPICS.map((t, i) => <span key={t.title} className="h-1.5 rounded-full transition-all" style={{ width: i === slide ? 16 : 6, background: i === slide ? NAVY : '#cbd5e1' }} />)}
      </div>
    </div>
  );
}

/* Steps: four numbered steps joined by a thin line. Static. */
function SimpleSteps() {
  return (
    <ol className="relative grid md:grid-cols-4 gap-5 md:gap-6">
      <span aria-hidden="true" className="hidden md:block absolute h-px bg-[#0f4a9b]/20" style={{ left: '12.5%', width: '75%', top: 20 }} />
      {STEPS.map((s, i) => (
        <li key={s.title} className="relative flex md:flex-col md:items-center md:text-center gap-4 md:gap-3">
          {i < STEPS.length - 1 && <span aria-hidden="true" className="md:hidden absolute w-px bg-[#0f4a9b]/20" style={{ left: 20, top: 44, bottom: -16 }} />}
          <span className="relative z-10 flex-shrink-0 inline-flex w-10 h-10 rounded-full items-center justify-center bg-white border border-[#0f4a9b]/30 text-[#0f4a9b] font-bold">{i + 1}</span>
          <div className="pt-1.5 md:pt-0">
            <h3 className="text-[15px] font-extrabold text-[#0a1f3d] mb-1 leading-snug">{s.title}</h3>
            <p className="text-[13px] text-[#4a5a72] leading-relaxed">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default function PhysicsTutorAlAinPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://ustaad.ae${URL_PATH}#service`,
    name: 'Physics Tutor in Al Ain',
    serviceType: 'Physics tutoring',
    description: DESCRIPTION,
    url: `https://ustaad.ae${URL_PATH}`,
    image: `https://ustaad.ae${HERO_IMG}`,
    provider: { '@type': 'EducationalOrganization', '@id': 'https://ustaad.ae/#organization', name: 'Ustaad', url: 'https://ustaad.ae' },
    areaServed: [
      { '@type': 'City', name: 'Al Ain' },
      { '@type': 'AdministrativeArea', name: 'Abu Dhabi Emirate' },
    ],
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: `https://ustaad.ae${URL_PATH}`, name: 'Live online one-to-one lessons' },
    audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
    offers: { '@type': 'Offer', priceCurrency: 'AED', category: 'Paid', availability: 'https://schema.org/InStock' },
  };

  return (
    <Layout>
      <SEOHead
        title={TITLE}
        description={DESCRIPTION}
        canonical={URL_PATH}
        ogImage={HERO_IMG}
        placename="Al Ain, Abu Dhabi, UAE"
        schema={[
          breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Physics', url: '/physics' }, { name: 'Physics Tutor Al Ain', url: URL_PATH }]),
          serviceSchema,
          faqSchema(FAQS),
        ]}
      />
      <style>{PAGE_CSS}</style>

      {/* ── 01 HERO ── */}
      <section className="relative -mt-10 overflow-hidden bg-[#060f22] flex flex-col items-center justify-center pt-16 pb-14 sm:pt-20 sm:pb-16">
        <HeroScope />
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl w-full">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold text-blue-100/90 bg-white/[0.08] border border-white/15 mb-3 shadow-sm">
            AL AIN | GRADE 9 TO 12 · YEAR 10 TO 13 | ONLINE 1-TO-1
          </div>
          <h1 className="font-extrabold tracking-tight text-white leading-[1.14] mb-3 text-[clamp(1.75rem,4.2vw,3rem)] max-w-3xl">
            Physics Tutor in Al Ain{' '}
            <span style={GOLD_TEXT}>for IGCSE, A-Level, IB and AP Physics</span>
          </h1>
          <p className="text-blue-100/85 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl mb-5 px-4 font-medium">
            Live one-to-one physics lessons for Al Ain students, with a tutor who teaches your child’s exact course: Cambridge or Edexcel IGCSE, A-Level, the IB, or American high school physics through to AP.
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
            {['Online, one to one', 'Free 15-min orientation', 'Four curricula'].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#f0c96a]" /> {t}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      <StatsBar />

      {/* ── 02 WHY PHYSICS SUPPORT ── */}
      <section className="py-6 sm:py-10 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Why families ask"
            title={<>When extra physics help <span style={{ color: NAVY }}>makes a difference</span></>}
            intro="Physics combines three skills in one paper: the ideas, the maths that carries them, and the wording that earns the marks. Most students are strong in one and losing marks on another."
          />
          <ReasonCards />
        </div>
      </section>

      {/* ── 03 COURSES ── */}
      <section className="py-6 sm:py-10 bg-[#f4f7fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Choose the course"
            title={<>Physics courses we teach <span style={{ color: NAVY }}>for Al Ain students</span></>}
            intro="Al Ain schools follow British, American and IB programmes, so classmates can sit very different physics exams. Choose your child’s course."
          />
          <CourseTabs />
        </div>
      </section>

      {/* ── 04 TOPICS ── */}
      <section className="py-6 sm:py-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Topic by topic"
            title={<>Six topic areas, and <span style={{ color: NAVY }}>the slip each one invites</span></>}
            intro="Every physics course covers these areas in some form. These are the mistakes a tutor looks for first, and how lessons fix them."
          />
          <TopicCards />
        </div>
      </section>

      {/* ── 05 PHYSICS AND MATHS ── */}
      <section className="py-10 sm:py-12 bg-[#0a1f3d]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            dark
            eyebrow="Physics and maths together"
            title={<>Where physics marks <span style={GOLD_TEXT}>depend on maths</span></>}
            intro={<>Many Al Ain families ask for one tutor who covers both subjects. Where the levels match, that is possible, and it helps most in these three places. Our <a href="/maths-tutor-al-ain" className="text-[#f0c96a] font-semibold underline">maths tutoring in Al Ain</a> covers the same courses.</>}
          />
          <div className="grid md:grid-cols-3 gap-4">
            {MATHS_LINKS.map((m) => (
              <div key={m.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="font-serif italic text-2xl text-[#f0c96a] mb-2">{m.mark}</div>
                <h3 className="text-[15px] font-extrabold text-white mb-1.5">{m.title}</h3>
                <p className="text-[13px] text-blue-100/75 leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-[12.5px] text-blue-100/70 mt-5">
            More on graphs: <a href="/blogs/what-does-gradient-mean-maths-physics" className="text-[#f0c96a] underline">what the gradient means in physics</a> and <a href="/blogs/how-to-draw-line-of-best-fit" className="text-[#f0c96a] underline">how to draw a line of best fit</a>.
          </p>
        </div>
      </section>

      {/* ── 06 ONLINE LESSONS ── */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Inside a lesson"
            title={<>How online physics lessons <span style={{ color: NAVY }}>work from Al Ain</span></>}
            intro="Ustaad teaches online only. Tutors do not visit homes, so the full hour goes on teaching, with the same tutor each week."
          />
          <div className="grid sm:grid-cols-2 gap-4">
            {LESSON.map(({ Icon, title, text }) => (
              <div key={title} className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-[#f8fafd] p-4 sm:p-5">
                <span className="flex-shrink-0 inline-flex w-10 h-10 rounded-full items-center justify-center bg-[#0f4a9b]/10 text-[#0f4a9b]"><Icon className="w-5 h-5" /></span>
                <div>
                  <h3 className="text-[15px] font-extrabold text-[#0a1f3d] mb-1">{title}</h3>
                  <p className="text-[13px] text-[#4a5a72] leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[13.5px] text-[#4a5a72] leading-relaxed text-center max-w-3xl mx-auto">
            One-to-one lessons move at your child’s pace: a topic that clicks is not repeated, and one that does not gets another approach. If your child loses marks on describe-and-explain questions, our guide to <a href="/blogs/command-words-igcse-a-level-exams" className={linkCls}>command words in IGCSE and A-Level exams</a> shows what each one asks for.
          </p>
        </div>
      </section>

      {/* ── 07 PROCESS ── */}
      <section className="py-6 sm:py-10 bg-[#f4f7fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Getting started" title={<>From first message to <span style={{ color: NAVY }}>a weekly physics lesson</span></>} intro="Four steps to find a suitable physics tutor for your child." />
          <SimpleSteps />
        </div>
      </section>

      {/* ── 08 FAQ ── */}
      <section id="faqs" className="py-10 sm:py-12 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-20">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0f4a9b]/5 border border-[#0f4a9b]/12 text-[#0f4a9b] text-xs font-bold mb-2.5">
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#0f4a9b]/10 text-[10px]">?</span>
                PHYSICS QUESTIONS
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-[27px] font-extrabold text-[#0a1f3d] leading-tight mb-2">
                Physics tutoring in Al Ain: <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0f4a9b] to-[#1e5ba8]">your questions</span>
              </h2>
              <p className="text-gray-600 text-[13.5px] leading-relaxed">Home or online lessons, courses, AP and Grade 12, practicals, fees and choosing a tutor.</p>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-2">
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={faq.q} className="rounded-2xl border bg-white transition-colors" style={{ borderColor: isOpen ? NAVY : 'rgba(15,74,155,0.14)' }}>
                    <button type="button" onClick={() => setOpenFaq(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`physics-al-ain-faq-${i}`}
                      className="w-full flex items-center gap-3 text-left px-4 py-3">
                      <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-extrabold" style={{ background: isOpen ? NAVY : 'rgba(15,74,155,0.08)', color: isOpen ? '#fff' : NAVY }}>{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="flex-1 font-semibold text-[#0a1f3d] text-[14px] leading-snug">{faq.q}</h3>
                      <ChevronDown className="w-4 h-4 text-[#0f4a9b] transition-transform" style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }} />
                    </button>
                    {/* Always in the HTML (indexable); shown when open */}
                    <div id={`physics-al-ain-faq-${i}`} hidden={!isOpen} className="px-4 pb-4 pl-14">
                      <p className="text-gray-600 text-[13.5px] leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 09 CTA ── */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl p-6 sm:p-8 text-center text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${INK} 0%, #0f3a7a 60%, #1e5ba8 100%)` }}>
            <svg className="absolute inset-x-0 bottom-0 w-full h-16 opacity-20" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 30 Q 25 5 50 30 T 100 30 T 150 30 T 200 30 T 250 30 T 300 30 T 350 30 T 400 30" fill="none" stroke="#f0c96a" strokeWidth="2" />
            </svg>
            <h2 className="relative text-xl sm:text-2xl lg:text-[26px] font-extrabold mb-2">Find a physics tutor for your child in Al Ain</h2>
            <p className="relative text-blue-100/85 text-sm leading-relaxed max-w-lg mx-auto mb-5">
              Send the grade or year group and the physics course. We reply with a matched tutor, and the first lesson includes a free 15-minute orientation.
            </p>
            <div className="relative flex flex-col sm:flex-row justify-center items-center gap-2.5">
              <a href={BOOKING} className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[190px] h-10 px-6 rounded-full font-bold text-sm text-white shadow-md hover:brightness-110 transition" style={{ background: GOLD }}>Book First Session</a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[190px] h-10 px-6 rounded-full font-bold text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-md transition">
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <RelatedContent
        title="More physics support and Al Ain pages"
        subtitle="Other Ustaad pages for physics students and for families in Al Ain."
        subjects={[
          { label: 'Physics Tutoring UAE', href: '/physics', note: 'Our main physics page, for every emirate and curriculum.' },
          { label: 'Physics Tutor Abu Dhabi', href: '/physics-tutor-abu-dhabi', note: 'Cambridge and Edexcel physics for families in the capital.' },
          { label: 'Physics Tutor Dubai', href: '/physics-tutor-dubai', note: 'IB-focused physics support, including the IA.' },
          { label: 'Maths Tutor Al Ain', href: '/maths-tutor-al-ain', note: 'Maths lessons for the same courses, from Year 7 to 13.' },
        ]}
        curricula={[
          { label: 'IGCSE Tutor Al Ain', href: '/igcse-tutor-al-ain', note: 'Every IGCSE subject for Years 9 to 11.' },
          { label: 'A-Level Tutor Al Ain', href: '/a-level-tutor-al-ain', note: 'Year 12 and 13 support across all A-Level subjects.' },
          { label: 'IB Tutor Al Ain', href: '/ib-tutor-al-ain', note: 'MYP and Diploma, including the IA, EE and TOK.' },
          { label: 'GCSE Tutor Al Ain', href: '/gcse-tutor-al-ain', note: 'UK GCSE with AQA, Edexcel and OCR.' },
        ]}
      />
    </Layout>
  );
}
