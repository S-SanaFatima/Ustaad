import { useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'motion/react';
import { ChevronDown, MessageCircle, CheckCircle2, Eye, CircleDot, PenLine, Laptop, Calculator, BookOpen, Video } from 'lucide-react';
import { Layout, StatsBar } from './shared';
import SEOHead from './shared/SEOHead';
import { breadcrumbSchema, faqSchema } from './shared/schemas';

/*
 * Chemistry Tutor Al Ain — landing page.
 * Primary keyword: "chemistry tutor Al Ain".
 * Secondary: chemistry tuition in Al Ain, private / online chemistry tutor Al Ain, chemistry home tuition
 * Al Ain (answered honestly: lessons are online, at home), chemistry classes Al Ain, IGCSE / GCSE /
 * A-Level / IB chemistry tutor Al Ain.
 *
 * How this page differs from the other chemistry pages:
 * - /chemistry-tutor-dubai: diagnostic animation, equation balancer, IGCSE to A-Level bridge, term timeline.
 * - /chemistry-tutor-abu-dhabi: school list, comparison table, gap checklist.
 * - /chemistry: the UAE-wide subject hub.
 * - This page is built around the three levels chemistry is learned at (what you see, what the particles
 *   do, how it is written), periodic-table style topic tiles, one mole question worked rung by rung,
 *   a lab-notebook lesson plan and the questions to ask any chemistry tutor.
 *
 * Schema: BreadcrumbList, Service (areaServed Al Ain, provider = the Ustaad organisation) and FAQPage.
 * No LocalBusiness, address, rating or review: Ustaad teaches online and has no office in Al Ain.
 */

const URL_PATH = '/chemistry-tutor-al-ain';
const BOOKING = '/contact#form';
const WA_URL = 'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%27m%20in%20Al%20Ain%20and%20looking%20for%20a%20chemistry%20tutor.%20My%20child%27s%20year%20or%20grade%20and%20chemistry%20course%20are%3A%20';
const HERO_IMG = '/UpdatedImages/chemistry-tutor-al-ain-online-lesson.webp';
const PRACTICE_IMG = '/UpdatedImages/chemistry-mole-practice-model-kit.webp';

const TITLE = 'Chemistry Tutor Al Ain | Personalised Chemistry Tuition';
const DESCRIPTION = 'Chemistry tutor in Al Ain for IGCSE, GCSE, A-Level, IB and AP: personalised online 1-to-1 lessons on moles, bonding and organic. Free 15-min orientation.';

const NAVY = '#0f4a9b';
const INK = '#0a1f3d';
const GOLD = 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)';
const GOLD_TEXT = { background: 'linear-gradient(92deg,#f0c96a 0%,#fde68a 50%,#C7A24A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' } as const;
const linkCls = 'text-[#0f4a9b] font-semibold underline decoration-[#0f4a9b]/30 underline-offset-2 hover:decoration-[#0f4a9b]';

/* ── Content ─────────────────────────────────────────────────────────── */

type Level = { see: string; particles: string; written: string };
const EXAMPLES: { key: string; name: string; eq: ReactNode; levels: Level; stuck: string }[] = [
  {
    key: 'methane', name: 'Burning methane',
    eq: <>CH₄(g) + 2O₂(g) = CO₂(g) + 2H₂O(l)</>,
    levels: {
      see: 'A blue gas flame on a Bunsen burner gives out heat, and the beaker held above it fogs with water droplets.',
      particles: 'Each methane molecule meets two oxygen molecules. Bonds break, the atoms regroup, and one carbon dioxide and two water molecules form.',
      written: 'The balanced equation, with state symbols, says the same thing in one line. The 2 in front of O₂ counts molecules; the 2 in H₂O counts atoms.',
    },
    stuck: 'Students who only memorise the equation cannot explain why the beaker fogs or why the big numbers are needed.',
  },
  {
    key: 'salt', name: 'Salt dissolving',
    eq: <>NaCl(s) = Na⁺(aq) + Cl⁻(aq)</>,
    levels: {
      see: 'White crystals stirred into water disappear, and the clear liquid now conducts electricity.',
      particles: 'Water molecules surround the ions and pull the lattice apart. Sodium and chloride ions spread out and are free to move.',
      written: 'The (s) and (aq) symbols and the charges carry the whole story. No new substance is made, so no ion is lost or gained.',
    },
    stuck: 'A common answer says the salt “melts” in water. Picturing the ions leaving the lattice corrects it.',
  },
  {
    key: 'rust', name: 'Iron rusting',
    eq: <>4Fe + 3O₂ + 6H₂O = 4Fe(OH)₃</>,
    levels: {
      see: 'A nail left in damp air turns orange-brown and flaky over a few days. A nail kept in dry air or boiled water does not.',
      particles: 'Iron atoms lose electrons and become iron ions, while oxygen and water take part in the reaction at the surface.',
      written: 'Count each element on both sides: 4 iron, 12 oxygen and 12 hydrogen. The equation explains why both air and water are needed.',
    },
    stuck: 'Students often forget water is a reactant, then cannot explain the classic three-test-tube rusting experiment.',
  },
];

const LEVEL_META = [
  { key: 'see' as const, label: 'What you see', sub: 'Observations in the lab', Icon: Eye },
  { key: 'particles' as const, label: 'What the particles do', sub: 'Atoms, ions and molecules', Icon: CircleDot },
  { key: 'written' as const, label: 'How it is written', sub: 'Symbols and equations', Icon: PenLine },
];

type Tile = { sym: string; num: number; name: string; color: string; learn: string; example: ReactNode; slip: string };
const TILES: Tile[] = [
  { sym: 'Re', num: 1, name: 'Reactions and equations', color: '#0f4a9b',
    learn: 'Word equations into symbol equations, balancing, state symbols and ionic equations, plus spotting the reaction type: neutralisation, displacement, redox or thermal decomposition.',
    example: <>Aluminium burning in oxygen: 4Al + 3O₂ = 2Al₂O₃. Balance the oxygen first, then the aluminium.</>,
    slip: 'Changing a small number inside a formula to make an equation balance, which turns it into a different substance.' },
  { sym: 'At', num: 2, name: 'Atomic structure and the periodic table', color: '#0d9488',
    learn: 'Protons, neutrons and electrons, isotopes and relative atomic mass, electron configuration, and why elements in the same group behave alike.',
    example: <>Group 1 metals react more vigorously going down the group: the outer electron is further from the nucleus, so it is lost more easily.</>,
    slip: 'Stating the trend without the reason, when the mark scheme rewards distance from the nucleus and shielding.' },
  { sym: 'Bo', num: 3, name: 'Bonding and structure', color: '#7c3aed',
    learn: 'Ionic, covalent and metallic bonding, giant and simple structures, intermolecular forces and how structure explains melting point and conductivity.',
    example: <>Diamond melts at a very high temperature because strong covalent bonds must break. Carbon dioxide is a gas because only weak forces between molecules are overcome.</>,
    slip: 'Writing that covalent bonds break when a simple molecular substance melts or boils.' },
  { sym: 'Mo', num: 4, name: 'The mole and stoichiometry', color: '#C7A24A',
    learn: 'Relative formula mass, moles from mass, gas volume and concentration, reacting ratios, limiting reagents, percentage yield and empirical formulae.',
    example: <>Moles = mass ÷ M<sub>r</sub>. Then use the ratio from the balanced equation before turning moles back into grams.</>,
    slip: 'Skipping the ratio step and carrying moles of one substance straight into the mass of another.' },
  { sym: 'Or', num: 5, name: 'Organic and inorganic chemistry', color: '#dc2626',
    learn: 'Homologous series, naming and isomers, alkanes, alkenes, alcohols and acids, then halogens, transition metals and tests for ions on the inorganic side.',
    example: <>Propan-1-ol, oxidised by acidified potassium dichromate, gives propanal and then propanoic acid under reflux.</>,
    slip: 'Numbering the carbon chain from the wrong end, so the name and the structure no longer match.' },
  { sym: 'Ph', num: 6, name: 'Physical chemistry', color: '#2563eb',
    learn: 'Energy changes and enthalpy, rates and collision theory, equilibrium and Le Chatelier, electrolysis, and acids, bases and pH.',
    example: <>A higher temperature speeds up a reaction mainly because more collisions have at least the activation energy, not only because there are more collisions.</>,
    slip: 'Giving “particles move faster” as the full answer and missing the activation energy mark.' },
];

const LADDER = [
  { step: 'Find the moles you know', work: <>8.0 g of CH₄ ÷ 16.0 g/mol = <b>0.50 mol</b></>, watch: 'Use M<sub>r</sub> for the whole formula: 12.0 + (4 × 1.0) = 16.0.' },
  { step: 'Read the ratio', work: <>CH₄ + 2O₂ = CO₂ + 2H₂O, so 1 mol CH₄ gives <b>1 mol CO₂</b></>, watch: 'The ratio comes from the balanced equation, not from the masses.' },
  { step: 'Moles of what you want', work: <>0.50 mol CH₄ gives <b>0.50 mol CO₂</b></>, watch: 'If the ratio were 1:2, this line is where the answer doubles.' },
  { step: 'Back to grams', work: <>0.50 mol × 44.0 g/mol = <b>22 g of CO₂</b></>, watch: 'Give units, and match the significant figures to the data in the question.' },
];

const LEVELS = [
  { band: 'Year 7–9 · Grade 6–8', title: 'Lower secondary science', boards: 'KS3 science, MYP Sciences and middle-school science', focus: 'Particles, elements and compounds, simple reactions and a first look at the periodic table.', link: { href: '/ib-tutor-al-ain', text: 'MYP support in Al Ain' } },
  { band: 'Year 10–11', title: 'IGCSE and GCSE Chemistry', boards: 'Cambridge IGCSE 0620, Edexcel International GCSE 4CH1, and GCSE with AQA, Edexcel or OCR (Combined and Triple)', focus: 'Quantitative chemistry, electrolysis and organic basics, plus practical skills. Cambridge 0620 tests these in a separate practical paper (Paper 5 or Paper 6), while Edexcel, AQA and OCR test them inside the written papers.', link: { href: '/igcse-tutor-al-ain', text: 'IGCSE tutor in Al Ain' }, link2: { href: '/gcse-tutor-al-ain', text: 'GCSE tutor in Al Ain' } },
  { band: 'Year 12–13', title: 'A-Level Chemistry', boards: 'Cambridge 9701, Edexcel International A Level, AQA 7405 and OCR A', focus: 'Energetics, equilibria, organic mechanisms and synthesis routes, and the multi-step calculations behind them.', link: { href: '/a-level-tutor-al-ain', text: 'A-Level tutor in Al Ain' } },
  { band: 'Diploma', title: 'IB DP Chemistry, SL and HL', boards: 'The current DP course, organised around Structure and Reactivity', focus: 'Linking the two themes, data-based questions, HL extension content and advice on the Internal Assessment.', link: { href: '/ib-tutor-al-ain', text: 'IB tutor in Al Ain' } },
  { band: 'Grade 9–12', title: 'American curriculum and AP Chemistry', boards: 'High school chemistry and AP Chemistry (nine units)', focus: 'Unit tests, lab write-ups and the free-response section, including the calculations it builds on.', link: { href: '/ap', text: 'AP course support' } },
];

const LEVEL_CHIPS = ['Year 7–9', 'IGCSE / GCSE', 'A-Level', 'IB DP', 'AP'];

const NOTEBOOK = [
  { n: '01', title: 'Find the gap', text: 'The tutor sets a short mix of questions from your child’s course and watches how each one is answered. A wrong answer at the particle level needs a different fix from a wrong answer in the maths.' },
  { n: '02', title: 'Set the target', text: 'One clear aim for the next few weeks, tied to the next school test or exam: for example, every mole question answered with the ratio written out.' },
  { n: '03', title: 'Explain at three levels', text: 'Each new idea is shown as an observation, as a particle picture on the shared whiteboard and as an equation, until your child can move between the three without help.' },
  { n: '04', title: 'Practise exam questions', text: 'Your child answers real past-paper questions for their board, then the tutor goes through the official marking with them, line by line, to show which words and working steps the examiner credits.' },
  { n: '05', title: 'Check progress', text: 'A short note after each lesson tells parents what was covered and what to practise. The target is reviewed after the next test, then reset.' },
];

const ASK = [
  { q: 'Do you teach my child’s exact board and level?', a: 'Every tutor is matched on board and level first: IGCSE 0620 is not taught the same way as AQA GCSE or IB HL.' },
  { q: 'Can I see how a lesson works before paying for a course?', a: 'The first lesson begins with a free 15-minute orientation, so you and your child can ask questions before anything continues.' },
  { q: 'How will I know what was covered?', a: 'Parents get a short written note after every lesson, and every lesson is recorded so your child can watch it again.' },
  { q: 'Will lessons follow the school’s test dates?', a: 'Yes. Tell us the school and the test calendar, and the plan works back from those dates.' },
];

const FAQS = [
  { q: 'My child memorises reactions but cannot predict new ones. Can a tutor help?', a: 'Yes. Prediction comes from patterns, not from more memorising: a metal and an acid always give a salt and hydrogen, and a more reactive metal displaces a less reactive one. The tutor teaches the handful of patterns behind most reactions and then gives unfamiliar examples to try, so the patterns get used, not just learned.' },
  { q: 'My child is weaker at maths. Will chemistry calculations hold them back?', a: 'The maths in school chemistry is mostly ratio, rearranging one formula and handling units and significant figures. The tutor teaches those inside chemistry questions, one step written per line, so a student who finds maths hard still has a clear routine to follow in the exam.' },
  { q: 'When is the right time to start chemistry tuition?', a: 'The most useful moments are the start of Year 10 or Grade 9, when moles and bonding first appear, and the start of Year 12 or the IB Diploma, when the content steps up. Starting a term before a major exam gives time to fix gaps instead of only revising.' },
  { q: 'What should my child have ready for the first lesson?', a: 'A recent test or homework with the teacher’s marking, the name of the course and board, and a calculator. A copy of the board’s periodic table or data booklet helps too, because exam questions are answered with it.' },
  { q: 'Can a tutor help with organic mechanisms at A-Level or IB?', a: 'Yes. Mechanisms are taught as a small set of moves, such as a lone pair attacking a positive carbon or a bond breaking evenly in a radical step, and then practised on new molecules. Synthesis routes are built up the same way, one reaction at a time.' },
  { q: 'Is chemistry tuition only for students who are behind?', a: 'No. Many students who already score well want help with the hardest questions, with stretch topics for A-Level, IB HL or AP, or with chemistry for a medicine, pharmacy or engineering application. Lessons are planned around the goal you set.' },
];

/* ── Small components ────────────────────────────────────────────────── */

function SectionHead({ eyebrow, title, intro, short }: { eyebrow: string; title: ReactNode; intro?: ReactNode; short?: ReactNode }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-3 sm:mb-5">
      <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] mb-2 text-[#8a6a1f]">
        <span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />{eyebrow}<span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />
      </span>
      <h2 className="text-[20px] sm:text-[28px] lg:text-[30px] font-extrabold leading-tight mb-1.5 sm:mb-2 text-[#0a1f3d]">{title}</h2>
      {short && <p className="sm:hidden text-[12.5px] leading-snug text-[#4a5a72]">{short}</p>}
      {intro && <p className={`${short ? 'hidden sm:block' : ''} text-[12.5px] sm:text-[14px] leading-relaxed text-[#4a5a72]`}>{intro}</p>}
    </div>
  );
}

/* Hero backdrop: lab-grid, faint periodic-table tiles, a benzene ring, a ball-and-stick molecule,
   a conical flask and faint equations written with "=" (no arrows) */
function HeroLab() {
  const tiles = [
    { x: 70, y: 70, s: 'H', n: 1 }, { x: 140, y: 70, s: 'He', n: 2 }, { x: 70, y: 145, s: 'Li', n: 3 }, { x: 140, y: 145, s: 'C', n: 6 },
    { x: 990, y: 380, s: 'N', n: 7 }, { x: 1060, y: 380, s: 'O', n: 8 }, { x: 1060, y: 455, s: 'Na', n: 11 }, { x: 990, y: 455, s: 'Cl', n: 17 },
  ];
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="cal-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(120,170,255,0.07)" strokeWidth="1" />
          </pattern>
          <radialGradient id="cal-glow" cx="0.5" cy="0.45" r="0.55">
            <stop offset="0" stopColor="#1e4fa0" stopOpacity="0.35" />
            <stop offset="1" stopColor="#060f22" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="560" fill="url(#cal-grid)" />
        <rect width="1200" height="560" fill="url(#cal-glow)" />

        {/* periodic-table tiles, top left and bottom right */}
        <g fontFamily="Inter, system-ui" className="hidden sm:inline">
          {tiles.map((t) => (
            <g key={t.s} transform={`translate(${t.x} ${t.y})`} opacity="0.5">
              <rect width="62" height="66" rx="8" fill="rgba(15,74,155,0.18)" stroke="rgba(147,197,253,0.4)" />
              <text x="7" y="15" fontSize="10" fontWeight="700" fill="rgba(191,219,254,0.7)">{t.n}</text>
              <text x="31" y="47" fontSize="24" fontWeight="800" fill={t.s === 'C' || t.s === 'O' ? '#f0c96a' : 'rgba(191,219,254,0.85)'} textAnchor="middle">{t.s}</text>
            </g>
          ))}
        </g>

        {/* benzene ring, top right */}
        <g transform="translate(1030 140)" opacity="0.5" className="hidden sm:inline">
          <polygon points="0,-58 50,-29 50,29 0,58 -50,29 -50,-29" fill="none" stroke="rgba(147,197,253,0.55)" strokeWidth="2" />
          <circle r="31" fill="none" stroke="#f0c96a" strokeWidth="1.6" strokeOpacity="0.7" />
        </g>

        {/* ball-and-stick water molecule, bottom left */}
        <g transform="translate(1110 300)" opacity="0.55">
          <line x1="0" y1="0" x2="-48" y2="34" stroke="rgba(147,197,253,0.55)" strokeWidth="4" />
          <line x1="0" y1="0" x2="48" y2="34" stroke="rgba(147,197,253,0.55)" strokeWidth="4" />
          <circle r="20" fill="#dc2626" fillOpacity="0.55" />
          <circle cx="-48" cy="34" r="12" fill="rgba(226,232,240,0.6)" />
          <circle cx="48" cy="34" r="12" fill="rgba(226,232,240,0.6)" />
        </g>

        {/* conical flask, bottom right */}
        <g transform="translate(240 330)" opacity="0.45" className="hidden sm:inline">
          <path d="M-14 -70 V-22 L-56 50 Q-60 60 -48 60 H48 Q60 60 56 50 L14 -22 V-70" fill="none" stroke="rgba(147,197,253,0.6)" strokeWidth="2" />
          <path d="M-40 26 L40 26 L52 50 Q55 56 46 56 H-46 Q-55 56 -52 50 Z" fill="rgba(240,201,106,0.25)" />
          <circle cx="-8" cy="40" r="4" fill="rgba(240,201,106,0.5)" /><circle cx="10" cy="34" r="3" fill="rgba(240,201,106,0.5)" />
        </g>

        {/* faint equations */}
        <g fontFamily="Georgia, serif" fontStyle="italic" fill="rgba(191,219,254,0.18)" fontSize="20" className="hidden sm:inline">
          <text x="150" y="500">n = m ÷ Mr</text>
          <text x="760" y="528">2H₂ + O₂ = 2H₂O</text>
          <text x="300" y="90">pH = −log[H⁺]</text>
        </g>
      </svg>
    </div>
  );
}

/* The chemistry triangle: three corners, one highlighted */
function Triangle({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const pts = [{ x: 150, y: 26 }, { x: 40, y: 214 }, { x: 260, y: 214 }];
  return (
    <svg viewBox="0 0 300 244" className="w-full max-w-[300px] mx-auto h-auto" role="img" aria-label="The chemistry triangle: what you see, what the particles do, and how it is written">
      <path d="M150 26 L40 214 L260 214 Z" fill="rgba(15,74,155,0.05)" stroke="#c9d3e1" strokeWidth="2" strokeDasharray="5 5" />
      <circle cx="150" cy="151" r="30" fill="#fff" stroke="#e3e9f2" />
      <text x="150" y="148" textAnchor="middle" fontSize="10" fontWeight="800" fill="#8a6a1f" fontFamily="Inter, system-ui" letterSpacing="1">ONE</text>
      <text x="150" y="161" textAnchor="middle" fontSize="10" fontWeight="800" fill="#8a6a1f" fontFamily="Inter, system-ui" letterSpacing="1">IDEA</text>
      {pts.map((p, i) => {
        const on = i === active;
        return (
          <g key={i} onClick={() => onPick(i)} style={{ cursor: 'pointer' }}>
            <circle cx={p.x} cy={p.y} r={on ? 24 : 19} fill={on ? NAVY : '#fff'} stroke={on ? '#C7A24A' : '#c9d3e1'} strokeWidth={on ? 3 : 2} style={{ transition: 'all .25s' }} />
            <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill={on ? '#fff' : NAVY} fontFamily="Inter, system-ui">{i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}

function ThreeLevels() {
  const [ex, setEx] = useState(0);
  const [lvl, setLvl] = useState(0);
  return (
    <div className="rounded-[22px] bg-white border border-[#e3e9f2] shadow-[0_16px_36px_rgba(10,31,61,0.07)] p-2.5 sm:p-4">
      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-2.5 sm:mb-3" role="tablist" aria-label="Choose an example">
        {EXAMPLES.map((x, i) => (
          <button key={x.key} type="button" role="tab" aria-selected={i === ex} onClick={() => { setEx(i); setLvl(0); }}
            className={`px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[12px] sm:text-[13px] font-bold border transition-colors ${i === ex ? 'bg-[#0f4a9b] text-white border-[#0f4a9b]' : 'bg-[#f7f9fc] text-[#0a1f3d] border-[#e3e9f2] hover:border-[#0f4a9b]/40'}`}>
            {x.name}
          </button>
        ))}
      </div>
      {EXAMPLES.map((e, ei) => (
      <div key={e.key} className={`${ei === ex ? 'grid' : 'hidden'} md:grid-cols-12 gap-4 items-center`}>
        <div className="md:col-span-4 hidden md:block"><Triangle active={lvl} onPick={setLvl} /></div>
        <div className="md:col-span-8">
          <div className="grid gap-1.5 sm:gap-2">
            {LEVEL_META.map((m, i) => {
              const on = i === lvl;
              return (
                <button key={m.key} type="button" onClick={() => setLvl(i)} aria-pressed={on}
                  className={`text-start rounded-2xl border px-3 py-2 sm:px-4 transition-all ${on ? 'bg-[#0f4a9b]/[0.06] border-[#0f4a9b]/50' : 'bg-white border-[#eef2f7] hover:border-[#0f4a9b]/30'}`}>
                  <span className="flex items-center gap-2">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-extrabold ${on ? 'bg-[#0f4a9b] text-white' : 'bg-[#0f4a9b]/10 text-[#0f4a9b]'}`}>{i + 1}</span>
                    <m.Icon className="w-4 h-4 text-[#8a6a1f]" aria-hidden="true" />
                    <h3 className="text-[13.5px] sm:text-[14.5px] font-extrabold text-[#0a1f3d]">{m.label}</h3>
                    <span className="hidden sm:inline text-[11.5px] text-[#6b7a90]">· {m.sub}</span>
                  </span>
                  <p className={`mt-0.5 sm:mt-1 text-[12.5px] sm:text-[13.5px] leading-snug sm:leading-relaxed text-[#4a5a72] ${on ? '' : 'line-clamp-1 sm:line-clamp-none sm:opacity-70'}`}>
                    {i === 2 ? <><span className="block text-[12.5px] sm:text-[13.5px] text-[#0a1f3d] font-bold mb-0.5">{e.eq}</span>{e.levels[m.key]}</> : e.levels[m.key]}
                  </p>
                </button>
              );
            })}
          </div>
          <p className="mt-2 rounded-xl bg-[#fbf6ea] border border-[#C7A24A]/30 px-3 py-1.5 sm:py-2 text-[12px] sm:text-[13px] leading-snug sm:leading-relaxed text-[#5b4a1c]">
            <b>Where students get stuck:</b> {e.stuck}
          </p>
        </div>
      </div>
      ))}
    </div>
  );
}

function ElementTiles() {
  const [on, setOn] = useState(0);
  return (
    <div className="grid lg:grid-cols-12 gap-2.5 sm:gap-4 items-start">
      <div className="lg:col-span-5 grid grid-cols-6 sm:grid-cols-3 gap-1.5 sm:gap-2.5">
        {TILES.map((x, i) => {
          const a = i === on;
          return (
            <button key={x.sym} type="button" onClick={() => setOn(i)} aria-pressed={a}
              className={`aspect-[5/6] rounded-xl sm:rounded-2xl border-2 flex flex-col p-1 sm:p-2.5 text-start transition-all ${a ? 'shadow-[0_14px_28px_rgba(10,31,61,0.16)] -translate-y-0.5' : 'hover:-translate-y-0.5'}`}
              style={{ borderColor: a ? x.color : '#e3e9f2', background: a ? x.color : '#fff' }}>
              <span className={`text-[8px] sm:text-[10px] font-bold leading-none ${a ? 'text-white/80' : 'text-[#6b7a90]'}`}>{x.num}</span>
              <span className="flex-1 flex items-center justify-center text-[18px] sm:text-[34px] font-extrabold leading-none" style={{ color: a ? '#fff' : x.color }}>{x.sym}</span>
              <span className={`hidden sm:block text-[11px] font-bold leading-tight text-center ${a ? 'text-white' : 'text-[#0a1f3d]'}`}>{x.name.split(' and ')[0]}</span>
            </button>
          );
        })}
      </div>
      <div className="lg:col-span-7">
        {TILES.map((t, i) => (
          <div key={t.sym} className={`${i === on ? 'block' : 'hidden'} rounded-[22px] bg-white border border-[#e3e9f2] shadow-[0_16px_36px_rgba(10,31,61,0.07)] overflow-hidden`}>
            <div className="h-1.5" style={{ background: t.color }} />
            <div className="p-3 sm:p-5">
              <h3 className="text-[16px] sm:text-[20px] font-extrabold text-[#0a1f3d] mb-1 sm:mb-1.5">{t.name}</h3>
              <p className="text-[12.5px] sm:text-[14px] text-[#4a5a72] leading-snug sm:leading-relaxed mb-2 sm:mb-3">{t.learn}</p>
              <div className="rounded-xl bg-[#f4f7fc] border border-[#e3e9f2] px-3 py-2 sm:py-2.5 mb-2 sm:mb-2.5">
                <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.13em] text-[#0f4a9b] mb-0.5">Worked idea</span>
                <p className="text-[12.5px] sm:text-[13.5px] text-[#0a1f3d] leading-snug sm:leading-relaxed">{t.example}</p>
              </div>
              <div className="rounded-xl bg-[#fdf3f2] border border-[#f3d3cf] px-3 py-2 sm:py-2.5">
                <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.13em] text-[#b4372b] mb-0.5">Where marks slip</span>
                <p className="text-[12.5px] sm:text-[13.5px] text-[#5a2a24] leading-snug sm:leading-relaxed">{t.slip}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Courses: all rows on desktop; on phones a chip row shows one course at a time (all stay in the HTML) */
function LevelPicker() {
  const [sel, setSel] = useState(1);
  return (
    <>
      <div className="sm:hidden flex flex-wrap justify-center gap-1.5 mb-2.5">
        {LEVELS.map((l, i) => (
          <button key={l.title} type="button" onClick={() => setSel(i)} aria-pressed={i === sel}
            className={`px-2.5 py-1 rounded-full text-[11.5px] font-bold border ${i === sel ? 'bg-[#0f4a9b] text-white border-[#0f4a9b]' : 'bg-white text-[#0a1f3d] border-[#e3e9f2]'}`}>
            {LEVEL_CHIPS[i]}
          </button>
        ))}
      </div>
      <div className="grid gap-2">
        {LEVELS.map((l, i) => (
          <div key={l.title} className={`${i === sel ? 'grid' : 'hidden sm:grid'} sm:grid-cols-12 gap-1 sm:gap-4 items-start rounded-2xl bg-white border border-[#e3e9f2] px-4 py-3 sm:py-2.5`}>
            <div className="sm:col-span-4">
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.13em] text-[#8a6a1f]">{l.band}</span>
              <h3 className="text-[15px] sm:text-[16px] font-extrabold text-[#0a1f3d] leading-tight">{l.title}</h3>
            </div>
            <div className="sm:col-span-8 text-[12.5px] sm:text-[13px] text-[#4a5a72] leading-relaxed sm:leading-snug grid gap-1 sm:gap-0.5">
              <p><b className="text-[#0a1f3d]">Courses:</b> {l.boards}.</p>
              <p><b className="text-[#0a1f3d]">Focus:</b> {l.focus}{' '}
                <a href={l.link.href} className={linkCls}>{l.link.text}</a>
                {'link2' in l && l.link2 ? <>{' · '}<a href={l.link2.href} className={linkCls}>{l.link2.text}</a></> : null}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function MoleLadder() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <ol ref={ref} className="relative grid gap-1.5 sm:gap-2.5">
      <span className="absolute left-[15px] sm:left-[19px] top-3 bottom-3 w-[3px] rounded-full bg-[#e3e9f2]" aria-hidden="true" />
      {LADDER.map((r, i) => (
        <motion.li key={r.step} initial={{ opacity: 0, x: -10 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.15 * i, duration: 0.35 }}
          className="relative ps-10 sm:ps-12">
          <span className="absolute left-0 top-1.5 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[13px] font-extrabold text-white shadow-md" style={{ background: i === LADDER.length - 1 ? GOLD : NAVY }}>{i + 1}</span>
          <div className="rounded-2xl bg-white border border-[#e3e9f2] px-3 py-1.5 sm:px-3.5 sm:py-2.5">
            <h3 className="text-[13px] sm:text-[14.5px] font-extrabold text-[#0a1f3d]">{r.step}</h3>
            <p className="font-semibold tabular-nums text-[12.5px] sm:text-[13.5px] text-[#0a1f3d] my-0.5">{r.work}</p>
            <p className="text-[11.5px] sm:text-[12.5px] leading-snug text-[#8a6a1f]"><b>Watch for:</b> <span dangerouslySetInnerHTML={{ __html: r.watch }} /></p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default function ChemistryTutorAlAinPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://ustaad.ae${URL_PATH}#service`,
    name: 'Chemistry Tutor in Al Ain',
    serviceType: 'Chemistry tutoring',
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
          breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Chemistry', url: '/chemistry' }, { name: 'Chemistry Tutor Al Ain', url: URL_PATH }]),
          serviceSchema,
          faqSchema(FAQS),
        ]}
      />

      {/* ── 01 HERO ── */}
      <section className="relative -mt-10 overflow-hidden bg-[#060f22] flex flex-col items-center justify-center pt-16 pb-10 sm:pt-20 sm:pb-16">
        <HeroLab />
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl w-full">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold text-blue-100/90 bg-white/[0.08] border border-white/15 mb-3 shadow-sm">
            AL AIN | YEAR 7 TO 13 · GRADE 6 TO 12 | ONLINE 1-TO-1
          </div>
          <h1 className="font-extrabold tracking-tight text-white leading-[1.14] mb-3 text-[clamp(1.75rem,4.2vw,3rem)] max-w-3xl">
            Chemistry Tutor in Al Ain{' '}
            <span style={GOLD_TEXT}>for IGCSE, GCSE, A-Level, IB and AP Chemistry</span>
          </h1>
          <p className="text-blue-100/85 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl mb-5 px-4 font-medium">
            Personalised one-to-one chemistry tuition, taught live online by a tutor who knows your child’s course. Lessons connect what happens in the test tube with the particles and the equations, so answers make sense instead of being memorised.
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
            {['Matched to your board', 'Free 15-min orientation with a paid lesson', 'Every lesson recorded'].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#f0c96a]" /> {t}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      <StatsBar />

      {/* ── 02 THREE LEVELS ── */}
      <section className="py-5 sm:py-7 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Why chemistry feels hard"
            title="One reaction, three ways to understand it"
            intro={<>Chemistry is learned at three levels at once: what you can see, what the particles are doing, and how it is written down. Educators call this the chemistry triangle. Most students are comfortable at one corner, and marks are lost when a question asks them to move to another.</>}
            short="Chemistry is learned at three levels at once. Marks are lost when a question asks a student to move between them."
          />
          <ThreeLevels />
        </div>
      </section>

      {/* ── 03 TOPICS AS ELEMENTS ── */}
      <section className="py-5 sm:py-7 bg-[#f4f7fc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="What students learn"
            title="What a chemistry tutor works on with your child"
            intro="Six areas make up almost every school chemistry course. Tap a tile to see what is taught, an example the tutor uses, and the slip that costs marks most often."
            short="Six areas make up almost every chemistry course. Tap a tile."
          />
          <ElementTiles />
        </div>
      </section>

      {/* ── 04 MOLE LADDER ── */}
      <section className="py-5 sm:py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] mb-2 text-[#8a6a1f]">
              <span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />Stoichiometry, step by step
            </span>
            <h2 className="text-[20px] sm:text-[28px] lg:text-[30px] font-extrabold leading-tight mb-1.5 sm:mb-2 text-[#0a1f3d]">One mole question, solved rung by rung</h2>
            <p className="text-[12.5px] sm:text-[14.5px] leading-snug sm:leading-relaxed text-[#4a5a72] mb-2.5 sm:mb-4">
              <i>What mass of carbon dioxide forms when 8.0 g of methane burns completely?</i><span className="hidden sm:inline"> Mole questions reward a fixed routine more than cleverness. Your child learns to write one step per line, so a method mark is still earned if one number goes wrong.</span>
            </p>
            <MoleLadder />
          </div>
          <figure className="hidden lg:block lg:col-span-5">
            <img src={PRACTICE_IMG} width={1280} height={964} loading="lazy" decoding="async"
              alt="Chemistry practice sheet with a mole calculation for ethanol and the balanced combustion equation, beside a molecular model kit, calculator and periodic table"
              className="w-full h-auto rounded-[22px] border border-[#e3e9f2] shadow-[0_16px_36px_rgba(10,31,61,0.1)]" />
            <figcaption className="text-[12px] text-[#6b7a90] mt-2 text-center">The same routine works for any substance: here, 23.0 g of ethanol is 0.50 mol.</figcaption>
          </figure>
        </div>
      </section>

      {/* ── 05 LEVELS ── */}
      <section className="py-5 sm:py-7 bg-[#f4f7fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Courses and levels"
            title="Chemistry courses we teach, Year 7 to Year 13"
            intro="Al Ain private schools follow British, IB and American programmes, and each chemistry course is examined differently. Your child’s tutor teaches that course every week."
            short="Tap a level. Your child’s tutor teaches that course every week."
          />
          <LevelPicker />
        </div>
      </section>

      {/* ── 06 LAB NOTEBOOK ── */}
      <section className="py-5 sm:py-7 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="How tuition works"
            title="How each chemistry lesson plan is built"
            intro="Written the way a chemist writes up an experiment: aim, method, results and next steps."
            short="Written like a lab write-up: aim, method, results, next steps."
          />
          <div className="relative rounded-[20px] border border-[#e3e9f2] shadow-[0_16px_36px_rgba(10,31,61,0.07)] overflow-hidden"
            style={{ background: 'repeating-linear-gradient(#fff 0 31px, #e8eef8 31px 32px)' }}>
            <span className="absolute top-0 bottom-0 left-[42px] sm:left-[70px] w-[2px] bg-[#f3b4ad]" aria-hidden="true" />
            <ol className="py-1.5 sm:py-3">
              {NOTEBOOK.map((s) => (
                <li key={s.n} className="relative ps-[52px] sm:ps-[86px] pe-3 sm:pe-6 py-1.5 sm:py-2">
                  <span className="absolute left-2.5 sm:left-5 top-2 text-[14px] sm:text-[17px] font-extrabold text-[#C7A24A]" style={{ fontFamily: 'Georgia, serif' }}>{s.n}</span>
                  <h3 className="text-[14.5px] sm:text-[16px] font-extrabold text-[#0a1f3d]" style={{ fontFamily: 'Georgia, serif' }}>{s.title}</h3>
                  <p className="text-[12px] sm:text-[13.5px] text-[#4a5a72] leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── 07 ONLINE AT HOME ── */}
      <section className="py-5 sm:py-7 bg-[#f4f7fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-3 md:gap-5 items-center">
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] mb-2 text-[#8a6a1f]">
              <span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />Online tuition, from home
            </span>
            <h2 className="text-[20px] sm:text-[28px] font-extrabold leading-tight mb-1.5 sm:mb-2 text-[#0a1f3d]">Chemistry lessons at home, taught online</h2>
            <p className="text-[12.5px] sm:text-[14.5px] text-[#4a5a72] leading-snug sm:leading-relaxed mb-2">
              Families searching for chemistry home tuition in Al Ain should know how Ustaad works: your child learns from home, but the tutor joins online. We do not send tutors to homes in Al Ain. Teaching online lets us match a chemistry specialist for your child’s exact board, wherever that teacher is based.
            </p>
            <p className="text-[12.5px] sm:text-[14.5px] text-[#4a5a72] leading-snug sm:leading-relaxed">
              Particle diagrams, dot-and-cross bonding and organic structures are drawn together on a shared whiteboard, and your child gets the lesson recording afterwards.<span className="hidden sm:inline"> For practical work, the tutor uses real results tables and method questions, which is how practical skills are tested on paper.</span>
            </p>
          </div>
          <div className="md:col-span-5 rounded-[20px] bg-white border border-[#e3e9f2] p-3 sm:p-4 shadow-[0_16px_36px_rgba(10,31,61,0.07)]">
            <img src={HERO_IMG} width={1280} height={964} loading="lazy" decoding="async"
              alt="Student in Al Ain taking an online chemistry lesson at home, with the methane combustion equation on a laptop, a periodic table and mole calculations in a notebook"
              className="hidden md:block w-full h-auto rounded-xl mb-3" />
            <h3 className="text-[13.5px] sm:text-[15px] font-extrabold text-[#0a1f3d] mb-2">What your child needs at home</h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2">
              {[
                { Icon: Laptop, t: 'A laptop or tablet with a camera and a quiet desk' },
                { Icon: Calculator, t: 'The calculator they will use in the exam' },
                { Icon: BookOpen, t: 'The board’s periodic table or data booklet' },
                { Icon: Video, t: 'Nothing to install: the lesson link opens in a browser' },
              ].map(({ Icon, t }) => (
                <li key={t} className="flex items-start gap-2 text-[11.5px] sm:text-[13.5px] leading-snug text-[#4a5a72]">
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#0f4a9b]/[0.08] flex items-center justify-center flex-shrink-0"><Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0f4a9b]" aria-hidden="true" /></span>
                  <span className="sm:pt-1">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 08 CHOOSING A TUTOR ── */}
      <section className="py-5 sm:py-7 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Choosing a tutor"
            title="How to find the right chemistry tutor"
            intro={<>The best chemistry teacher for your child is the one who knows their course and explains it in a way they follow. Ask any tutor these four questions. Here is how Ustaad answers them. For a longer checklist, read <a href="/blogs/10-questions-hiring-private-tutor-abu-dhabi" className={linkCls}>10 questions to ask before hiring a private tutor</a>.</>}
            short={<>Ask any tutor these four questions. Longer list: <a href="/blogs/10-questions-hiring-private-tutor-abu-dhabi" className={linkCls}>10 questions before hiring a tutor</a>.</>}
          />
          <div className="grid sm:grid-cols-2 gap-1.5 sm:gap-3">
            {ASK.map((x, i) => (
              <div key={x.q} className="rounded-2xl border border-[#e3e9f2] bg-[#f7f9fc] px-3 py-2 sm:p-4">
                <span className="hidden sm:inline text-[10.5px] font-extrabold uppercase tracking-[0.13em] text-[#8a6a1f]">Ask {i + 1}</span>
                <h3 className="text-[13px] sm:text-[15px] font-extrabold text-[#0a1f3d] leading-snug mb-0.5 sm:mb-1">{x.q}</h3>
                <p className="text-[12px] sm:text-[13.5px] text-[#4a5a72] leading-snug sm:leading-relaxed"><b className="text-[#0f4a9b]">Ustaad:</b> {x.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 09 FAQ ── */}
      <section className="py-5 sm:py-7 bg-[#f4f7fc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-4 lg:gap-8 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-20">
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] mb-2 text-[#8a6a1f]">
                <span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />FAQ
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-[27px] font-extrabold text-[#0a1f3d] leading-tight mb-2">Questions parents ask about chemistry tuition</h2>
              <p className="hidden sm:block text-[#4a5a72] text-[13.5px] leading-relaxed">Predicting reactions, maths in chemistry, when to start, the first lesson, organic mechanisms and stretch work.</p>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-1.5 sm:gap-2">
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={faq.q} className="rounded-2xl border bg-white transition-colors" style={{ borderColor: isOpen ? NAVY : 'rgba(15,74,155,0.14)' }}>
                    <button type="button" onClick={() => setOpenFaq(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`chem-al-ain-faq-${i}`}
                      className="w-full flex items-center gap-3 text-start px-3 py-2 sm:px-4 sm:py-2.5">
                      <span className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-extrabold" style={{ background: isOpen ? NAVY : 'rgba(15,74,155,0.08)', color: isOpen ? '#fff' : NAVY }}>{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="flex-1 font-semibold text-[#0a1f3d] text-[13px] sm:text-[14px] leading-snug">{faq.q}</h3>
                      <ChevronDown className="w-4 h-4 text-[#0f4a9b] transition-transform" style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }} />
                    </button>
                    {/* Always in the HTML (indexable); shown when open */}
                    <div id={`chem-al-ain-faq-${i}`} hidden={!isOpen} className="px-4 pb-4 ps-14">
                      <p className="text-gray-600 text-[13.5px] leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 10 CTA ── */}
      <section className="py-5 sm:py-7 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl p-6 sm:p-8 text-center text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${INK} 0%, #0f3a7a 60%, #1e5ba8 100%)` }}>
            <div className="absolute -right-3 -bottom-4 flex gap-2 opacity-20" aria-hidden="true">
              {['H', 'C', 'N', 'O'].map((s) => <span key={s} className="w-12 h-14 rounded-lg border-2 border-[#f0c96a] flex items-center justify-center text-xl font-extrabold text-[#f0c96a]">{s}</span>)}
            </div>
            <h2 className="relative text-xl sm:text-2xl lg:text-[26px] font-extrabold mb-2">Start chemistry lessons with a tutor who knows the course</h2>
            <p className="relative text-blue-100/85 text-sm leading-relaxed max-w-lg mx-auto mb-5">
              Tell us your child’s year or grade and chemistry course. We match a tutor, and the first lesson opens with a free 15-minute orientation.
            </p>
            <div className="relative flex flex-col sm:flex-row justify-center items-center gap-2.5">
              <a href={BOOKING} className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[190px] h-10 px-6 rounded-full font-bold text-sm text-white shadow-md hover:brightness-110 transition" style={{ background: GOLD }}>Book a Chemistry Lesson</a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[190px] h-10 px-6 rounded-full font-bold text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-md transition">
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 11 RELATED ── */}
      <section className="py-5 sm:py-7 bg-[#f4f7fc] border-t border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg sm:text-2xl font-extrabold text-[#0a1f3d] mb-1">More chemistry help and Al Ain pages</h2>
          <p className="text-[12.5px] sm:text-sm text-[#4a5a72] mb-2.5 sm:mb-4">Chemistry guides, other cities and the Al Ain curriculum pages.</p>
          <div className="grid md:grid-cols-3 gap-2 sm:gap-4">
            {[
              { head: 'Chemistry', links: [
                { label: 'Chemistry Tutoring UAE', href: '/chemistry', note: 'Every emirate and board' },
                { label: 'Chemistry Tutor Dubai', href: '/chemistry-tutor-dubai', note: 'Dubai families' },
                { label: 'Chemistry Tutor Abu Dhabi', href: '/chemistry-tutor-abu-dhabi', note: 'Abu Dhabi city' },
                { label: 'AP Chemistry and AP courses', href: '/ap', note: 'American curriculum' },
              ] },
              { head: 'Al Ain tutoring', links: [
                { label: 'IGCSE Tutor Al Ain', href: '/igcse-tutor-al-ain', note: 'Cambridge and Edexcel, all subjects' },
                { label: 'GCSE Tutor Al Ain', href: '/gcse-tutor-al-ain', note: 'UK boards, Combined or Triple' },
                { label: 'A-Level Tutor Al Ain', href: '/a-level-tutor-al-ain', note: 'Sixth form, every subject' },
                { label: 'IB Tutor Al Ain', href: '/ib-tutor-al-ain', note: 'From MYP Sciences to the DP' },
                { label: 'Physics Tutor Al Ain', href: '/physics-tutor-al-ain', note: 'Science alongside chemistry' },
                { label: 'Biology Tutor Al Ain', href: '/biology-tutor-al-ain', note: 'Cells, genetics and physiology' },
                { label: 'Maths Tutor Al Ain', href: '/maths-tutor-al-ain', note: 'For the calculation side' },
              ] },
              { head: 'Chemistry reading', links: [
                { label: 'Why chemistry fades from memory', href: '/blogs/why-chemistry-fades-from-memory', note: 'And how to make it stick' },
                { label: 'Early signs a child needs chemistry help', href: '/blogs/early-signs-chemistry-help-uae', note: 'What parents notice first' },
                { label: 'Command words in IGCSE and A-Level', href: '/blogs/command-words-igcse-a-level-exams', note: 'Describe, explain, suggest' },
                { label: 'Contact Ustaad', href: '/contact#form', note: 'Ask about a chemistry tutor' },
              ] },
            ].map((g) => (
              <div key={g.head} className="rounded-2xl bg-white border border-[#e3e9f2] p-2.5 sm:p-4">
                <h3 className="text-[11px] font-extrabold uppercase tracking-[0.13em] text-[#8a6a1f] mb-2">{g.head}</h3>
                <div className="grid grid-cols-2 md:grid-cols-1 gap-1.5 sm:gap-2">
                  {g.links.map((l) => (
                    <a key={l.href} href={l.href} className="group rounded-xl border border-[#eef2f7] bg-[#f7f9fc] px-2.5 py-1.5 sm:px-3 sm:py-2 hover:border-[#0f4a9b]/40 hover:bg-white transition-colors">
                      <span className="block text-[12.5px] sm:text-[13.5px] font-bold text-[#0a1f3d] group-hover:text-[#0f4a9b] leading-tight">{l.label}</span>
                      <span className="hidden sm:block text-[12px] text-[#6b7a90] leading-tight mt-0.5">{l.note}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
