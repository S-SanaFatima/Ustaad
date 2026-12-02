import { useEffect, useState, type ReactNode, type UIEvent } from 'react';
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
  { Icon: MoveRight, title: 'Forces and motion', color: '#2563eb', tag: 'Signs and direction', wrong: '+3 m/s²',
    answer: 'A car slows from 20 m/s to 5 m/s in 5 s, so its acceleration is +3 m/s².',
    slip: 'Dropping the sign on a velocity or force, so an object slowing down appears to speed up.',
    fix: 'Write a = (v − u) ÷ t with the numbers in that order: (5 − 20) ÷ 5 = −3 m/s². The minus sign is the answer.' },
  { Icon: Zap, title: 'Electricity and circuits', color: '#d97706', tag: 'Series or parallel', wrong: 'every branch carries the same current',
    answer: 'In a parallel circuit, every branch carries the same current.',
    slip: 'Mixing up the rules: current is shared in parallel branches, while voltage is shared in series.',
    fix: 'Parallel branches share the current and each gets the full voltage. Series components share the voltage and carry the same current.' },
  { Icon: Waves, title: 'Waves and light', color: '#0d9488', tag: 'Which way a ray bends', wrong: 'bends away from the normal',
    answer: 'Light slows down when it enters glass, so the ray bends away from the normal.',
    slip: 'Confusing wavelength with frequency, or bending a refracted ray the wrong way at the boundary.',
    fix: 'Into a slower medium, the ray bends towards the normal; into a faster one, away. Frequency stays the same, wavelength changes.' },
  { Icon: Thermometer, title: 'Energy and thermal physics', color: '#dc2626', tag: 'Temperature change', wrong: 'θ = 80',
    answer: 'Water heated from 20 °C to 80 °C: E = mcθ, so I used θ = 80.',
    slip: 'Using the final temperature instead of the change, or giving efficiency as a percentage above 100.',
    fix: 'Use the change, Δθ = 80 − 20 = 60 °C. And check any efficiency answer: it can never be more than 100%.' },
  { Icon: Magnet, title: 'Magnetism and induction', color: '#7c3aed', tag: 'Choosing the hand rule', wrong: 'right-hand rule',
    answer: 'To find the force on a current-carrying wire, I used Fleming’s right-hand rule.',
    slip: 'Reaching for the wrong hand rule, then explaining the direction of a force that points the other way.',
    fix: 'Force on a wire (motor effect): left-hand rule. Induced current (generator effect): right-hand rule.' },
  { Icon: Atom, title: 'Atomic and nuclear physics', color: '#0f4a9b', tag: 'Balancing decay', wrong: 'drops by 2',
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

/* Hero backdrop: oscilloscope grid, a travelling wave, a projectile arc, an atom with orbiting
   electrons, a bar magnet with field lines, a circuit trace and faint equations */
function HeroScope() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <svg className="hidden sm:block absolute inset-0 w-full h-full" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="pal-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(120,170,255,0.07)" strokeWidth="1" />
          </pattern>
          <linearGradient id="pal-wave" x1="0" x2="1">
            <stop offset="0" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="0.5" stopColor="#60a5fa" stopOpacity="0.5" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="pal-glow" cx="0.5" cy="0.45" r="0.55">
            <stop offset="0" stopColor="#1e4fa0" stopOpacity="0.35" />
            <stop offset="1" stopColor="#060f22" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="560" fill="url(#pal-grid)" />
        <rect width="1200" height="560" fill="url(#pal-glow)" />

        {/* travelling wave across the lower third */}
        <g className="pal-wave-move">
          <path d="M0 430 Q 75 370 150 430 T 300 430 T 450 430 T 600 430 T 750 430 T 900 430 T 1050 430 T 1200 430 T 1350 430 T 1500 430"
            fill="none" stroke="url(#pal-wave)" strokeWidth="2.5" />
        </g>

        {/* projectile on a parabolic arc */}
        <path id="pal-arc" d="M150 540 Q 600 60 1050 540" fill="none" stroke="rgba(240,201,106,0.14)" strokeWidth="1.5" strokeDasharray="4 8" />
        <circle r="5.5" fill="#f0c96a" opacity="0.85">
          <animateMotion dur="6s" repeatCount="indefinite"><mpath href="#pal-arc" /></animateMotion>
        </circle>

        {/* atom: nucleus and three orbits with electrons (top left) */}
        <g transform="translate(150 215)" opacity="0.55">
          <circle r="7" fill="#f0c96a" />
          {[0, 60, 120].map((rot, k) => (
            <g key={rot} transform={`rotate(${rot})`}>
              <ellipse rx="70" ry="24" fill="none" stroke="rgba(147,197,253,0.45)" strokeWidth="1.2" />
              <circle r="4" fill="#93c5fd">
                <animateMotion dur={`${3.2 + k * 0.9}s`} repeatCount="indefinite" path="M70 0 A70 24 0 1 1 -70 0 A70 24 0 1 1 70 0" />
              </circle>
            </g>
          ))}
        </g>

        {/* bar magnet with field lines (top right) */}
        <g transform="translate(1040 230)" opacity="0.5">
          {[22, 40, 60].map((h) => (
            <g key={h} fill="none" stroke="rgba(147,197,253,0.5)" strokeWidth="1.1" strokeDasharray="5 5" className="pal-field">
              <path d={`M-38 -4 C -38 ${-h - 18}, 38 ${-h - 18}, 38 -4`} />
              <path d={`M-38 4 C -38 ${h + 18}, 38 ${h + 18}, 38 4`} />
            </g>
          ))}
          <rect x="-38" y="-10" width="38" height="20" rx="2" fill="#b4432f" opacity="0.8" />
          <rect x="0" y="-10" width="38" height="20" rx="2" fill="#2563eb" opacity="0.8" />
          <text x="-19" y="4.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">N</text>
          <text x="19" y="4.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">S</text>
        </g>

        {/* circuit trace: cell, resistor and a current pulse (bottom left) */}
        <g transform="translate(70 345)" opacity="0.45" fill="none" stroke="rgba(147,197,253,0.55)" strokeWidth="1.4">
          <path d="M0 0 H70 M70 -10 V10 M78 -5 V5 M78 0 H140 l6 -8 l10 16 l10 -16 l10 16 l10 -16 l6 8 H230 V80 H0 V0" />
          <circle r="3.5" fill="#f0c96a" stroke="none">
            <animateMotion dur="4s" repeatCount="indefinite" path="M0 0 H230 V80 H0 Z" />
          </circle>
        </g>

        {/* lens refracting three rays (bottom right) */}
        <g transform="translate(980 380)" opacity="0.45">
          <ellipse rx="8" ry="46" fill="rgba(147,197,253,0.18)" stroke="rgba(147,197,253,0.55)" strokeWidth="1.2" />
          {[-30, 0, 30].map((y) => (
            <path key={y} d={`M-120 ${y} H0 L110 0`} fill="none" stroke="rgba(240,201,106,0.6)" strokeWidth="1.2" />
          ))}
          <circle cx="110" cy="0" r="3" fill="#f0c96a" />
        </g>
      </svg>
      {/* Mobile layout of the same physics elements, placed around the text */}
      <svg className="sm:hidden absolute inset-0 w-full h-full" viewBox="0 0 390 624" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="pal-grid-m" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M26 0H0V26" fill="none" stroke="rgba(120,170,255,0.07)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="390" height="624" fill="url(#pal-grid-m)" />
        <g className="pal-wave-move">
          <path d="M0 455 Q 37.5 425 75 455 T 150 455 T 225 455 T 300 455 T 375 455 T 450 455 T 525 455 T 600 455 T 675 455 T 750 455"
            fill="none" stroke="rgba(96,165,250,0.4)" strokeWidth="2" />
        </g>
        <path id="pal-arc-m" d="M10 624 Q 195 200 380 624" fill="none" stroke="rgba(240,201,106,0.16)" strokeWidth="1.2" strokeDasharray="3 6" />
        <circle r="4" fill="#f0c96a" opacity="0.85">
          <animateMotion dur="5s" repeatCount="indefinite"><mpath href="#pal-arc-m" /></animateMotion>
        </circle>
        {/* atom, top left */}
        <g transform="translate(56 72)" opacity="0.6">
          <circle r="4.5" fill="#f0c96a" />
          {[0, 60, 120].map((rot, k) => (
            <g key={rot} transform={`rotate(${rot})`}>
              <ellipse rx="28" ry="9" fill="none" stroke="rgba(147,197,253,0.55)" strokeWidth="1" />
              <circle r="2.6" fill="#93c5fd">
                <animateMotion dur={`${3 + k * 0.8}s`} repeatCount="indefinite" path="M28 0 A28 9 0 1 1 -28 0 A28 9 0 1 1 28 0" />
              </circle>
            </g>
          ))}
        </g>
        {/* bar magnet with field lines, top right */}
        <g transform="translate(334 72)" opacity="0.6">
          {[12, 24].map((h) => (
            <g key={h} fill="none" stroke="rgba(147,197,253,0.55)" strokeWidth="1" strokeDasharray="4 4" className="pal-field">
              <path d={`M-24 -3 C -24 ${-h - 12}, 24 ${-h - 12}, 24 -3`} />
              <path d={`M-24 3 C -24 ${h + 12}, 24 ${h + 12}, 24 3`} />
            </g>
          ))}
          <rect x="-24" y="-7" width="24" height="14" rx="2" fill="#b4432f" opacity="0.85" />
          <rect x="0" y="-7" width="24" height="14" rx="2" fill="#2563eb" opacity="0.85" />
          <text x="-12" y="3.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">N</text>
          <text x="12" y="3.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">S</text>
        </g>
        {/* circuit with a current pulse, bottom left */}
        <g transform="translate(18 548)" opacity="0.55" fill="none" stroke="rgba(147,197,253,0.6)" strokeWidth="1.2">
          <path d="M0 0 H40 M40 -7 V7 M45 -4 V4 M45 0 H78 l4 -5 l7 10 l7 -10 l7 10 l4 -5 H130 V34 H0 V0" />
          <circle r="2.6" fill="#f0c96a" stroke="none">
            <animateMotion dur="4s" repeatCount="indefinite" path="M0 0 H130 V34 H0 Z" />
          </circle>
        </g>
        {/* lens focusing rays, bottom right */}
        <g transform="translate(300 565)" opacity="0.55">
          <ellipse rx="5" ry="26" fill="rgba(147,197,253,0.18)" stroke="rgba(147,197,253,0.6)" strokeWidth="1" />
          {[-16, 0, 16].map((y) => (
            <path key={y} d={`M-60 ${y} H0 L55 0`} fill="none" stroke="rgba(240,201,106,0.65)" strokeWidth="1" />
          ))}
          <circle cx="55" cy="0" r="2.2" fill="#f0c96a" />
        </g>
      </svg>
      <span className="hidden sm:block absolute left-[24%] top-[12%] font-serif italic text-2xl sm:text-3xl text-white/[0.08]">F = ma</span>
      <span className="hidden sm:block absolute right-[22%] top-[10%] font-serif italic text-2xl sm:text-3xl text-white/[0.08]">V = IR</span>
      <span className="hidden sm:block absolute left-[6%] bottom-[10%] font-serif italic text-xl sm:text-2xl text-white/[0.07]">v = fλ</span>
      <span className="hidden sm:block absolute right-[6%] bottom-[8%] font-serif italic text-xl sm:text-2xl text-white/[0.07]">E = mcΔθ</span>
      <span className="hidden sm:block absolute left-[44%] bottom-[5%] font-serif italic text-xl text-white/[0.06]">p = mv</span>
    </div>
  );
}

const PAGE_CSS = `
@keyframes pal-wave-scroll { from { transform: translateX(0); } to { transform: translateX(-300px); } }
.pal-wave-move { animation: pal-wave-scroll 6s linear infinite; }
@keyframes pal-arrow-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.pal-arrow { transform-origin: left center; animation: pal-arrow-grow 1.1s cubic-bezier(0.22,1,0.36,1) both; }
@keyframes pal-force-pulse { 0%,100% { stroke-opacity: 1; } 50% { stroke-opacity: 0.55; } }
.pal-force-on { animation: pal-force-pulse 1.4s ease-in-out infinite; }
@keyframes pal-force-fill { from { width: 0; } to { width: 100%; } }
.pal-force-timer { animation: pal-force-fill 3.8s linear both; }
@keyframes pal-photon-run { to { stroke-dashoffset: -34; } }
.pal-photons { animation: pal-photon-run 0.9s linear infinite; }
@keyframes pal-prism-fill { from { width: 0; } to { width: 100%; } }
.pal-prism-timer { animation: pal-prism-fill 4.2s linear both; }
.pal-redpen { text-decoration: underline wavy #c0392b; text-decoration-thickness: 1.5px; text-underline-offset: 5px; color: #9b2c22; }
@keyframes pal-ring-pulse { 0% { box-shadow: 0 0 0 0 rgba(199,162,74,0.55); } 100% { box-shadow: 0 0 0 12px rgba(199,162,74,0); } }
.pal-station-on { animation: pal-ring-pulse 1.4s ease-out infinite; }
.pal-particle { background: #fff; border: 3px solid #C7A24A; box-shadow: 0 0 12px rgba(240,201,106,0.9); }
@keyframes pal-field-flow { to { stroke-dashoffset: -20; } }
.pal-field path { animation: pal-field-flow 2.4s linear infinite; }
@media (prefers-reduced-motion: reduce) { .pal-wave-move, .pal-arrow, .pal-field path, .pal-force-on, .pal-photons { animation: none; } .pal-station-on { animation: none; } }
`;

/* Why-support section drawn as a free-body diagram: three forces act on the grade.
   The forces take turns on their own; tapping one shows it. Every explanation stays in the HTML. */
const FORCES = [
  { x1: 142, y1: 112, x2: 48, y2: 40, lx: 40, ly: 26, anchor: 'start' as const },
  { x1: 270, y1: 138, x2: 392, y2: 138, lx: 388, ly: 122, anchor: 'end' as const },
  { x1: 205, y1: 170, x2: 205, y2: 250, lx: 216, ly: 246, anchor: 'start' as const },
];

function ForceDiagram() {
  const [active, setActive] = useState(0);
  const [pausedUntil, setPausedUntil] = useState(0);
  useEffect(() => {
    const wait = Math.max(3800, pausedUntil - Date.now());
    const t = window.setTimeout(() => setActive((a) => (a + 1) % REASONS.length), wait);
    return () => window.clearTimeout(t);
  }, [active, pausedUntil]);
  const pick = (i: number) => { setActive(i); setPausedUntil(Date.now() + 9000); };

  return (
    <div className="grid lg:grid-cols-[1fr_1.05fr] gap-4 lg:gap-8 items-center">
      {/* diagram */}
      <div className="relative rounded-2xl border border-[#0f4a9b]/12 bg-white shadow-sm overflow-hidden w-full max-w-[290px] sm:max-w-none mx-auto">
        <svg viewBox="0 0 410 262" className="w-full h-auto block" role="img" aria-label="Free-body diagram: three forces, maths, wording and specialist fit, acting on a student's physics grade">
          <defs>
            <pattern id="pal-fbd-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="rgba(15,74,155,0.06)" strokeWidth="1" />
            </pattern>
            {['n', 'g'].map((k) => (
              <marker key={k} id={`pal-head-${k}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 Z" fill={k === 'g' ? '#C7A24A' : 'rgba(15,74,155,0.35)'} />
              </marker>
            ))}
          </defs>
          <rect width="410" height="262" fill="url(#pal-fbd-grid)" />
          {/* ground line */}
          <line x1="20" y1="170" x2="390" y2="170" stroke="rgba(15,74,155,0.18)" strokeWidth="1.5" strokeDasharray="2 5" />
          {FORCES.map((f, i) => {
            const on = i === active;
            return (
              <g key={i} onClick={() => pick(i)} style={{ cursor: 'pointer' }}>
                <line x1={f.x1} y1={f.y1} x2={f.x2} y2={f.y2} stroke="transparent" strokeWidth="22" />
                <line x1={f.x1} y1={f.y1} x2={f.x2} y2={f.y2}
                  stroke={on ? '#C7A24A' : 'rgba(15,74,155,0.35)'} strokeWidth={on ? 5 : 3} strokeLinecap="round"
                  markerEnd={`url(#pal-head-${on ? 'g' : 'n'})`} className={on ? 'pal-force-on' : ''} />
                <text x={f.lx} y={f.ly} textAnchor={f.anchor} fontSize="14" fontWeight="800" fill={on ? '#8a6a1f' : 'rgba(10,31,61,0.45)'}>
                  {REASONS[i].sym} <tspan fontWeight="600" fontSize="12.5">{REASONS[i].tag}</tspan>
                </text>
              </g>
            );
          })}
          {/* the object: a student's grade */}
          <g>
            <rect x="138" y="104" width="134" height="66" rx="10" fill="#0a1f3d" />
            <rect x="138" y="104" width="134" height="66" rx="10" fill="none" stroke="#C7A24A" strokeOpacity="0.6" />
            <text x="205" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fill="rgba(191,219,254,0.85)" letterSpacing="1.2">YOUR CHILD’S</text>
            <text x="205" y="152" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">Physics grade</text>
            <circle cx="205" cy="170" r="3" fill="#C7A24A" />
          </g>
        </svg>
        <p className="absolute left-3 bottom-2 text-[10.5px] font-semibold text-[#0f4a9b]/60">Tap a force</p>
      </div>

      {/* explanation of the active force; all three are in the HTML */}
      <div>
        <div className="flex gap-1.5 mb-3" role="tablist" aria-label="Forces on the grade">
          {REASONS.map((r, i) => (
            <button key={r.sym} type="button" role="tab" aria-selected={i === active} aria-controls={`pal-force-${i}`} onClick={() => pick(i)}
              className="flex-1 rounded-full px-2 py-1.5 text-[12px] sm:text-[12.5px] font-bold transition-colors border"
              style={i === active ? { background: '#0a1f3d', color: '#fff', borderColor: '#0a1f3d' } : { background: '#fff', color: '#0a1f3d', borderColor: 'rgba(15,74,155,0.18)' }}>
              {r.sym} {r.tag}
            </button>
          ))}
        </div>
        {REASONS.map((r, i) => (
          <div key={r.label} id={`pal-force-${i}`} role="tabpanel" hidden={i !== active}
            className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
            <div className="flex items-baseline gap-2 mb-1.5">
              <span className="font-serif italic text-xl text-[#C7A24A]">{r.sym}</span>
              <h3 className="text-[15.5px] sm:text-[17px] font-extrabold text-[#0a1f3d] leading-snug">{r.label}</h3>
            </div>
            <p className="text-[13.5px] sm:text-[14.5px] text-[#4a5a72] leading-relaxed mb-3">{r.text}</p>
            <p className="text-[12.5px] sm:text-[13px] font-semibold text-[#0f4a9b] bg-[#0f4a9b]/[0.06] rounded-xl px-3 py-2">{r.fix}</p>
          </div>
        ))}
        <div className="mt-2.5 h-1 rounded-full bg-slate-200 overflow-hidden" aria-hidden="true">
          <div key={active} className="pal-force-timer h-full rounded-full" style={{ background: GOLD }} />
        </div>
      </div>
    </div>
  );
}

/* Topics as a marked exam script: pick a topic; the script shows a student answer with the wrong
   part underlined in red pen, the examiner's note and the correct approach. Navy, gold and white,
   plus the red of a marking pen. Every script is in the HTML; only the selected one is shown. */
function MarkedScript() {
  const [active, setActive] = useState(0);
  const mark = (answer: string, wrong: string) => {
    const k = answer.indexOf(wrong);
    if (k < 0) return answer;
    return (<>{answer.slice(0, k)}<span className="pal-redpen" style={{ whiteSpace: wrong.length <= 14 ? 'nowrap' : 'normal' }}>{wrong}</span>{answer.slice(k + wrong.length)}</>);
  };
  return (
    <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-4 lg:gap-8 items-start">
      <div role="tablist" aria-label="Physics topics"
        className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 pb-1 lg:pb-0">
        {TOPICS.map(({ Icon, title, tag }, i) => {
          const on = i === active;
          return (
            <button key={title} type="button" role="tab" aria-selected={on} aria-controls={`pal-script-${i}`} onClick={() => setActive(i)}
              className={`group flex-shrink-0 flex items-center gap-3 rounded-xl border text-left transition-all px-3 py-2 lg:px-4 lg:py-3 ${on ? 'bg-[#0a1f3d] border-[#0a1f3d] shadow-[0_8px_20px_rgba(10,31,61,0.18)]' : 'bg-white border-slate-200 hover:border-[#0f4a9b]/40'}`}>
              <span className={`inline-flex w-8 h-8 lg:w-9 lg:h-9 rounded-lg items-center justify-center flex-shrink-0 ${on ? 'bg-white/10 text-[#f0c96a]' : 'bg-[#0f4a9b]/[0.07] text-[#0f4a9b]'}`}>
                <Icon className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className={`block text-[13px] lg:text-[14.5px] font-bold leading-tight whitespace-nowrap ${on ? 'text-white' : 'text-[#0a1f3d]'}`}>{title}</span>
                <span className={`hidden lg:block text-[12px] leading-tight mt-0.5 ${on ? 'text-blue-100/70' : 'text-[#6b7a90]'}`}>{tag}</span>
              </span>
              <span className={`hidden lg:block ml-auto text-[#C7A24A] transition-opacity ${on ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'}`} aria-hidden="true">→</span>
            </button>
          );
        })}
      </div>

      <div>
        {TOPICS.map(({ title, answer, wrong, slip, fix }, i) => (
          <article key={title} id={`pal-script-${i}`} role="tabpanel" hidden={i !== active}
            className="relative rounded-2xl bg-white border border-slate-200 shadow-[0_14px_36px_rgba(10,31,61,0.08)] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 bg-[#fbfcfe]">
              <h3 className="text-[14.5px] sm:text-[15.5px] font-extrabold text-[#0a1f3d]">{title}</h3>
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a6a1f]">Marked answer</span>
            </div>
            <div className="relative px-5 pt-4 pb-4 pr-14">
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#6b7a90] mb-1.5">Student answer</span>
              <p className="font-serif italic text-[16px] sm:text-[17.5px] text-[#1f2f47] leading-[1.7]">{mark(answer, wrong)}</p>
              <span className="absolute right-5 top-5 font-serif text-[28px] leading-none text-[#c0392b] rotate-[-8deg]" aria-hidden="true">✗</span>
            </div>
            <div className="grid sm:grid-cols-2 border-t border-slate-100">
              <div className="px-5 py-4 sm:border-r border-slate-100">
                <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#c0392b] mb-1">Examiner’s note</span>
                <p className="text-[13px] text-[#4a5a72] leading-relaxed">{slip}</p>
              </div>
              <div className="px-5 py-4 bg-[#0f4a9b]/[0.03]">
                <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#0f4a9b] mb-1">Correct approach</span>
                <p className="text-[13px] text-[#26364f] leading-relaxed font-medium">{fix}</p>
              </div>
            </div>
          </article>
        ))}
        <p className="mt-3 text-[12px] text-[#6b7a90] text-center lg:text-left">One slip tutors look for first in each topic area.</p>
      </div>
    </div>
  );
}

/* Process steps on a motion track: numbered stations sit on a line (a row on desktop, a column
   on mobile). A gold particle moves station to station; passed stations and their segment turn gold. */
function MotionSteps() {
  const [active, setActive] = useState(0);
  const [pausedUntil, setPausedUntil] = useState(0);
  useEffect(() => {
    const wait = Math.max(2600, pausedUntil - Date.now());
    const t = window.setTimeout(() => setActive((a) => (a + 1) % STEPS.length), wait);
    return () => window.clearTimeout(t);
  }, [active, pausedUntil]);
  const pick = (i: number) => { setActive(i); setPausedUntil(Date.now() + 8000); };
  const frac = active / (STEPS.length - 1);
  const GOLD_BADGE = 'linear-gradient(135deg,#d6b25c,#a8832f)';
  const NAVY_BADGE = 'linear-gradient(135deg,#1e5bb3,#0a3a79)';

  return (
    <ol className="relative flex flex-col md:grid md:grid-cols-4 gap-3 md:gap-4">
      {/* desktop track through the station centres */}
      <span aria-hidden="true" className="hidden md:block absolute h-1 rounded-full bg-[#0f4a9b]/12" style={{ left: '12.5%', width: '75%', top: 22 }} />
      <span aria-hidden="true" className="hidden md:block absolute h-1 rounded-full transition-all duration-700 ease-out" style={{ left: '12.5%', width: `${75 * frac}%`, top: 22, background: 'linear-gradient(90deg,#C7A24A,#f0c96a)' }} />
      <span aria-hidden="true" className="pal-particle hidden md:block absolute z-20 w-3.5 h-3.5 rounded-full transition-all duration-700 ease-out"
        style={{ left: `calc(${12.5 + 75 * frac}% - 7px)`, top: 17 }} />
      {STEPS.map((s, i) => {
        const on = i === active; const done = i < active;
        return (
          <li key={s.title} onClick={() => pick(i)} className="relative cursor-pointer flex md:flex-col md:items-center gap-3 md:gap-3">
            {/* mobile connector to the next station */}
            {i < STEPS.length - 1 && (
              <span aria-hidden="true" className="md:hidden absolute w-1 rounded-full transition-colors duration-500"
                style={{ left: 20, top: 46, bottom: -14, background: i < active ? '#C7A24A' : 'rgba(15,74,155,0.12)' }} />
            )}
            <span className={`relative z-10 flex-shrink-0 inline-flex w-11 h-11 md:w-12 md:h-12 rounded-full items-center justify-center text-white font-extrabold text-lg transition-all duration-300 ${on ? 'pal-station-on' : ''}`}
              style={{ background: on || done ? GOLD_BADGE : NAVY_BADGE }}>{i + 1}</span>
            <div className={`flex-1 w-full rounded-2xl border bg-white px-4 py-3 md:p-4 md:text-center transition-all duration-300 ${on ? 'shadow-[0_12px_28px_rgba(15,74,155,0.16)] md:-translate-y-1' : 'shadow-sm'}`}
              style={{ borderColor: on ? NAVY : 'rgba(15,74,155,0.12)' }}>
              <h3 className="text-[15px] font-extrabold text-[#0a1f3d] mb-0.5 md:mb-1 leading-snug">{s.title}</h3>
              <p className="text-[12.5px] md:text-[13px] text-[#4a5a72] leading-snug md:leading-relaxed">{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* Course chooser drawn as white light through a prism: the beam splits into four coloured rays,
   one per course family. Rays take turns on their own; tapping a ray or its label selects it.
   Every course panel stays in the HTML. */
const RAY_COLORS = ['#7c3aed', '#2563eb', '#0d9488', '#d97706'];
const RAY_SHORT = ['IGCSE & GCSE', 'A-Level', 'IB Physics', 'American & AP'];
const RAY_Y = [46, 106, 166, 226];

function CoursePrism() {
  const [active, setActive] = useState(0);
  const [pausedUntil, setPausedUntil] = useState(0);
  useEffect(() => {
    const wait = Math.max(4200, pausedUntil - Date.now());
    const t = window.setTimeout(() => setActive((a) => (a + 1) % COURSES.length), wait);
    return () => window.clearTimeout(t);
  }, [active, pausedUntil]);
  const pick = (i: number) => { setActive(i); setPausedUntil(Date.now() + 10000); };
  const exit = { x: 205, y: 150 };

  return (
    <div className="grid lg:grid-cols-[1fr_1fr] gap-4 lg:gap-7 items-center">
      {/* prism diagram */}
      <div className="rounded-2xl bg-white border border-[#0f4a9b]/12 p-1.5 sm:p-3 shadow-[0_10px_28px_rgba(10,31,61,0.08)] overflow-hidden">
        <svg viewBox="0 30 440 250" className="w-full h-auto block" role="tablist" aria-label="Physics courses">
          <defs>
            <pattern id="pal-prism-grid" width="22" height="22" patternUnits="userSpaceOnUse">
              <path d="M22 0H0V22" fill="none" stroke="rgba(15,74,155,0.06)" strokeWidth="1" />
            </pattern>
            <linearGradient id="pal-prism-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="rgba(147,197,253,0.35)" />
              <stop offset="1" stopColor="rgba(219,234,254,0.15)" />
            </linearGradient>
            <filter id="pal-glow-f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
          </defs>
          <rect y="30" width="440" height="250" fill="url(#pal-prism-grid)" />

          {/* incoming white beam */}
          <text x="8" y="132" fontSize="11" fontWeight="800" fill="#0a1f3d" letterSpacing="1">PHYSICS</text>
          <line x1="8" y1="150" x2="158" y2="150" stroke="#0a1f3d" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
          <line x1="8" y1="150" x2="158" y2="150" stroke="#C7A24A" strokeWidth="9" opacity="0.25" filter="url(#pal-glow-f)" />
          <line x1="158" y1="150" x2={exit.x} y2={exit.y} stroke="#0a1f3d" strokeWidth="3" opacity="0.5" />

          {/* coloured rays to each course */}
          {COURSES.map((c, i) => {
            const on = i === active; const col = RAY_COLORS[i];
            const d = `M${exit.x} ${exit.y} L282 ${RAY_Y[i] + 20}`;
            return (
              <g key={c.key} role="tab" tabIndex={0} aria-selected={on} aria-controls={`pal-course-${c.key}`}
                onClick={() => pick(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } }}
                style={{ cursor: 'pointer', outline: 'none' }}>
                {on && <path d={d} stroke={col} strokeWidth="12" opacity="0.35" filter="url(#pal-glow-f)" />}
                <path d={d} stroke={col} strokeWidth={on ? 4 : 2} opacity={on ? 1 : 0.55} strokeLinecap="round" />
                {on && <path d={d} stroke="#fff" strokeWidth="2" strokeDasharray="3 14" className="pal-photons" />}
                <rect x="282" y={RAY_Y[i]} width="150" height="40" rx="10"
                  fill={on ? col : '#f6f9fe'} stroke={on ? col : `${RAY_COLORS[i]}55`} />
                <text x="294" y={RAY_Y[i] + 15} fontSize="9.5" fontWeight="800" letterSpacing="1.1" fill={on ? 'rgba(255,255,255,0.85)' : RAY_COLORS[i]}>{c.band.toUpperCase()}</text>
                <text x="294" y={RAY_Y[i] + 31} fontSize="13.5" fontWeight="800" fill={on ? '#fff' : '#0a1f3d'}>{RAY_SHORT[i]}</text>
              </g>
            );
          })}

          {/* prism */}
          <polygon points="150,212 236,212 193,96" fill="url(#pal-prism-glass)" stroke="#0f4a9b" strokeOpacity="0.6" strokeWidth="1.5" />
          <text x="193" y="200" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0f4a9b" letterSpacing="1">TUTOR</text>
        </svg>
      </div>

      {/* details for the selected course; all four are in the HTML */}
      <div>
        {COURSES.map((course, i) => (
          <div key={course.key} id={`pal-course-${course.key}`} role="tabpanel" hidden={i !== active}
            className="rounded-2xl border bg-white px-4 py-3.5 sm:p-5 shadow-sm" style={{ borderColor: `${RAY_COLORS[i]}40` }}>
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] mb-1" style={{ color: RAY_COLORS[i] }}>
              <span className="w-2 h-2 rounded-full" style={{ background: RAY_COLORS[i] }} />{course.band}
            </span>
            <h3 className="text-[17px] sm:text-xl font-extrabold text-[#0a1f3d] mb-0.5 sm:mb-1">{course.title}</h3>
            <p className="text-[12.5px] sm:text-[13.5px] text-[#4a5a72] leading-snug sm:leading-relaxed mb-1">{course.who}</p>
            <p className="text-[12px] sm:text-[12.5px] text-[#4a5a72] leading-snug sm:leading-relaxed mb-2 sm:mb-3"><span className="font-bold text-[#0a1f3d]">Courses: </span>{course.boards}</p>
            <ul className="flex flex-col gap-1 sm:gap-1.5 mb-2 sm:mb-3">
              {course.focus.map((f) => (
                <li key={f} className="flex items-start gap-2 text-[12.5px] sm:text-[13px] text-[#26364f] leading-snug">
                  <span className="mt-[5px] w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: RAY_COLORS[i] }} />{f}
                </li>
              ))}
            </ul>
            <a href={course.link.href} className={`text-[13px] ${linkCls}`}>{course.link.text}</a>
          </div>
        ))}
        <div className="mt-2.5 h-1 rounded-full bg-slate-200 overflow-hidden" aria-hidden="true">
          <div key={active} className="pal-prism-timer h-full rounded-full" style={{ background: RAY_COLORS[active] }} />
        </div>
      </div>
    </div>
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
      <section className="relative -mt-10 overflow-hidden bg-[#060f22] flex flex-col items-center justify-center pt-[104px] pb-24 sm:pt-20 sm:pb-16">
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
            intro="Three forces pull physics marks down: the maths, the wording and the course fit. Most students are strong against one and losing marks to another."
          />
          <ForceDiagram />
        </div>
      </section>

      {/* ── 03 COURSES ── */}
      <section className="py-6 sm:py-10 bg-[#f4f7fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Choose the course"
            title={<>Physics courses we teach <span style={{ color: NAVY }}>for Al Ain students</span></>}
            intro="Al Ain schools follow British, American and IB programmes, so classmates sit very different physics exams. Tap a ray to see each course."
          />
          <CoursePrism />
        </div>
      </section>

      {/* ── 04 TOPICS ── */}
      <section className="py-6 sm:py-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Topic by topic"
            title={<>Six topic areas, and <span style={{ color: NAVY }}>the slip each one invites</span></>}
            intro="Every physics course covers these six areas. Pick one to see a marked answer: the slip, and how to get it right."
          />
          <MarkedScript />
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
          <MotionSteps />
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
