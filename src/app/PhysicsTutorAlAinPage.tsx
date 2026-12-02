import { useEffect, useRef, useState, type ReactNode, type UIEvent } from 'react';
import { motion, useInView } from 'motion/react';
import { ChevronDown, MessageCircle, CheckCircle2, Zap, Waves, Magnet, Atom, Thermometer, MoveRight } from 'lucide-react';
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
    text: 'Plenty of students follow the physics in class, then lose marks on a rearranged equation, a unit conversion or a value read off a graph.',
    fix: 'Fix: the algebra, units and graph steps are practised inside physics questions.',
  },
  {
    sym: 'F₂', tag: 'Wording', label: 'Explanations that score',
    text: 'Describe and explain questions reward exact wording: naming the force, giving its direction and linking each cause to its effect.',
    fix: 'Fix: answers are rewritten against the mark scheme until every point is earned.',
  },
  {
    sym: 'F₃', tag: 'Specialist', label: 'The right course specialist',
    text: 'AP Physics C, A-Level Physics and IB Physics HL each need a tutor who teaches that exact course every week, wherever you live.',
    fix: 'Fix: your child is matched to a tutor who teaches that exact course and board.',
  },
];

type Course = { key: string; band: string; title: string; who: string; boards: string; focus: string[]; short: string; link: { href: string; text: string } };
const COURSES: Course[] = [
  {
    key: 'igcse', short: 'Cambridge, Edexcel and UK GCSE boards: tiers, required practicals and six-mark explanations.', band: 'Year 10–11', title: 'IGCSE and GCSE Physics',
    who: 'British-curriculum students in Years 10 and 11, including Combined Science.',
    boards: 'Cambridge IGCSE 0625, Edexcel International GCSE 4PH1, and UK GCSE with AQA, Edexcel or OCR.',
    focus: ['Core or Extended, Foundation or Higher: which tier, and what it changes', 'Required practicals and the questions written about them', 'Six-mark explanations, built one linked point at a time'],
    link: { href: '/igcse-tutor-al-ain', text: 'IGCSE support in Al Ain' },
  },
  {
    key: 'alevel', short: 'Cambridge, Edexcel IAL, AQA and OCR: fields, oscillations, decay maths and practical papers.', band: 'Year 12–13', title: 'A-Level Physics',
    who: 'Sixth-form students, often taking physics with maths for engineering or science degrees.',
    boards: 'Cambridge 9702, Edexcel International A Level, AQA and OCR.',
    focus: ['Fields, circular motion and oscillations, where the maths steps up', 'Logarithms and exponentials in decay and capacitor questions', 'Planning and data-analysis questions on the practical skills papers'],
    link: { href: '/a-level-tutor-al-ain', text: 'A-Level tutoring in Al Ain' },
  },
  {
    key: 'ib', short: 'MYP Sciences and DP at SL or HL: data-based questions, IA guidance and HL topics.', band: 'MYP and DP', title: 'IB Physics',
    who: 'MYP Sciences students and Diploma students at SL or HL.',
    boards: 'IB MYP Sciences and the current DP Physics course, Themes A to E.',
    focus: ['Data-based questions and uncertainty, which many students rush', 'Internal Assessment guidance: the tutor advises, the student writes', 'HL extension topics that need extra practice time'],
    link: { href: '/ib-tutor-al-ain', text: 'IB tutoring for Al Ain students' },
  },
  {
    key: 'us', short: 'High school physics to AP 1, 2 and C: unit tests, free-response and calculus for AP C.', band: 'Grade 9–12', title: 'American Physics and AP',
    who: 'Students at American-curriculum schools, from Grade 9 physical science to Grade 12 physics.',
    boards: 'High school physics, AP Physics 1, AP Physics 2 and AP Physics C.',
    focus: ['Grade 11 and 12 unit tests and the semester exams that follow', 'Free-response questions that ask students to justify a claim', 'Calculus-based mechanics and electricity for AP Physics C'],
    link: { href: '/ap', text: 'AP course support' },
  },
];

const TOPICS = [
  { Icon: MoveRight, title: 'Forces and motion', color: '#2563eb', tag: 'Signs and direction', wrong: '+3 m/s²', sym: 'F', short: 'Forces', right: 'a = (v − u) ÷ t = (5 − 20) ÷ 5 = −3 m/s². The car is decelerating.', hi: '−3 m/s²',
    answer: 'A car slows from 20 m/s to 5 m/s in 5 s, so its acceleration is +3 m/s².',
    slip: 'Dropping the sign on a velocity or force, so an object slowing down appears to speed up.',
    fix: 'Write a = (v − u) ÷ t with the numbers in that order: (5 − 20) ÷ 5 = −3 m/s². The minus sign is the answer.' },
  { Icon: Zap, title: 'Electricity and circuits', color: '#d97706', tag: 'Series or parallel', wrong: 'every branch carries the same current', sym: 'V', short: 'Electricity', right: 'In a parallel circuit, every branch has the same voltage, and the current splits between the branches.', hi: 'the same voltage',
    answer: 'In a parallel circuit, every branch carries the same current.',
    slip: 'Mixing up the rules: current is shared in parallel branches, while voltage is shared in series.',
    fix: 'Parallel branches share the current and each gets the full voltage. Series components share the voltage and carry the same current.' },
  { Icon: Waves, title: 'Waves and light', color: '#0d9488', tag: 'Which way a ray bends', wrong: 'bends away from the normal', sym: 'λ', short: 'Waves', right: 'Light slows down when it enters glass, so the ray bends towards the normal.', hi: 'towards the normal',
    answer: 'Light slows down when it enters glass, so the ray bends away from the normal.',
    slip: 'Confusing wavelength with frequency, or bending a refracted ray the wrong way at the boundary.',
    fix: 'Into a slower medium, the ray bends towards the normal; into a faster one, away. Frequency stays the same, wavelength changes.' },
  { Icon: Thermometer, title: 'Energy and thermal physics', color: '#dc2626', tag: 'Temperature change', wrong: 'θ = 80', sym: 'Q', short: 'Energy', right: 'E = mcΔθ, using the change in temperature: Δθ = 80 − 20 = 60 °C.', hi: 'Δθ = 80 − 20 = 60 °C',
    answer: 'Water heated from 20 °C to 80 °C: E = mcθ, so I used θ = 80.',
    slip: 'Using the final temperature instead of the change, or giving efficiency as a percentage above 100.',
    fix: 'Use the change, Δθ = 80 − 20 = 60 °C. And check any efficiency answer: it can never be more than 100%.' },
  { Icon: Magnet, title: 'Magnetism and induction', color: '#7c3aed', tag: 'Choosing the hand rule', wrong: 'right-hand rule', sym: 'B', short: 'Magnetism', right: 'Force on a current-carrying wire is the motor effect, so use Fleming’s left-hand rule.', hi: 'left-hand rule',
    answer: 'To find the force on a current-carrying wire, I used Fleming’s right-hand rule.',
    slip: 'Reaching for the wrong hand rule, then explaining the direction of a force that points the other way.',
    fix: 'Force on a wire (motor effect): left-hand rule. Induced current (generator effect): right-hand rule.' },
  { Icon: Atom, title: 'Atomic and nuclear physics', color: '#0f4a9b', tag: 'Balancing decay', wrong: 'drops by 2', sym: 't½', short: 'Nuclear', right: 'Alpha decay lowers the mass number by 4 and the atomic number by 2, so U-238 becomes Th-234.', hi: 'by 4',
    answer: 'Uranium-238 emits an alpha particle, so its mass number drops by 2.',
    slip: 'Unbalanced decay equations, and half-life read from the wrong point on the graph.',
    fix: 'Alpha decay lowers the mass number by 4 and the atomic number by 2. Check both totals balance on each side.' },
];

const MATHS_LINKS = [
  { mark: 'kΩ → Ω', title: 'Prefixes and standard form', text: 'Milliamps and kilohms must become amps and ohms before they go into an equation. A wrong power of ten changes the answer a thousandfold.' },
  { mark: 'Δv ÷ Δt', title: 'A gradient that means something', text: 'On a velocity-time graph the gradient is the acceleration, with a unit. Calling it just “rise over run” loses the interpretation mark.' },
  { mark: 'mg sin θ', title: 'Resolving a vector', text: 'Forces on a slope and launch speeds must be split into components first. That is trigonometry, and it is where mechanics answers slip.' },
];

const LESSON = [
  { img: '/UpdatedImages/physics-lesson-shared-whiteboard-tablet.webp', alt: 'Tablet showing a circuit diagram on a shared online whiteboard, with a stylus', title: 'Diagrams on a shared whiteboard', text: 'Free-body diagrams, circuits and ray diagrams are drawn together, then your child draws the next one.' },
  { img: '/UpdatedImages/physics-practical-data-clipboard.webp', alt: 'Clipboard with a results table and a plotted graph beside a stopwatch', title: 'Real data for practical questions', text: 'Results tables and graphs from real experiments are worked through, so lab-style questions feel familiar.' },
  { img: '/UpdatedImages/physics-past-papers-marked.webp', alt: 'Stack of physics past paper booklets with a gold tick and a pencil', title: 'Past papers from the exact course', text: 'Questions come from your child’s own board and are marked against its mark scheme in the lesson.' },
  { img: '/UpdatedImages/physics-lesson-progress-note.webp', alt: 'Notebook with a short handwritten lesson note, a pen and a message card', title: 'A short note after each lesson', text: 'Parents see what was covered, what improved and what to practise before the next lesson.' },
];

const STEPS = [
  { title: 'Tell us the course', text: 'Send the grade or year, the physics course or board, and a recent test if you have one.' },
  { title: 'We match a physics tutor', text: 'A tutor who teaches that exact course each week, and maths too if you want one tutor.' },
  { title: 'First lesson and orientation', text: 'A free 15-minute orientation. The tutor checks where marks are going before setting a plan.' },
  { title: 'A weekly plan to the exam', text: 'Lessons follow a plan to the next test or exam, with a short update after each one.' },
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
.pal-redpen { text-decoration: underline wavy #c0392b; text-decoration-thickness: 1.5px; text-underline-offset: 5px; color: #9b2c22; }
@keyframes pal-field-flow { to { stroke-dashoffset: -20; } }
.pal-field path { animation: pal-field-flow 2.4s linear infinite; }
@media (prefers-reduced-motion: reduce) { .pal-wave-move, .pal-arrow, .pal-field path { animation: none; } }
`;

/* Why-support as three analogue gauges: each needle sits in the "marks lost" zone and sweeps up
   from zero when the section scrolls into view. All text is visible; swipe row on mobile. */
const GAUGE_NAMES = ['Maths', 'Wording', 'Course fit'];
const GAUGE_VALUES = [0.32, 0.48, 0.62];

function Gauge({ value, show }: { value: number; show: boolean }) {
  const a = (t: number) => Math.PI * (1 - t);
  const pt = (t: number, r: number) => [100 + r * Math.cos(a(t)), 100 - r * Math.sin(a(t))];
  const [zx, zy] = pt(0.4, 80);
  const angle = -90 + 180 * (show ? value : 0);
  return (
    <svg viewBox="0 0 200 118" className="block w-full max-w-[210px] mx-auto mb-1.5" aria-hidden="true">
      <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#eef2f7" strokeWidth="12" strokeLinecap="round" />
      <path d={`M20 100 A80 80 0 0 1 ${zx.toFixed(1)} ${zy.toFixed(1)}`} fill="none" stroke="#f3d9d4" strokeWidth="12" strokeLinecap="round" />
      {Array.from({ length: 11 }, (_, k) => {
        const [x1, y1] = pt(k / 10, 80); const [x2, y2] = pt(k / 10, k % 5 ? 72 : 68);
        return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#9fb0c8" strokeWidth={k % 5 ? 1.2 : 2} />;
      })}
      <text x="22" y="116" fontSize="9" fill="#9fb0c8" fontWeight="700">LOW</text>
      <text x="160" y="116" fontSize="9" fill="#9fb0c8" fontWeight="700">FULL</text>
      <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: '100px 100px', transition: 'transform 1.4s cubic-bezier(0.22,1,0.36,1)' }}>
        <line x1="100" y1="100" x2="100" y2="30" stroke="#0a1f3d" strokeWidth="3" strokeLinecap="round" />
      </g>
      <circle cx="100" cy="100" r="7" fill="#C7A24A" />
    </svg>
  );
}

function GaugeCards() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [slide, setSlide] = useState(0);
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget; const card = el.firstElementChild as HTMLElement | null;
    if (card) setSlide(Math.round(el.scrollLeft / (card.offsetWidth + 12)));
  };
  return (
    <div ref={ref}>
      <div onScroll={onScroll}
        className="flex md:grid md:grid-cols-3 gap-3 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-1 no-scrollbar">
        {REASONS.map((r, i) => (
          <div key={r.label} className="shrink-0 w-[84%] md:w-auto snap-center flex flex-col rounded-[18px] border border-[#e3e9f2] bg-white px-5 pt-5 pb-4 shadow-[0_10px_26px_rgba(10,31,61,0.05)]">
            <Gauge value={GAUGE_VALUES[i]} show={inView} />
            <p className="text-center text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8a96a8] mb-3">
              <span className="text-[#0a1f3d]">{GAUGE_NAMES[i]}</span> · marks lost here
            </p>
            <h3 className="text-[16px] md:text-[16.5px] font-extrabold text-[#0a1f3d] leading-snug mb-1.5 whitespace-nowrap overflow-hidden text-ellipsis">{r.label}</h3>
            <p className="flex-1 text-[13px] md:text-[13.5px] text-[#4a5a72] leading-relaxed">{r.text}</p>
            <p className="mt-3 pt-3 border-t border-[#eef2f7] text-[13px] text-[#0a1f3d] leading-snug min-h-[3.6em]">
              <span className="font-bold text-[#8a6a1f]">How lessons help: </span>{r.fix.replace(/^Fix: (.)/, (_m, c: string) => c.toUpperCase())}
            </p>
          </div>
        ))}
      </div>
      <div className="flex md:hidden justify-center gap-1.5 mt-3" aria-hidden="true">
        {REASONS.map((r, i) => <span key={r.label} className="h-1.5 rounded-full transition-all" style={{ width: i === slide ? 18 : 6, background: i === slide ? NAVY : '#cbd5e1' }} />)}
      </div>
    </div>
  );
}

/* Topics as a before-and-after slider: pick a topic; a split card shows the lost-mark answer
   (left, red pen) against the full-mark answer (right, navy). Drag the gold handle, or tap a
   side, to widen it. Stacked on mobile. Every topic is in the HTML; only the selected one shows. */
function SlipSlider() {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(50);
  const dragRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);

  const hl = (text: string, part: string, cls: string) => {
    const k = text.indexOf(part);
    if (k < 0) return text;
    return (<>{text.slice(0, k)}<span className={cls}>{part}</span>{text.slice(k + part.length)}</>);
  };
  const move = (clientX: number) => {
    const el = dragRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(72, Math.max(28, ((clientX - r.left) / r.width) * 100)));
  };
  useEffect(() => {
    const up = () => { dragging.current = false; };
    const mv = (e: PointerEvent) => { if (dragging.current) move(e.clientX); };
    window.addEventListener('pointerup', up); window.addEventListener('pointermove', mv);
    return () => { window.removeEventListener('pointerup', up); window.removeEventListener('pointermove', mv); };
  }, []);
  const pick = (i: number) => { setActive(i); setPos(50); };

  return (
    <div>
      <div role="tablist" aria-label="Physics topics"
        className="flex sm:flex-wrap sm:justify-center gap-2 overflow-x-auto sm:overflow-visible no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 mb-4">
        {TOPICS.map((tp, i) => {
          const on = i === active;
          return (
            <button key={tp.title} type="button" role="tab" aria-selected={on} aria-controls={`pal-slip-${i}`} onClick={() => pick(i)}
              className={`flex-shrink-0 inline-flex items-center gap-2 h-10 px-4 rounded-full border text-[13px] font-bold transition-colors ${on ? 'bg-[#0a1f3d] border-[#0a1f3d] text-white' : 'bg-white border-[#e3e9f2] text-[#0a1f3d] hover:border-[#0f4a9b]/40'}`}>
              <span className="font-serif text-[15px] text-[#C7A24A]">{tp.sym}</span>{tp.short}
            </button>
          );
        })}
      </div>

      {TOPICS.map((tp, i) => (
        <article key={tp.title} id={`pal-slip-${i}`} role="tabpanel" hidden={i !== active}
          className="max-w-[880px] mx-auto rounded-[22px] overflow-hidden shadow-[0_18px_40px_rgba(10,31,61,0.12)] bg-white">
          <div className="flex items-center justify-between px-5 sm:px-7 py-2.5 border-b border-[#eef2f7]">
            <h3 className="text-[14.5px] sm:text-[15.5px] font-extrabold text-[#0a1f3d]">{tp.title}</h3>
            <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a96a8]">{tp.tag}</span>
          </div>
          <div ref={i === active ? dragRef : undefined} className="relative flex flex-col sm:flex-row sm:min-h-[230px] select-none">
            {/* lost marks */}
            <div onClick={() => setPos(68)} className="cursor-pointer bg-white px-5 sm:px-7 pt-5 pb-6 sm:py-6 transition-[flex-basis] duration-200 ease-out"
              style={{ flexBasis: `${pos}%` }}>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c0392b]/30 bg-white text-[#c0392b] px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.13em] mb-3">✗ Marks lost</span>
              <p className="font-serif text-[15.5px] sm:text-[18.5px] leading-[1.5] sm:leading-[1.6] text-[#1f2f47]">{hl(tp.answer, tp.wrong, tp.wrong.length <= 14 ? 'pal-redpen whitespace-nowrap' : 'pal-redpen')}</p>
              <p className="mt-2 sm:mt-3 text-[12px] sm:text-[13px] leading-snug sm:leading-relaxed text-[#4a5a72]">{tp.slip}</p>
            </div>
            {/* full marks */}
            <div onClick={() => setPos(32)} className="cursor-pointer bg-[#0a1f3d] px-5 sm:px-7 pt-6 pb-5 sm:py-6 transition-[flex-basis] duration-200 ease-out"
              style={{ flexBasis: `${100 - pos}%` }}>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f0c96a]/15 text-[#f0c96a] px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.13em] mb-3">✓ Full marks</span>
              <p className="font-serif text-[15.5px] sm:text-[18.5px] leading-[1.5] sm:leading-[1.6] text-white">{hl(tp.right, tp.hi, 'text-[#f0c96a] font-bold')}</p>
              <p className="mt-2 sm:mt-3 text-[12px] sm:text-[13px] leading-snug sm:leading-relaxed text-blue-100/75">{tp.fix}</p>
            </div>
            {/* divider and handle */}
            <div aria-hidden="true" className="hidden sm:block absolute top-0 bottom-0 w-[3px] bg-[#C7A24A] pointer-events-none transition-[left] duration-200 ease-out" style={{ left: `calc(${pos}% - 1.5px)` }} />
            <button type="button" aria-label="Drag to compare the two answers"
              onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); }}
              onKeyDown={(e) => { if (e.key === 'ArrowLeft') setPos((p) => Math.max(28, p - 6)); if (e.key === 'ArrowRight') setPos((p) => Math.min(72, p + 6)); }}
              className="hidden sm:flex absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#C7A24A] text-[#0a1f3d] font-extrabold items-center justify-center shadow-[0_6px_16px_rgba(0,0,0,0.25)] cursor-ew-resize touch-none transition-[left] duration-200 ease-out"
              style={{ left: `${pos}%` }}>⇆</button>
            {/* mobile seam */}
            <span aria-hidden="true" className="sm:hidden absolute left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#C7A24A] text-[#0a1f3d] font-extrabold flex items-center justify-center shadow-md pointer-events-none"
              style={{ top: 'calc(50% - 18px)' }}>⇅</span>
          </div>
        </article>
      ))}
      <p className="mt-3 text-center text-[12px] text-[#8a96a8]"><span className="hidden sm:inline">Drag the gold handle, or tap either side. </span>One slip tutors look for first in each topic.</p>
    </div>
  );
}

/* Process steps on an oscilloscope trace: one smooth wave with a numbered marker on each of its
   four peaks. The trace fills gold peak by peak as the steps advance; the current marker and card
   turn brand blue. Tapping a marker or card selects that step. */
type Scope = { W: number; H: number; x0: number; x1: number; base: number; amp: number; r: number; font: number; top: number };
const SCOPE_D: Scope = { W: 900, H: 84, x0: 30, x1: 870, base: 70, amp: 40, r: 14, font: 14, top: 30 };
const SCOPE_M: Scope = { W: 400, H: 92, x0: 16, x1: 384, base: 78, amp: 50, r: 15, font: 14, top: 28 };
/* fraction 0..1 along the trace; peaks sit at 1/8, 3/8, 5/8, 7/8 */
const SCOPE_PEAKS = [0.125, 0.375, 0.625, 0.875];
const sx = (c: Scope, f: number) => c.x0 + (c.x1 - c.x0) * f;
const sy = (c: Scope, f: number) => c.base - c.amp * Math.sin(Math.PI * 4 * f) ** 2;
const scopePath = (c: Scope, fEnd: number) => {
  let d = `M${c.x0} ${c.base}`;
  for (let f = 0; f <= fEnd + 1e-9; f += 0.005) d += ` L${sx(c, f).toFixed(1)} ${sy(c, f).toFixed(1)}`;
  return d;
};

function ScopeSvg({ c, f, active, pick, className }: { c: Scope; f: number; active: number; pick: (i: number) => void; className: string }) {
  const id = c === SCOPE_D ? 'd' : 'm';
  return (
    <svg viewBox={`0 0 ${c.W} ${c.H}`} className={className} role="img" aria-label="Signal trace with four peaks, one for each step">
      <defs>
        <pattern id={`pal-scope-grid-${id}`} width="30" height="21" patternUnits="userSpaceOnUse"><path d="M30 0H0V21" fill="none" stroke="rgba(15,74,155,0.07)" /></pattern>
      </defs>
      <rect width={c.W} height={c.H} fill={`url(#pal-scope-grid-${id})`} />
      <line x1={c.x0 - 10} y1={c.base} x2={c.x1 + 10} y2={c.base} stroke="#cfd8e6" />
      <path d={scopePath(c, 1)} fill="none" stroke="#cfd8e6" strokeWidth="2.5" />
      <path d={scopePath(c, f)} fill="none" stroke="#C7A24A" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx={sx(c, f)} cy={sy(c, f)} r="5" fill="#f0c96a" style={{ filter: 'drop-shadow(0 0 5px rgba(240,201,106,0.9))' }} />
      {SCOPE_PEAKS.map((pf, i) => {
        const on = i === active; const done = i < active; const x = sx(c, pf);
        return (
          <g key={pf} onClick={() => pick(i)} style={{ cursor: 'pointer' }}>
            <circle cx={x} cy={c.top} r={c.r + 8} fill="transparent" />
            <circle cx={x} cy={c.top} r={on ? c.r + 3 : c.r} fill={on ? '#0f4a9b' : done ? '#fdf6e3' : '#fff'} stroke={on || done ? '#C7A24A' : '#0f4a9b'} strokeWidth="2.5" />
            <text x={x} y={c.top + c.font * 0.36} textAnchor="middle" fontSize={c.font} fontWeight="800" fill={on ? '#fde68a' : '#0f4a9b'}>{i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}

function ScopeSteps() {
  const [active, setActive] = useState(0);
  const [pausedUntil, setPausedUntil] = useState(0);
  const [f, setF] = useState(SCOPE_PEAKS[0]);
  const fRef = useRef(SCOPE_PEAKS[0]);

  useEffect(() => {
    const to = SCOPE_PEAKS[active];
    const from = to < fRef.current ? 0 : fRef.current;
    const start = performance.now(); const dur = 700; let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      const v = from + (to - from) * (1 - Math.pow(1 - k, 3));
      fRef.current = v; setF(v);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  useEffect(() => {
    const wait = Math.max(2600, pausedUntil - Date.now());
    const t = window.setTimeout(() => setActive((x) => (x + 1) % STEPS.length), wait);
    return () => window.clearTimeout(t);
  }, [active, pausedUntil]);
  const pick = (i: number) => { setActive(i); setPausedUntil(Date.now() + 8000); };

  return (
    <div className="rounded-[22px] bg-white border border-[#e3e9f2] shadow-[0_14px_34px_rgba(10,31,61,0.07)] px-3 sm:px-4 pt-3 pb-3 sm:pb-4">
      <ScopeSvg c={SCOPE_D} f={f} active={active} pick={pick} className="hidden sm:block w-full h-auto overflow-visible" />
      <ScopeSvg c={SCOPE_M} f={f} active={active} pick={pick} className="sm:hidden w-full h-auto overflow-visible" />
      <ol className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mt-2">
        {STEPS.map((st, i) => {
          const on = i === active;
          return (
            <li key={st.title} onClick={() => pick(i)}
              className={`cursor-pointer rounded-2xl border px-3 py-3 sm:p-4 transition-colors duration-300 ${on ? 'bg-[#0f4a9b] border-[#0f4a9b]' : 'bg-[#f7f9fc] border-[#eef2f7] hover:border-[#0f4a9b]/30'}`}>
              <span className={`text-[10.5px] font-extrabold uppercase tracking-[0.12em] ${on ? 'text-[#fde68a]' : 'text-[#8a6a1f]'}`}>Step {i + 1}</span>
              <h3 className={`text-[13.5px] sm:text-[15px] font-extrabold leading-tight mt-1 mb-1 ${on ? 'text-white' : 'text-[#0a1f3d]'}`}>{st.title}</h3>
              <p className={`text-[11.5px] sm:text-[12.5px] leading-snug sm:leading-relaxed ${on ? 'text-blue-100/85' : 'text-[#4a5a72]'}`}>{st.text}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* Courses as a projectile launch: a ball is fired along a parabolic arc with four course
   checkpoints. The ball flies to the selected checkpoint and the arc fills gold behind it.
   Four course cards sit underneath, all visible; the current one turns navy. */
const ARC_SHORT = ['IGCSE', 'A-LEVEL', 'IB', 'AP'];
const CARD_TITLE = ['IGCSE & GCSE', 'A-Level Physics', 'IB Physics', 'American & AP'];
const CARD_CTA = ['IGCSE in Al Ain', 'A-Level in Al Ain', 'IB in Al Ain', 'AP support'];
const ARC_T = [0.2, 0.4, 0.6, 0.8];

type Arc = { W: number; H: number; x0: number; x2: number; base: number; ctrlY: number; font: number; r: number };
const ARC_DESK: Arc = { W: 1040, H: 250, x0: 60, x2: 980, base: 222, ctrlY: -120, font: 12, r: 12 };
const ARC_MOB: Arc = { W: 400, H: 205, x0: 26, x2: 374, base: 182, ctrlY: -70, font: 13, r: 13 };

const arcPt = (a: Arc, t: number) => {
  const mx = (a.x0 + a.x2) / 2;
  return {
    x: (1 - t) ** 2 * a.x0 + 2 * (1 - t) * t * mx + t * t * a.x2,
    y: (1 - t) ** 2 * a.base + 2 * (1 - t) * t * a.ctrlY + t * t * a.base,
  };
};
/* first part of the curve, from launch to t (de Casteljau split) */
const arcPart = (a: Arc, t: number) => {
  const mx = (a.x0 + a.x2) / 2;
  const q = { x: a.x0 + (mx - a.x0) * t, y: a.base + (a.ctrlY - a.base) * t };
  const b = arcPt(a, t);
  return `M${a.x0} ${a.base} Q${q.x.toFixed(1)} ${q.y.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
};

function ArcSvg({ a, t, active, pick, className }: { a: Arc; t: number; active: number; pick: (i: number) => void; className: string }) {
  const mx = (a.x0 + a.x2) / 2;
  const full = `M${a.x0} ${a.base} Q${mx} ${a.ctrlY} ${a.x2} ${a.base}`;
  const ball = arcPt(a, t);
  const id = a === ARC_DESK ? 'd' : 'm';
  return (
    <svg viewBox={`0 0 ${a.W} ${a.H}`} className={className} role="img" aria-label="Projectile arc with four course checkpoints: IGCSE, A-Level, IB and AP">
      <defs>
        <pattern id={`pal-arc-grid-${id}`} width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(15,74,155,0.06)" /></pattern>
        <linearGradient id={`pal-arc-trail-${id}`} x1="0" x2="1"><stop offset="0" stopColor="#C7A24A" stopOpacity="0.25" /><stop offset="1" stopColor="#C7A24A" /></linearGradient>
      </defs>
      <rect width={a.W} height={a.H} fill={`url(#pal-arc-grid-${id})`} />
      <line x1={a.x0 - 20} y1={a.base} x2={a.x2 + 20} y2={a.base} stroke="#0a1f3d" strokeOpacity="0.22" strokeWidth="2" />
      <path d={full} fill="none" stroke="#cfd8e6" strokeWidth="2" strokeDasharray="5 7" />
      <path d={arcPart(a, t)} fill="none" stroke={`url(#pal-arc-trail-${id})`} strokeWidth="3.5" strokeLinecap="round" />
      {/* launcher */}
      <g transform={`translate(${a.x0} ${a.base}) rotate(-50)`}><rect x="-6" y="-8" width={a === ARC_DESK ? 48 : 34} height="16" rx="4" fill="#0a1f3d" /></g>
      <circle cx={a.x0} cy={a.base} r="11" fill="#0a1f3d" />
      {ARC_T.map((ct, i) => {
        const p = arcPt(a, ct); const on = i === active; const passed = i < active;
        return (
          <g key={ct} onClick={() => pick(i)} style={{ cursor: 'pointer' }}>
            <line x1={p.x} y1={p.y} x2={p.x} y2={a.base} stroke="#0a1f3d" strokeOpacity="0.12" strokeDasharray="3 4" />
            <circle cx={p.x} cy={p.y} r={a.r + 10} fill="transparent" />
            <circle cx={p.x} cy={p.y} r={on ? a.r + 1 : a.r - 1} fill={on ? '#0f4a9b' : passed ? '#fdf6e3' : '#fff'} stroke={on || passed ? '#C7A24A' : '#0f4a9b'} strokeWidth="2.5" />
            <text x={p.x} y={p.y + a.font * 0.36} textAnchor="middle" fontSize={a.font - 2} fontWeight="800" fill={on ? '#fde68a' : '#0f4a9b'}>{i + 1}</text>
            <text x={p.x} y={p.y - a.r - 10} textAnchor="middle" fontSize={a.font} fontWeight="800" letterSpacing="1" fill="#0a1f3d">{ARC_SHORT[i]}</text>
          </g>
        );
      })}
      <circle cx={ball.x} cy={ball.y} r={a === ARC_DESK ? 9 : 8} fill="#f0c96a" stroke="#a8832f" strokeWidth="2" style={{ filter: 'drop-shadow(0 0 6px rgba(240,201,106,0.9))' }} />
      {a === ARC_DESK && (
        <g fontFamily="Georgia, serif" fontStyle="italic" fontSize="15" fill="#8a96a8">
          <text x="110" y="40">θ = 45°</text><text x="850" y="40">v² = u² + 2as</text>
        </g>
      )}
    </svg>
  );
}

function CourseLaunch() {
  const [active, setActive] = useState(0);
  const [t, setT] = useState(ARC_T[0]);
  const [pausedUntil, setPausedUntil] = useState(0);
  const tRef = useRef(ARC_T[0]);

  // fly the ball to the active checkpoint (relaunch from the ground when going back)
  useEffect(() => {
    const from = ARC_T[active] < tRef.current ? 0 : tRef.current;
    const to = ARC_T[active];
    const start = performance.now(); const dur = 550;
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      const v = from + (to - from) * e;
      tRef.current = v; setT(v);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  useEffect(() => {
    const wait = Math.max(2200, pausedUntil - Date.now());
    const id = window.setTimeout(() => setActive((x) => (x + 1) % COURSES.length), wait);
    return () => window.clearTimeout(id);
  }, [active, pausedUntil]);
  const pick = (i: number) => { setActive(i); setPausedUntil(Date.now() + 10000); };

  return (
    <div className="rounded-[22px] bg-white border border-[#e3e9f2] shadow-[0_16px_36px_rgba(10,31,61,0.08)] px-3 sm:px-4 pt-2 pb-3 sm:pb-4">
      <ArcSvg a={ARC_DESK} t={t} active={active} pick={pick} className="hidden sm:block w-full h-auto" />
      <ArcSvg a={ARC_MOB} t={t} active={active} pick={pick} className="sm:hidden w-full h-auto" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mt-1">
        {COURSES.map((c, i) => {
          const on = i === active;
          return (
            <div key={c.key} onClick={() => pick(i)}
              className={`cursor-pointer rounded-2xl border px-3 py-3 sm:px-4 sm:py-3.5 flex flex-col transition-all duration-300 ${on ? 'bg-[#0f4a9b] border-[#0f4a9b] shadow-[0_12px_26px_rgba(15,74,155,0.3)]' : 'bg-[#f7f9fc] border-[#eef2f7] hover:border-[#0f4a9b]/30'}`}>
              <span className={`text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.13em] ${on ? 'text-[#f0c96a]' : 'text-[#8a6a1f]'}`}>{c.band}</span>
              <h3 className={`text-[14px] sm:text-[15.5px] font-extrabold leading-tight mt-0.5 mb-1 ${on ? 'text-white' : 'text-[#0a1f3d]'}`}>{CARD_TITLE[i]}</h3>
              <p className={`flex-1 text-[11.5px] sm:text-[12.5px] leading-snug ${on ? 'text-blue-100/80' : 'text-[#4a5a72]'}`}>{c.short}</p>
              <a href={c.link.href} onClick={(e) => e.stopPropagation()} className={`mt-2 text-[12px] sm:text-[12.5px] font-bold underline underline-offset-2 ${on ? 'text-[#fde68a]' : 'text-[#0f4a9b]'}`}>{CARD_CTA[i]}</a>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* Small drawings for the physics-and-maths cards */
function MathsDiagram({ i }: { i: number }) {
  const head = (id: string, c: string) => (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill={c} /></marker>
  );
  if (i === 0) return (
    <svg viewBox="0 0 300 132" className="block w-full h-[120px] sm:h-[132px] bg-[#f4f7fc]" aria-hidden="true">
      <defs>{head('pal-mh0', '#0f4a9b')}</defs>
      <g fontFamily="Inter, system-ui" fontWeight="800" textAnchor="middle">
        <rect x="22" y="44" width="78" height="44" rx="10" fill="#fff" stroke="#c9d3e1" /><text x="61" y="72" fontSize="18" fill="#0a1f3d">4.7 kΩ</text>
        <path d="M108 66 H186" stroke="#0f4a9b" strokeWidth="2.5" markerEnd="url(#pal-mh0)" className="pal-convert" />
        <text x="147" y="56" fontSize="12" fill="#8a6a1f">× 10³</text>
        <rect x="196" y="44" width="84" height="44" rx="10" fill="#0f4a9b" /><text x="238" y="72" fontSize="18" fill="#fff">4700 Ω</text>
        <text x="150" y="112" fontSize="10.5" fill="#8a96a8" letterSpacing="1">CONVERT BEFORE YOU SUBSTITUTE</text>
      </g>
    </svg>
  );
  if (i === 1) return (
    <svg viewBox="0 0 300 132" className="block w-full h-[120px] sm:h-[132px] bg-[#f4f7fc]" aria-hidden="true">
      <g stroke="#9fb0c8" strokeWidth="1.5"><line x1="40" y1="112" x2="270" y2="112" /><line x1="40" y1="112" x2="40" y2="14" /></g>
      <line x1="40" y1="104" x2="250" y2="24" stroke="#0f4a9b" strokeWidth="3" />
      <path d="M95 83 H200 V43" fill="rgba(199,162,74,0.12)" stroke="#C7A24A" strokeWidth="2" />
      <g fontFamily="Inter, system-ui" fontWeight="800" fontSize="11" fill="#8a6a1f"><text x="140" y="98">Δt</text><text x="206" y="68">Δv</text></g>
      <g fontFamily="Inter, system-ui" fontSize="9.5" fontWeight="700" fill="#8a96a8"><text x="232" y="126">t / s</text><text x="26" y="20">v</text></g>
    </svg>
  );
  return (
    <svg viewBox="0 0 300 132" className="block w-full h-[120px] sm:h-[132px] bg-[#f4f7fc]" aria-hidden="true">
      <defs>{head('pal-mh2a', '#0a1f3d')}{head('pal-mh2b', '#C7A24A')}</defs>
      <path d="M30 116 L270 116 L270 26 Z" fill="#e8eef8" stroke="#9fb0c8" />
      <g transform="translate(168 70) rotate(-20.6)"><rect x="-18" y="-18" width="36" height="22" rx="4" fill="#0f4a9b" /></g>
      <line x1="168" y1="66" x2="168" y2="116" stroke="#0a1f3d" strokeWidth="2.5" markerEnd="url(#pal-mh2a)" />
      <line x1="168" y1="66" x2="126" y2="82" stroke="#C7A24A" strokeWidth="2.5" markerEnd="url(#pal-mh2b)" />
      <g fontFamily="Georgia, serif" fontStyle="italic" fontSize="12"><text x="174" y="104" fill="#0a1f3d">mg</text><text x="66" y="80" fill="#8a6a1f">mg sin θ</text></g>
      <text x="246" y="110" fontFamily="Georgia, serif" fontStyle="italic" fontSize="12" fill="#4a5a72">θ</text>
    </svg>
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
            intro="Three meters we check in the first lesson. Most students read high on one and low on another."
          />
          <GaugeCards />
        </div>
      </section>

      {/* ── 03 COURSES ── */}
      <section className="py-6 sm:py-10 bg-[#f4f7fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Choose the course"
            title={<>Physics courses we teach <span style={{ color: NAVY }}>for Al Ain students</span></>}
            intro="Each course is a checkpoint on the same trajectory, from Year 10 to Grade 12. Tap one to see what lessons cover."
          />
          <CourseLaunch />
        </div>
      </section>

      {/* ── 04 TOPICS ── */}
      <section className="py-6 sm:py-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Topic by topic"
            title={<>Six topic areas, and <span style={{ color: NAVY }}>the slip each one invites</span></>}
            intro="Turn a lost-mark answer into a full-mark answer. Pick a topic to see the slip and the fix side by side."
          />
          <SlipSlider />
        </div>
      </section>

      {/* ── 05 PHYSICS AND MATHS ── */}
      <section className="relative overflow-hidden py-8 sm:py-12" style={{ background: 'linear-gradient(135deg,#1e5bb3 0%,#0f4a9b 55%,#0a3a79 100%)' }}>
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            dark
            eyebrow="Physics and maths together"
            title={<>Where physics marks <span style={GOLD_TEXT}>depend on maths</span></>}
            intro={<>Many Al Ain families ask for one tutor for both subjects. Where the levels match, that is possible, and it helps most here. Our <a href="/maths-tutor-al-ain" className="text-[#fde68a] font-semibold underline">maths tutoring in Al Ain</a> covers the same courses.</>}
          />
          <div className="flex md:grid md:grid-cols-3 gap-3 md:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-1 no-scrollbar">
            {MATHS_LINKS.map((m, i) => (
              <div key={m.title} className="shrink-0 w-[82%] md:w-auto snap-center flex flex-col rounded-[18px] bg-white overflow-hidden shadow-[0_16px_36px_rgba(5,25,60,0.25)]">
                <MathsDiagram i={i} />
                <div className="px-[18px] pt-4 pb-[18px]">
                  <span className="font-serif italic text-[15px] text-[#8a6a1f]">{m.mark}</span>
                  <h3 className="text-[16px] font-extrabold text-[#0a1f3d] mt-1 mb-1.5">{m.title}</h3>
                  <p className="text-[13px] text-[#4a5a72] leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-[12.5px] text-blue-100/85 mt-4 sm:mt-5">
            More on graphs: <a href="/blogs/what-does-gradient-mean-maths-physics" className="text-[#fde68a] underline">what the gradient means in physics</a> and <a href="/blogs/how-to-draw-line-of-best-fit" className="text-[#fde68a] underline">how to draw a line of best fit</a>.
          </p>
        </div>
      </section>

      {/* ── 06 ONLINE LESSONS ── */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Inside a lesson"
            title={<>How online physics lessons <span style={{ color: NAVY }}>work from Al Ain</span></>}
            intro="Ustaad teaches online only, so the full hour goes on teaching, with the same tutor each week."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-4 sm:gap-5">
            {LESSON.map(({ img, alt, title, text }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45, delay: i * 0.08 }}
                className="group flex flex-col items-center text-center">
                <div className="relative w-full aspect-square max-w-[104px] sm:max-w-[190px] mb-1 sm:mb-3">
                  <span aria-hidden="true" className="absolute inset-x-[14%] bottom-[6%] h-[18%] rounded-[50%] bg-[#0f4a9b]/10 blur-md transition-all group-hover:bg-[#0f4a9b]/20" />
                  <img src={img} alt={alt} width={480} height={480} loading="lazy" decoding="async"
                    className="relative w-full h-full object-contain transition-transform duration-300 group-hover:-translate-y-1.5" />
                </div>
                <h3 className="text-[13.5px] sm:text-[16px] font-extrabold text-[#0a1f3d] leading-tight sm:leading-snug mb-1">{title}</h3>
                <p className="text-[11.5px] sm:text-[13.5px] text-[#4a5a72] leading-snug sm:leading-relaxed max-w-[240px]">{text}</p>
              </motion.div>
            ))}
          </div>
          <p className="hidden sm:block mt-5 text-[13.5px] text-[#4a5a72] leading-relaxed text-center max-w-3xl mx-auto">
            One-to-one lessons move at your child’s pace: a topic that clicks is not repeated, and one that does not gets another approach. If your child loses marks on describe-and-explain questions, our guide to <a href="/blogs/command-words-igcse-a-level-exams" className={linkCls}>command words in IGCSE and A-Level exams</a> shows what each one asks for.
          </p>
        </div>
      </section>

      {/* ── 07 PROCESS ── */}
      <section className="py-6 sm:py-10 bg-[#f4f7fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Getting started" title={<>From first message to <span style={{ color: NAVY }}>a weekly physics lesson</span></>} intro="Four peaks on one signal, from your first message to a steady weekly lesson." />
          <ScopeSteps />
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
