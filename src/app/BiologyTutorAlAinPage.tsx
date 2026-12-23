import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  ChevronDown, MessageCircle, CheckCircle2, Microscope, Dna, HeartPulse, Leaf, Trees, Bird, Sprout,
  PenTool, BookOpen, ListOrdered, LineChart, ClipboardCheck, Laptop, FileText, Video, CalendarCheck, Target, Users,
  Languages, Network, RefreshCw, XCircle, Lightbulb, AlertTriangle,
} from 'lucide-react';
import { Layout, StatsBar } from './shared';
import SEOHead from './shared/SEOHead';
import { breadcrumbSchema, faqSchema } from './shared/schemas';

/*
 * Biology Tutor Al Ain — landing page.
 * Primary keyword: "biology tutor Al Ain".
 * Secondary: biology tuition Al Ain, private / online biology tutor Al Ain, biology home tuition Al Ain
 * (answered honestly: lessons are online, at home), biology classes Al Ain, IGCSE / GCSE / A-Level / IB
 * biology tutor Al Ain.
 *
 * Topical split between the three Al Ain science pages:
 * - /physics-tutor-al-ain: numerical problem-solving, units, mechanics and electricity.
 * - /chemistry-tutor-al-ain: reactions, equations, bonding and mole calculations.
 * - This page: living systems, processes, diagrams, terminology and how biology is examined.
 *
 * How it differs from the other biology pages:
 * - /biology-tutor-dubai: examiner marking, a 6-mark answer marked point by point, term timeline, HL or SL.
 * - /biology-tutor-abu-dhabi: the medicine pathway and learning gaps.
 * - /biology: the UAE-wide subject hub.
 * - This page: one exam question traced across six linked ideas, seven areas of biology as tabs,
 *   one topic (DNA) followed from Year 7 to A-Level, IB and AP, a label-the-cell self-test,
 *   five study skills and a checklist for judging any biology tutor.
 *
 * Schema: BreadcrumbList, Service (areaServed Al Ain, provider = the Ustaad organisation) and FAQPage.
 * No LocalBusiness, address, rating or review: Ustaad teaches online and has no office in Al Ain.
 */

const URL_PATH = '/biology-tutor-al-ain';
const BOOKING = '/contact#form';
const WA_URL = 'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%27m%20in%20Al%20Ain%20and%20looking%20for%20a%20biology%20tutor.%20My%20child%27s%20year%20or%20grade%20and%20biology%20course%20are%3A%20';
const OG_IMG = '/UpdatedImages/biology-tutor-al-ain-online-lessons.webp';

const TITLE = 'Biology Tutor Al Ain | Personalised Biology Tuition';
const DESCRIPTION = 'Biology tutor in Al Ain: online 1-to-1 lessons that make cells, genetics and physiology make sense, with diagrams, key terms and exam practice.';

const NAVY = '#0f4a9b';
const INK = '#0a1f3d';
const GOLD = 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)';
const GOLD_TEXT = { background: 'linear-gradient(92deg,#f0c96a 0%,#fde68a 50%,#C7A24A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' } as const;
const linkCls = 'text-[#0f4a9b] font-semibold underline decoration-[#0f4a9b]/30 underline-offset-2 hover:decoration-[#0f4a9b]';

/* ── Content ─────────────────────────────────────────────────────────── */

const CHALLENGES: { t: string; d: string; tag: string; Icon: typeof Microscope }[] = [
  { tag: 'Terminology', Icon: Languages, t: 'A new language', d: 'Biology brings hundreds of new terms, and many sound alike. Learning the word roots (photo means light, lysis means splitting) makes them easier to remember and harder to mix up.' },
  { tag: 'Physiology', Icon: Network, t: 'Systems that depend on each other', d: 'A topic learned in one chapter is often examined alongside another. Breathing, blood and the nervous system appear in a single question.' },
  { tag: 'Sequences', Icon: RefreshCw, t: 'Processes with an order', d: 'Protein synthesis, the menstrual cycle and the nitrogen cycle happen in steps. A step in the wrong place costs the mark.' },
  { tag: 'Application', Icon: Microscope, t: 'Unfamiliar examples', d: 'Exam questions describe an organism or an experiment your child has never seen and ask them to apply what they know to it.' },
];

const CHAIN = [
  { tag: 'Cells', t: 'Muscle cells respire faster to release more energy for contraction.' },
  { tag: 'Blood', t: 'More carbon dioxide enters the blood, and its pH falls.' },
  { tag: 'Nervous system', t: 'Receptors detect the change, and the brain sends more impulses to the breathing muscles.' },
  { tag: 'Breathing', t: 'The diaphragm and intercostal muscles contract faster and more strongly.' },
  { tag: 'Gas exchange', t: 'More oxygen diffuses into the blood at the alveoli, and more carbon dioxide leaves it.' },
  { tag: 'Circulation', t: 'The heart beats faster, so haemoglobin delivers that oxygen to the muscles sooner.' },
];

type Area = { key: string; name: string; Icon: typeof Microscope; learn: string; idea: string; draw: string; trap: string };
const AREAS: Area[] = [
  {
    key: 'cells', name: 'Cell biology', Icon: Microscope,
    learn: 'The parts of a cell and what each one does, how animal, plant and bacterial cells differ, microscopes and magnification, and how substances cross membranes by diffusion, osmosis and active transport.',
    idea: 'Structure explains function. A root hair cell is long and thin because its job is to absorb water.',
    draw: 'Plant and animal cells as seen under a light microscope, and electron micrographs at A-Level and IB.',
    trap: 'Mixing up the cell wall and the cell membrane, and forgetting to convert units when using magnification = image size ÷ actual size.',
  },
  {
    key: 'genetics', name: 'Genetics and inheritance', Icon: Dna,
    learn: 'DNA, genes and alleles, how characteristics pass from parents to children, genetic crosses, mutation, and at higher levels how a gene is used to make a protein.',
    idea: 'The genotype is the set of instructions. The phenotype is what those instructions produce in a particular environment.',
    draw: 'Punnett squares and family pedigree charts.',
    trap: 'Using gene and allele as if they mean the same thing, and drawing a cross without first writing the parents’ gametes.',
  },
  {
    key: 'physiology', name: 'Human physiology', Icon: HeartPulse,
    learn: 'Digestion, breathing, circulation, the nervous and hormone systems, homeostasis and defence against disease, each studied as a system that keeps cells alive.',
    idea: 'Every organ system supplies or protects cells: oxygen and glucose in, waste out, and conditions kept steady.',
    draw: 'The heart and its vessels, the gas exchange system, a reflex arc and the nephron.',
    trap: 'Writing that the heart “pumps oxygen”, or that every artery carries oxygenated blood (the pulmonary artery does not).',
  },
  {
    key: 'plants', name: 'Plant biology and photosynthesis', Icon: Leaf,
    learn: 'Photosynthesis and the factors that limit its rate, the structure of a leaf, transport in xylem and phloem, transpiration, and how plants respond to light and gravity.',
    idea: 'A leaf is built to capture light and exchange gases, and losing water is the price it pays for that.',
    draw: 'A leaf cross-section, and graphs of photosynthesis rate against light intensity.',
    trap: 'Saying that plants do not respire, or describing a limiting-factor graph without naming what limits the rate on the flat part.',
  },
  {
    key: 'ecology', name: 'Ecology and ecosystems', Icon: Trees,
    learn: 'Food chains and webs, energy transfer between feeding levels, the carbon and nitrogen cycles, sampling with quadrats, and how human activity affects ecosystems.',
    idea: 'Energy passes through an ecosystem and some is lost at every level, while matter is recycled again and again.',
    draw: 'Pyramids of numbers and biomass, and the stages of a nutrient cycle.',
    trap: 'Saying energy is “made” or “used up”, and confusing a population with a community.',
  },
  {
    key: 'evolution', name: 'Evolution and adaptation', Icon: Bird,
    learn: 'Variation, natural selection, adaptation, how new species form, classification, and the evidence for evolution, including antibiotic resistance in bacteria.',
    idea: 'Individuals do not evolve. Variation is already there, and the environment decides which variants survive and reproduce.',
    draw: 'Classification keys and evolutionary trees.',
    trap: 'Writing that bacteria “become resistant because they need to”, instead of explaining selection of a mutation that was already present.',
  },
  {
    key: 'reproduction', name: 'Reproduction and development', Icon: Sprout,
    learn: 'Sexual and asexual reproduction, mitosis and meiosis, the menstrual cycle and its hormones, fertilisation and development, and reproduction in flowering plants.',
    idea: 'Mitosis makes identical cells for growth and repair. Meiosis makes varied gametes with half the number of chromosomes.',
    draw: 'Hormone levels across the menstrual cycle, and the parts of a flower.',
    trap: 'Swapping the jobs of FSH, LH, oestrogen and progesterone, or mixing up mitosis and meiosis.',
  },
];

const LEVELS = [
  {
    level: 'Lower secondary', who: 'Year 7 to 9 · Grade 6 to 8 · IB MYP',
    dna: 'Cells have a nucleus that holds genetic material, and children inherit features from both parents.',
    test: 'School tests with short recall questions, simple explanations and first practical write-ups.',
  },
  {
    level: 'GCSE and IGCSE', who: 'Year 10 and 11 · Cambridge, Edexcel, AQA, OCR',
    dna: 'DNA is a double helix made of genes. Alleles, genetic crosses and mutation, with an outline of how proteins are made.',
    test: 'Structured questions, data and practical questions, and longer 6-mark explanations.',
  },
  {
    level: 'A-Level', who: 'Year 12 and 13 · Cambridge, Edexcel, OxfordAQA',
    dna: 'DNA replication, transcription and translation, how genes are switched on and off, and genetic technology.',
    test: 'Long papers set in unfamiliar contexts, data analysis, statistical tests and practical skills.',
  },
  {
    level: 'IB Biology SL and HL', who: 'IB Diploma, Year 12 and 13',
    dna: 'DNA structure, replication and protein synthesis, with HL going further into how gene expression is controlled.',
    test: 'Papers with data-based questions, plus the Internal Assessment, a student’s own investigation.',
  },
  {
    level: 'AP Biology', who: 'American curriculum, Grade 11 and 12',
    dna: 'Heredity and gene expression are units of the course, studied through experiments and data.',
    test: 'Multiple-choice and free-response questions, many of them built on experimental results.',
  },
];

const CELL_PARTS = [
  { n: 1, name: 'Cell membrane', job: 'Controls what enters and leaves the cell.' },
  { n: 2, name: 'Nucleus', job: 'Holds the DNA and controls the cell’s activities.' },
  { n: 3, name: 'Cell wall', job: 'Made of cellulose. Supports the cell and keeps its shape.' },
  { n: 4, name: 'Chloroplast', job: 'Absorbs light for photosynthesis.' },
  { n: 5, name: 'Permanent vacuole', job: 'Filled with cell sap. Keeps the cell firm.' },
  { n: 6, name: 'Mitochondrion', job: 'Where aerobic respiration releases energy.' },
];

const SKILLS = [
  { Icon: PenTool, t: 'Drawing and labelling diagrams', d: 'Clear single-line drawings, ruled label lines that touch the structure, and magnification worked out with units.' },
  { Icon: BookOpen, t: 'Using terms precisely', d: 'Word roots first, then the pairs that get confused: mitosis and meiosis, gene and allele, xylem and phloem.' },
  { Icon: ListOrdered, t: 'Explaining processes in order', d: 'Retelling a process such as protein synthesis out loud, step by step, before writing it down.' },
  { Icon: LineChart, t: 'Reading graphs and results', d: 'Describing a trend with figures, spotting anomalies, and naming the variables and controls in an experiment.' },
  { Icon: ClipboardCheck, t: 'Structured and application questions', d: 'Matching command words such as describe, explain and suggest to what the mark scheme rewards.' },
];

const CHECKS = [
  { look: 'Strong subject knowledge', how: 'Ask why a red blood cell has no nucleus. A specialist answers in a sentence and links it to the cell’s job: more room for haemoglobin.' },
  { look: 'Knows your child’s course', how: 'They should name the board and its papers, for example Cambridge IGCSE 0610 Paper 4 or IB Biology Paper 2, without looking it up.' },
  { look: 'Makes hard ideas simple', how: 'Watch them teach a topic your child finds hard. A good tutor starts from what the student already knows and adds one idea at a time.' },
  { look: 'Gets your child talking', how: 'Your child should explain processes back in their own words. That is how a tutor checks real understanding.' },
  { look: 'Practice with a plan', how: 'Ask which topics and past papers come next, and how you will hear about progress.' },
];

const USTAAD = [
  { Icon: Target, t: 'Matched to the exact board', d: 'We confirm the board and syllabus code before choosing a biology tutor.' },
  { Icon: Users, t: 'One-to-one, live', d: 'Every lesson is planned around one student, not a class.' },
  { Icon: CheckCircle2, t: 'Free 15-minute orientation', d: 'Included with the first paid lesson.' },
  { Icon: Video, t: 'Recorded lessons', d: 'Rewatch a hard topic before a test.' },
  { Icon: CalendarCheck, t: 'Monthly parent check-ins', d: 'An academic coordinator reviews progress and past-paper scores with you.' },
  { Icon: MessageCircle, t: 'Easy to start', d: 'Message us on WhatsApp or use the contact form.' },
];

const FAQS = [
  { q: 'How can a biology tutor in Al Ain help with topics my child finds complex?', a: 'By finding the exact point where understanding breaks down. In a topic such as the kidney, a student may know every term but not why glucose is reabsorbed while urea is not. The tutor takes the process apart, draws it step by step with your child, and then checks it with exam questions set in a different context, so the understanding holds when the wording changes.' },
  { q: 'Is biology tuition in Al Ain available online?', a: 'Yes. Ustaad’s biology lessons are live, one-to-one and online, so your child learns from home in Al Ain with a tutor matched to their board. We do not offer in-person home visits. Teaching online lets us choose a biology specialist for your child’s course rather than whoever lives nearby. At home your child needs a device with a camera, paper and a pencil for diagrams, and a quiet room.' },
  { q: 'Which biology topics can students get help with?', a: 'Any topic on your child’s syllabus: cells and microscopy, transport in plants and animals, enzymes, genetics and inheritance, human physiology and homeostasis, ecology, evolution, reproduction, and the practical skills tested on paper. At A-Level, IB and AP this extends to biochemistry, gene expression and statistical tests.' },
  { q: 'Is biology tutoring available for IGCSE and A-Level students?', a: 'Yes. We teach Cambridge and Edexcel IGCSE Biology, GCSE Biology on AQA, Edexcel and OCR (separate Biology or the biology in Combined Science), and A-Level Biology on Cambridge, Edexcel and OxfordAQA. IB Biology SL and HL and AP Biology are taught too. Tell us the board when you enquire, because the papers and practical requirements differ.' },
  { q: 'How can my child prepare better for biology exams?', a: 'Three habits make the biggest difference. Test recall instead of rereading notes, for example by drawing a diagram from memory and then checking it. Practise past-paper questions and mark them with the official mark scheme, noting the exact words that earn credit. And read the examiner report for each paper, which lists the mistakes most students made. A tutor builds these habits into every week rather than leaving them for the month before exams.' },
  { q: 'Can a tutor help with biology diagrams and scientific terms?', a: 'Yes, and these are often the quickest marks to win back. For diagrams, students practise clear single-line drawings, ruled label lines that touch the structure, and magnification calculations. For terms, the tutor teaches word roots and the pairs that are often confused, such as mitosis and meiosis or gene and allele, then checks that the terms are used correctly in full answers.' },
  { q: 'What should parents look for when choosing a biology tutor?', a: 'Check that the tutor knows your child’s exact board and papers, can explain a hard idea simply, gets your child talking rather than only listening, and has a clear way of tracking progress. A first lesson shows most of this. At Ustaad, a coordinator matches the tutor to the board and stays in touch with you each month.' },
];

/* ── Small components ────────────────────────────────────────────────── */

/* Faint cell / molecule pattern for section backgrounds */
function BioPattern({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}>
      <defs>
        <pattern id="bio-hex" width="56" height="48" patternUnits="userSpaceOnUse">
          <path d="M14 0 L42 0 L56 24 L42 48 L14 48 L0 24 Z" fill="none" stroke="#0f4a9b" strokeOpacity="0.07" strokeWidth="1" />
          <circle cx="28" cy="24" r="2" fill="#C7A24A" fillOpacity="0.08" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#bio-hex)" />
    </svg>
  );
}

/* Body map for "Explain why a person breathes faster while running": six numbered points on the
   organs involved, joined in order by a dotted line (no arrows). Tapping a point shows that step. */
const BODY_POINTS = [
  { x: 112, y: 214 }, // 1 thigh muscle (cells)
  { x: 46, y: 132 },  // 2 blood vessel in the arm
  { x: 100, y: 30 },  // 3 brain
  { x: 100, y: 138 }, // 4 diaphragm
  { x: 122, y: 92 },  // 5 alveoli in the lung
  { x: 92, y: 108 },  // 6 heart
];

function BodyMap({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const on = (i: number) => active === i;
  const organ = (i: number, base: string) => (on(i) ? '#f0c96a' : base);
  return (
    <svg viewBox="0 0 200 290" className="w-full h-full" role="img" aria-label="Body diagram: the six steps of the answer on the muscles, blood, brain, diaphragm, lungs and heart">
      <defs>
        <radialGradient id="bm-glow"><stop offset="0%" stopColor="#f0c96a" stopOpacity="0.55" /><stop offset="100%" stopColor="#f0c96a" stopOpacity="0" /></radialGradient>
        <linearGradient id="bm-body" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#93c5fd" stopOpacity="0.16" /><stop offset="100%" stopColor="#93c5fd" stopOpacity="0.05" /></linearGradient>
      </defs>
      {/* silhouette */}
      <g fill="url(#bm-body)" stroke="#93c5fd" strokeOpacity="0.5" strokeWidth="1.4">
        <circle cx="100" cy="30" r="21" />
        <path d="M91 50 h18 v9 h-18 z" />
        <path d="M66 62 Q100 54 134 62 L140 150 Q100 162 60 150 Z" />
        <path d="M66 64 Q50 70 46 96 L38 160 Q36 168 44 168 Q50 166 50 158 L60 104 Z" />
        <path d="M134 64 Q150 70 154 96 L162 160 Q164 168 156 168 Q150 166 150 158 L140 104 Z" />
        <path d="M62 150 Q66 200 72 270 Q74 280 86 278 Q92 276 92 268 L98 160 Z" />
        <path d="M138 150 Q134 200 128 270 Q126 280 114 278 Q108 276 108 268 L102 160 Z" />
      </g>
      {/* organs */}
      <path d="M90 22 q5 -8 10 0 q5 -8 10 0 q4 8 -2 12 q-8 6 -16 0 q-6 -4 -2 -12z" fill={organ(2, '#f9a8d4')} fillOpacity="0.85" />
      <ellipse cx="80" cy="96" rx="13" ry="25" fill={organ(4, '#93c5fd')} fillOpacity="0.75" />
      <ellipse cx="120" cy="96" rx="13" ry="25" fill={organ(4, '#93c5fd')} fillOpacity="0.75" />
      <path d="M92 104 q4 -7 9 -2 q5 -5 9 2 q-1 8 -9 14 q-8 -6 -9 -14z" fill={organ(5, '#f87171')} className={on(5) ? 'animate-pulse' : ''} />
      <path d="M68 128 Q100 116 132 128" fill="none" stroke={organ(3, '#93c5fd')} strokeWidth="3" strokeLinecap="round" />
      <path d="M58 70 Q50 100 44 160" fill="none" stroke={organ(1, '#f87171')} strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.9" />
      <ellipse cx="114" cy="206" rx="9" ry="24" fill={organ(0, '#fb923c')} fillOpacity="0.7" />
      {/* the chain, in order */}
      <polyline points={BODY_POINTS.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#f0c96a" strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="3 4" />
      {BODY_POINTS.map((p, i) => (
        <g key={i} onClick={() => onPick(i)} className="cursor-pointer">
          {on(i) && <circle cx={p.x} cy={p.y} r="20" fill="url(#bm-glow)" />}
          <circle cx={p.x} cy={p.y} r="10" fill={on(i) ? '#f0c96a' : '#0a1f3d'} stroke="#f0c96a" strokeWidth="1.6" />
          <text x={p.x} y={p.y + 3.8} textAnchor="middle" fontSize="11" fontWeight="800" fill={on(i) ? '#0a1f3d' : '#f0c96a'}>{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}

function BreathChain() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = window.setInterval(() => setActive(a => (a + 1) % CHAIN.length), 3200);
    return () => window.clearInterval(t);
  }, [auto]);
  const pick = (i: number) => { setAuto(false); setActive(i); };
  const step = CHAIN[active];
  return (
    <div className="relative overflow-hidden h-full rounded-3xl p-3 sm:p-4 text-white shadow-xl" style={{ background: `radial-gradient(120% 90% at 0% 0%, #0f4a9b 0%, ${INK} 55%, #0f3a7a 100%)` }}>
      <span aria-hidden="true" className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[#C7A24A]/15 blur-2xl" />
      <p className="inline-flex items-center gap-1.5 text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#0a1f3d] bg-[#f0c96a] rounded-full px-2.5 py-0.5 mb-1.5"><HeartPulse className="w-3.5 h-3.5" />One question, six linked ideas</p>
      <h3 className="text-[14px] sm:text-[17px] font-extrabold leading-snug mb-2">“Explain why a person breathes faster while running.”</h3>
      <div className="grid grid-cols-[118px_1fr] sm:grid-cols-[160px_1fr] gap-3 items-center">
        <div className="h-[172px] sm:h-[236px]"><BodyMap active={active} onPick={pick} /></div>
        <div>
          {/* mobile: the selected step only */}
          <div className="sm:hidden rounded-2xl bg-white/[0.07] border border-[#f0c96a]/40 p-2.5 min-h-[112px]">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#f0c96a]/80 mb-0.5">{active + 1} / 6</p>
            <p className="text-[13px] font-extrabold text-[#f0c96a] leading-tight mb-1">{step.tag}</p>
            <p className="text-[11.5px] leading-snug text-blue-50/90">{step.t}</p>
          </div>
          <div className="sm:hidden flex gap-1.5 mt-2" role="tablist" aria-label="Steps">
            {CHAIN.map((c, i) => (
              <button key={c.tag} type="button" role="tab" aria-selected={active === i} aria-label={c.tag} onClick={() => pick(i)}
                className={`h-1.5 rounded-full transition-all ${active === i ? 'w-6 bg-[#f0c96a]' : 'w-3 bg-white/25'}`} />
            ))}
          </div>
          {/* desktop: all six, the selected one lit */}
          <ol className="hidden sm:grid grid-cols-2 gap-1.5">
            {CHAIN.map((c, i) => (
              <li key={c.tag}>
                <button type="button" onClick={() => pick(i)} onMouseEnter={() => pick(i)}
                  className={`w-full h-full text-start flex gap-2 rounded-xl px-2 py-1.5 border transition-all ${active === i ? 'bg-[#f0c96a]/15 border-[#f0c96a]/70 shadow-[0_0_0_1px_rgba(240,201,106,0.25)]' : 'bg-white/[0.05] border-white/10 hover:border-white/25'}`}>
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full text-[11px] font-extrabold flex items-center justify-center ${active === i ? 'bg-[#f0c96a] text-[#0a1f3d]' : 'bg-white/10 text-[#f0c96a]'}`}>{i + 1}</span>
                  <span className="text-[11.5px] font-normal leading-snug text-blue-50/85"><b className="font-extrabold text-white">{c.tag}.</b> {c.t}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-1.5 sm:gap-2 mt-2 text-[11px] sm:text-[12px] leading-snug">
        <p className="flex gap-1.5 rounded-xl bg-white/[0.04] border border-dashed border-white/20 px-2.5 py-1.5"><XCircle className="w-4 h-4 flex-shrink-0 text-[#fca5a5] mt-0.5" /><span><b className="text-[#fca5a5]">Memorised answer:</b> “To get more oxygen.” It names no process, so it earns little.</span></p>
        <p className="flex gap-1.5 rounded-xl bg-[#C7A24A]/10 border border-[#f0c96a]/50 px-2.5 py-1.5"><CheckCircle2 className="w-4 h-4 flex-shrink-0 text-[#f0c96a] mt-0.5" /><span><b className="text-[#f0c96a]">Connected answer:</b> links respiration, the blood, the brain and the breathing muscles in order.</span></p>
      </div>
    </div>
  );
}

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

/* Hero backdrop: a faint DNA helix, a plant cell, a leaf with veins, a neuron and the photosynthesis
   word equation written with "=" (no arrows) */
function HeroLife() {
  const rungs = Array.from({ length: 13 }, (_, i) => i);
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="bal-dots" width="34" height="34" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="rgba(120,170,255,0.10)" />
          </pattern>
          <radialGradient id="bal-glow" cx="0.5" cy="0.45" r="0.55">
            <stop offset="0" stopColor="#1e4fa0" stopOpacity="0.35" />
            <stop offset="1" stopColor="#060f22" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="560" fill="url(#bal-dots)" />
        <rect width="1200" height="560" fill="url(#bal-glow)" />

        {/* DNA double helix, left */}
        <g transform="translate(120 40)" opacity="0.5" className="hidden sm:inline">
          {rungs.map((i) => {
            const y = i * 36;
            const x = Math.sin(i * 0.62) * 46;
            return <line key={i} x1={-x} y1={y} x2={x} y2={y} stroke={i % 2 ? 'rgba(240,201,106,0.55)' : 'rgba(147,197,253,0.45)'} strokeWidth="3" strokeLinecap="round" />;
          })}
          <path d={rungs.map((i) => `${i ? 'L' : 'M'}${Math.sin(i * 0.62) * 46} ${i * 36}`).join(' ')} fill="none" stroke="rgba(147,197,253,0.6)" strokeWidth="2.2" />
          <path d={rungs.map((i) => `${i ? 'L' : 'M'}${-Math.sin(i * 0.62) * 46} ${i * 36}`).join(' ')} fill="none" stroke="rgba(147,197,253,0.6)" strokeWidth="2.2" />
        </g>

        {/* plant cell, top right */}
        <g transform="translate(1020 150)" opacity="0.5">
          <rect x="-92" y="-70" width="184" height="140" rx="26" fill="none" stroke="rgba(134,239,172,0.55)" strokeWidth="3" />
          <rect x="-84" y="-62" width="168" height="124" rx="20" fill="rgba(15,74,155,0.12)" stroke="rgba(147,197,253,0.4)" />
          <rect x="-34" y="-38" width="90" height="76" rx="30" fill="rgba(147,197,253,0.12)" stroke="rgba(147,197,253,0.35)" />
          <circle cx="-58" cy="10" r="16" fill="rgba(240,201,106,0.25)" stroke="#f0c96a" strokeOpacity="0.7" />
          {[[-60, -42], [70, -44], [72, 40], [-20, 50]].map(([x, y]) => (
            <ellipse key={`${x}${y}`} cx={x} cy={y} rx="11" ry="6" fill="rgba(134,239,172,0.4)" />
          ))}
        </g>

        {/* leaf with veins, bottom right */}
        <g transform="translate(1080 430) rotate(-28)" opacity="0.42" className="hidden sm:inline">
          <path d="M0 -70 C46 -40 46 40 0 70 C-46 40 -46 -40 0 -70 Z" fill="rgba(134,239,172,0.12)" stroke="rgba(134,239,172,0.6)" strokeWidth="2" />
          <line x1="0" y1="-62" x2="0" y2="66" stroke="rgba(134,239,172,0.6)" strokeWidth="1.6" />
          {[-36, -14, 8, 30].map((y) => (
            <g key={y}><line x1="0" y1={y} x2="24" y2={y - 16} stroke="rgba(134,239,172,0.5)" /><line x1="0" y1={y} x2="-24" y2={y - 16} stroke="rgba(134,239,172,0.5)" /></g>
          ))}
        </g>

        {/* neuron, bottom left */}
        <g transform="translate(300 430)" opacity="0.4" className="hidden sm:inline">
          <circle r="14" fill="rgba(240,201,106,0.3)" stroke="#f0c96a" strokeOpacity="0.7" />
          {[[-40, -26], [-44, 10], [-24, 34], [10, -40]].map(([x, y]) => <line key={`${x}${y}`} x1="0" y1="0" x2={x} y2={y} stroke="rgba(147,197,253,0.55)" strokeWidth="2" />)}
          <path d="M14 4 C80 10 120 -6 190 8" fill="none" stroke="rgba(147,197,253,0.55)" strokeWidth="2.4" />
          {[60, 100, 140].map((x) => <rect key={x} x={x - 12} y="-2" width="24" height="10" rx="5" fill="rgba(147,197,253,0.18)" />)}
        </g>

        {/* faint word equation */}
        <g fontFamily="Georgia, serif" fontStyle="italic" fill="rgba(191,219,254,0.18)" fontSize="19" className="hidden sm:inline">
          <text x="640" y="526">6CO₂ + 6H₂O = C₆H₁₂O₆ + 6O₂</text>
          <text x="430" y="86">A–T · C–G</text>
        </g>
      </svg>
    </div>
  );
}

/* Seven areas of biology as tabs */
/* Line drawings for each area of biology, on the navy panel (gold and pale blue, no arrows) */
function AreaArt({ k }: { k: string }) {
  const G = '#f0c96a', B = '#93c5fd';
  const common = { fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  let art: ReactNode = null;
  if (k === 'cells') art = (
    <g {...common}>
      <rect x="14" y="20" width="92" height="80" rx="16" stroke={G} strokeWidth="3" />
      <rect x="21" y="27" width="78" height="66" rx="11" stroke={B} strokeWidth="1.6" />
      <rect x="46" y="44" width="36" height="34" rx="9" stroke={B} strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="3 3" />
      <circle cx="36" cy="46" r="9" stroke={G} strokeWidth="2.2" /><circle cx="36" cy="46" r="3" fill={G} />
      <ellipse cx="34" cy="78" rx="7" ry="4" stroke={B} strokeWidth="1.6" /><ellipse cx="88" cy="36" rx="7" ry="4" stroke={B} strokeWidth="1.6" />
    </g>);
  if (k === 'genetics') {
    const strand = (phase: number) => Array.from({ length: 41 }, (_, i) => {
      const y = 10 + i * 2.5;
      return `${(60 + 24 * Math.sin((y / 100) * 2 * Math.PI * 1.5 + phase)).toFixed(1)},${y}`;
    }).join(' ');
    const rungs = [16, 26, 50, 60, 84, 94];
    art = (
      <g {...common}>
        {rungs.map((y, i) => {
          const dx = 24 * Math.sin((y / 100) * 2 * Math.PI * 1.5);
          return <line key={y} x1={60 - dx} x2={60 + dx} y1={y} y2={y} stroke={i % 2 ? B : G} strokeOpacity="0.75" strokeWidth="2" />;
        })}
        <polyline points={strand(0)} stroke={G} strokeWidth="3" />
        <polyline points={strand(Math.PI)} stroke={B} strokeWidth="3" />
      </g>);
  }
  if (k === 'physiology') art = (
    <g {...common}>
      <path d="M60 98 C30 76 18 58 22 42 C26 26 46 22 60 38 C74 22 94 26 98 42 C102 58 90 76 60 98 Z" stroke={G} strokeWidth="3" />
      <path d="M50 30 V14 M62 34 V12 M74 30 V16" stroke={B} strokeWidth="2.4" />
      <path d="M18 64 H40 L46 52 L54 76 L60 60 H102" stroke={B} strokeWidth="2" />
    </g>);
  if (k === 'plants') art = (
    <g {...common}>
      <circle cx="94" cy="24" r="10" stroke={G} strokeWidth="2.4" />
      {[0, 60, 120, 180, 240, 300].map(d => <line key={d} x1={94 + 14 * Math.cos(d * Math.PI / 180)} y1={24 + 14 * Math.sin(d * Math.PI / 180)} x2={94 + 19 * Math.cos(d * Math.PI / 180)} y2={24 + 19 * Math.sin(d * Math.PI / 180)} stroke={G} strokeWidth="2" />)}
      <path d="M18 104 C18 60 50 36 84 40 C86 76 62 104 18 104 Z" stroke={B} strokeWidth="3" />
      <path d="M18 104 L70 52 M38 84 L36 66 M38 84 L56 84 M54 68 L52 54 M54 68 L68 68" stroke={G} strokeWidth="1.8" />
    </g>);
  if (k === 'ecology') art = (
    <g {...common}>
      <path d="M60 14 L76 44 H44 Z" stroke={G} strokeWidth="2.6" />
      <path d="M40 50 H80 L94 76 H26 Z" stroke={B} strokeWidth="2.6" />
      <path d="M22 82 H98 L110 106 H10 Z" stroke={G} strokeOpacity="0.8" strokeWidth="2.6" />
    </g>);
  if (k === 'evolution') art = (
    <g {...common}>
      <path d="M60 108 V74 M60 74 L32 50 M60 74 L88 50 M32 50 L18 24 M32 50 L44 24 M88 50 L76 24 M88 50 L102 30" stroke={B} strokeWidth="2.6" />
      {[[18, 24], [44, 24], [76, 24], [102, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" stroke={G} strokeWidth="2.4" fill={i === 2 ? G : 'none'} />)}
    </g>);
  if (k === 'reproduction') art = (
    <g {...common}>
      <circle cx="34" cy="60" r="25" stroke={G} strokeWidth="2.8" />
      <circle cx="86" cy="60" r="25" stroke={B} strokeWidth="2.8" />
      <path d="M24 50 L34 64 M34 50 L24 64 M36 56 L44 68 M44 56 L36 68" stroke={G} strokeWidth="2" />
      <path d="M76 50 L86 64 M86 50 L76 64 M88 56 L96 68 M96 56 L88 68" stroke={B} strokeWidth="2" />
    </g>);
  return <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">{art}</svg>;
}

function AreaTabs() {
  const [active, setActive] = useState(0);
  const a = AREAS[active];
  return (
    <div className="grid md:grid-cols-12 gap-2 sm:gap-4">
      <div role="tablist" aria-label="Areas of biology" className="md:col-span-4 flex md:flex-col gap-1.5 overflow-x-auto pb-1 md:pb-0 -mx-1 px-1">
        {AREAS.map((x, i) => {
          const on = i === active;
          return (
            <button key={x.key} type="button" role="tab" id={`bal-tab-${x.key}`} aria-selected={on} aria-controls={`bal-panel-${x.key}`} onClick={() => setActive(i)}
              className={`relative flex-shrink-0 flex items-center gap-2.5 rounded-xl border ps-1.5 pe-3 py-1 sm:py-1.5 text-start transition-all ${on ? 'shadow-[0_8px_20px_rgba(15,74,155,0.25)]' : 'hover:border-[#C7A24A] hover:shadow-[0_4px_14px_rgba(15,74,155,0.08)]'}`}
              style={{ borderColor: on ? NAVY : 'rgba(15,74,155,0.14)', background: on ? `linear-gradient(120deg, ${NAVY} 0%, ${INK} 100%)` : '#fff', color: on ? '#fff' : INK }}>
              <span className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center" style={{ background: on ? 'rgba(240,201,106,0.16)' : 'rgba(15,74,155,0.07)' }}>
                <x.Icon className="w-4 h-4" style={{ color: on ? '#f0c96a' : NAVY }} aria-hidden="true" />
              </span>
              <span className="text-[12.5px] sm:text-[13.5px] font-bold leading-tight whitespace-nowrap md:whitespace-normal md:flex-1">{x.name}</span>
              <span className={`hidden md:inline text-[10.5px] font-extrabold tabular-nums ${on ? 'text-[#f0c96a]' : 'text-[#8a6a1f]/70'}`}>{String(i + 1).padStart(2, '0')}</span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`bal-panel-${a.key}`} aria-labelledby={`bal-tab-${a.key}`} className="md:col-span-8 rounded-3xl bg-white border border-[#e3e9f2] p-2 sm:p-2.5 shadow-[0_16px_36px_rgba(10,31,61,0.08)]">
        <motion.div key={a.key} className="h-full flex flex-col" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          <div className="relative overflow-hidden rounded-2xl px-3 py-2.5 sm:px-5 sm:py-4 text-white flex gap-3 sm:gap-5 items-center" style={{ background: `radial-gradient(120% 120% at 100% 0%, ${NAVY} 0%, ${INK} 70%)` }}>
            <span aria-hidden="true" className="absolute -left-8 -bottom-10 w-32 h-32 rounded-full bg-[#C7A24A]/10 blur-2xl" />
            <div className="relative flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center bg-[#f0c96a] text-[#0a1f3d]"><a.Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" /></span>
                <h3 className="text-[15px] sm:text-[19px] font-extrabold leading-tight">{a.name}</h3>
              </div>
              <p className="text-[12px] sm:text-[13.5px] text-blue-50/85 leading-snug sm:leading-relaxed">{a.learn}</p>
            </div>
            <div className="relative flex-shrink-0 w-[68px] h-[68px] sm:w-[118px] sm:h-[118px] rounded-2xl bg-white/[0.04] border border-white/10 p-1.5 sm:p-2"><AreaArt k={a.key} /></div>
          </div>
          <div className="flex-1 grid sm:grid-cols-3 gap-1.5 sm:gap-2 mt-1.5 sm:mt-2">
            {[
              { h: 'The idea that unlocks it', v: a.idea, Icon: Lightbulb, c: NAVY, bg: '#eef3fb' },
              { h: 'Diagrams to master', v: a.draw, Icon: PenTool, c: '#8a6a1f', bg: '#f8f2e2' },
              { h: 'Where answers go wrong', v: a.trap, Icon: AlertTriangle, c: '#9b2c2c', bg: '#fbeeee' },
            ].map((b) => (
              <div key={b.h} className="rounded-xl bg-[#f7f9fc] border border-[#eef2f7] px-2.5 py-2 sm:p-3">
                <p className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.1em] mb-0.5 sm:mb-1" style={{ color: b.c }}>
                  <span className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: b.bg }}><b.Icon className="w-3 h-3" aria-hidden="true" /></span>{b.h}
                </p>
                <p className="text-[12px] sm:text-[12.5px] text-[#334155] leading-snug">{b.v}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* Label-the-cell self-test: plain leader lines, no arrows */
function LabelCell() {
  const [shown, setShown] = useState<Set<number>>(new Set());
  const all = shown.size === CELL_PARTS.length;
  const toggle = (n: number) => setShown((s) => { const c = new Set(s); if (c.has(n)) c.delete(n); else c.add(n); return c; });
  const pins = [
    { n: 1, x1: 66, y1: 62, px: 22, py: 44 },
    { n: 2, x1: 82, y1: 122, px: 22, py: 122 },
    { n: 3, x1: 60, y1: 172, px: 22, py: 196 },
    { n: 4, x1: 236, y1: 60, px: 298, py: 44 },
    { n: 5, x1: 206, y1: 112, px: 298, py: 112 },
    { n: 6, x1: 242, y1: 184, px: 298, py: 196 },
  ];
  return (
    <div className="rounded-2xl bg-white border border-[#e3e9f2] p-3 sm:p-4 shadow-[0_16px_36px_rgba(10,31,61,0.06)]">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <h3 className="text-[13.5px] sm:text-[15px] font-extrabold text-[#0a1f3d]">Try it: label a plant cell</h3>
        <button type="button" onClick={() => setShown(all ? new Set() : new Set(CELL_PARTS.map((p) => p.n)))}
          className="text-[11.5px] sm:text-[12.5px] font-bold text-[#0f4a9b] rounded-full border border-[#0f4a9b]/25 px-3 py-1 hover:bg-[#0f4a9b]/[0.06]">
          {all ? 'Hide answers' : 'Show all answers'}
        </button>
      </div>
      <div className="grid grid-cols-5 gap-2 items-center">
        <svg viewBox="0 0 320 240" className="col-span-2 sm:col-span-5 w-full h-auto" role="img" aria-label="Diagram of a plant cell with six numbered parts to label">
          <rect x="60" y="30" width="200" height="180" rx="26" fill="#ecfdf5" stroke="#15803d" strokeWidth="5" />
          <rect x="67" y="37" width="186" height="166" rx="20" fill="#f7fdf9" stroke="#4ade80" strokeWidth="1.6" />
          <rect x="112" y="70" width="98" height="98" rx="38" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.6" />
          <circle cx="92" cy="122" r="17" fill="#e9d5a5" stroke="#a8892a" strokeWidth="1.6" />
          <circle cx="95" cy="118" r="5" fill="#a8892a" opacity="0.6" />
          {[[236, 60], [150, 52], [228, 146], [150, 188], [96, 170]].map(([x, y]) => (
            <g key={`${x}${y}`}><ellipse cx={x} cy={y} rx="12" ry="6.5" fill="#22c55e" opacity="0.85" />
              <line x1={x - 7} y1={y} x2={x + 7} y2={y} stroke="#166534" strokeWidth="1" /></g>
          ))}
          <ellipse cx="236" cy="184" rx="11" ry="6" fill="#fca5a5" stroke="#b91c1c" strokeWidth="1" />
          <path d="M228 184 q3 -4 5 0 t5 0 t5 0" fill="none" stroke="#b91c1c" strokeWidth="1" />
          {pins.map((p) => (
            <g key={p.n}>
              <line x1={p.x1} y1={p.y1} x2={p.px} y2={p.py} stroke="#0a1f3d" strokeWidth="1.2" />
              <circle cx={p.px} cy={p.py} r="11" fill={shown.has(p.n) ? NAVY : '#fff'} stroke={NAVY} strokeWidth="1.6" />
              <text x={p.px} y={p.py + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={shown.has(p.n) ? '#fff' : NAVY} fontFamily="Inter, system-ui">{p.n}</text>
            </g>
          ))}
        </svg>
        <ul className="col-span-3 sm:col-span-5 grid sm:grid-cols-2 gap-1 sm:gap-1.5">
          {CELL_PARTS.map((p) => {
            const on = shown.has(p.n);
            return (
              <li key={p.n}>
                <button type="button" onClick={() => toggle(p.n)} aria-expanded={on}
                  className="w-full flex items-start gap-2 rounded-lg border border-[#eef2f7] bg-[#f7f9fc] px-2 py-1 sm:py-1.5 text-start hover:border-[#0f4a9b]/30">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full text-[10.5px] font-extrabold flex items-center justify-center" style={{ background: on ? NAVY : 'rgba(15,74,155,0.1)', color: on ? '#fff' : NAVY }}>{p.n}</span>
                  <span className="text-[11.5px] sm:text-[12.5px] leading-snug">
                    {on ? <><b className="text-[#0a1f3d]">{p.name}.</b> <span className="hidden sm:inline text-[#4a5a72]">{p.job}</span></> : <span className="text-[#56657a]">Tap to check</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default function BiologyTutorAlAinPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://ustaad.ae${URL_PATH}#service`,
    name: 'Biology Tutor in Al Ain',
    serviceType: 'Biology tutoring',
    description: DESCRIPTION,
    url: `https://ustaad.ae${URL_PATH}`,
    image: `https://ustaad.ae${OG_IMG}`,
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
        ogImage={OG_IMG}
        placename="Al Ain, Abu Dhabi, UAE"
        schema={[
          breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Biology', url: '/biology' }, { name: 'Biology Tutor Al Ain', url: URL_PATH }]),
          serviceSchema,
          faqSchema(FAQS),
        ]}
      />

      {/* ── 01 HERO ── */}
      <section className="relative -mt-10 overflow-hidden bg-[#060f22] flex flex-col items-center justify-center pt-16 pb-10 sm:pt-20 sm:pb-16">
        <HeroLife />
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl w-full">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold text-blue-100/90 bg-white/[0.08] border border-white/15 mb-3 shadow-sm">
            AL AIN | IGCSE · GCSE · A-LEVEL · IB · AP | LIVE ONLINE 1-TO-1
          </div>
          <h1 className="font-extrabold tracking-tight text-white leading-[1.14] mb-3 text-[clamp(1.75rem,4.2vw,3rem)] max-w-3xl">
            Biology Tutor in Al Ain,{' '}
            <span style={GOLD_TEXT}>from cells to whole ecosystems</span>
          </h1>
          <p className="text-blue-100/85 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl mb-5 px-4 font-medium">
            Personalised one-to-one biology tuition, taught live online by a specialist in your child’s exam board. Each lesson turns long lists of facts into processes your child can picture, draw and explain, from how a cell works to how genes are inherited.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full px-4 mb-4">
            <a href={BOOKING} className="inline-flex items-center justify-center gap-2 w-full max-w-[290px] sm:w-auto sm:max-w-none sm:min-w-[220px] px-7 h-11 rounded-full font-bold text-xs sm:text-sm text-white transition-all hover:-translate-y-0.5 shadow-lg"
              style={{ background: 'linear-gradient(135deg,#1e5bb3,#0f4a9b,#0a3a79)', boxShadow: '0 4px 16px rgba(15,74,155,0.5)' }}>
              Book Your First Session
            </a>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 w-full max-w-[290px] sm:w-auto sm:max-w-none sm:min-w-[220px] px-6 h-11 rounded-full font-bold text-xs sm:text-sm text-white bg-[#0a6e62] hover:bg-[#075e54] transition-all hover:-translate-y-0.5 shadow-md">
              <MessageCircle className="w-4 h-4" /> WhatsApp Us
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs text-blue-200/75">
            {['Tutor matched to your exam board', 'Free 15-min orientation with a paid lesson', 'Lessons recorded to rewatch'].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#f0c96a]" /> {t}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      <StatsBar />

      {/* ── 02 BEYOND MEMORISATION ── */}
      <section className="relative py-5 sm:py-7 bg-gradient-to-b from-white to-[#f4f7fc] overflow-hidden">
        <BioPattern />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Beyond memorisation"
            title="Why biology needs more than memorising"
            intro="Biology looks like a memory subject, so many students learn definitions and stop there. Exams then ask them to connect those facts. One short question can draw on cells, blood, nerves and muscles at once."
            short="Exams ask students to connect facts, not only recall them."
          />
          <div className="grid lg:grid-cols-12 gap-2.5 sm:gap-4 items-stretch">
            <ul className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-1.5 sm:gap-2">
              {CHALLENGES.map(({ t, d, tag, Icon }, i) => (
                <li key={t} className="group relative flex gap-2.5 sm:gap-3 rounded-2xl border border-[#e3e9f2] bg-white/90 backdrop-blur px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_2px_10px_rgba(15,74,155,0.06)] hover:shadow-[0_6px_20px_rgba(15,74,155,0.14)] hover:border-[#C7A24A] transition-all">
                  <span className="relative flex-shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-white shadow-md" style={{ background: 'radial-gradient(circle at 30% 30%, #2f6fc4 0%, #0f4a9b 55%, #0a1f3d 100%)' }}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="absolute -bottom-1 -end-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#C7A24A] text-[#0a1f3d] text-[9px] sm:text-[10px] font-extrabold flex items-center justify-center ring-2 ring-white">{i + 1}</span>
                  </span>
                  <div className="min-w-0">
                    <span className="sm:hidden inline-block text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#8a6a1f] bg-[#f6eed8] rounded-full px-1.5 py-px mb-0.5">{tag}</span>
                    <h3 className="text-[12px] sm:text-[14px] font-extrabold text-[#0a1f3d] leading-tight mb-0.5 sm:flex sm:flex-wrap sm:items-center sm:gap-x-2">{t}<span className="hidden sm:inline-block text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-[#8a6a1f] bg-[#f6eed8] rounded-full px-2 py-px">{tag}</span></h3>
                    <p className="hidden sm:block text-[12px] text-[#4a5a72] leading-snug">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="lg:col-span-7"><BreathChain /></div>
          </div>
        </div>
      </section>

      {/* ── 03 AREAS OF BIOLOGY ── */}
      <section className="relative py-5 sm:py-7 bg-[#f4f7fc] overflow-hidden">
        <BioPattern />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="What students learn"
            title="Seven areas of biology, and what makes each one click"
            intro="Almost every school biology course is built from these seven areas. Choose one to see what is taught, the idea that makes it make sense, the diagrams to master and where answers usually go wrong. Exact content depends on the board, so the tutor works from your child’s specification."
            short="Choose an area to see what is taught and where answers go wrong."
          />
          <AreaTabs />
        </div>
      </section>

      {/* ── 04 LEVELS ── */}
      <section className="py-5 sm:py-7 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Every level we teach"
            title="How far one topic goes: DNA from Year 7 to the IB"
            intro={<>The same topic returns at every stage, each time in more depth and examined in a different way. Following DNA through the levels shows what changes. More on each course: <a href="/igcse-tutor-al-ain" className={linkCls}>IGCSE in Al Ain</a>, <a href="/gcse-tutor-al-ain" className={linkCls}>GCSE</a>, <a href="/a-level-tutor-al-ain" className={linkCls}>A-Level</a> and <a href="/ib-tutor-al-ain" className={linkCls}>the IB</a>.</>}
            short="One topic, DNA, followed through every level."
          />
          <ol className="flex flex-col gap-1.5 sm:gap-2">
            {LEVELS.map((l, i) => (
              <li key={l.level} className="relative rounded-2xl border border-[#e3e9f2] bg-[#f7f9fc] px-3 py-2 sm:px-4 sm:py-3 grid sm:grid-cols-12 gap-x-4 gap-y-0.5 overflow-hidden">
                <span className="absolute inset-y-0 start-0 rounded-s-2xl" style={{ width: `${4 + i * 2}px`, background: GOLD }} aria-hidden="true" />
                <div className="sm:col-span-3 ps-1.5">
                  <h3 className="text-[13.5px] sm:text-[15px] font-extrabold text-[#0a1f3d] leading-tight">{l.level}</h3>
                  <p className="text-[11px] sm:text-[12px] text-[#56657a] leading-tight">{l.who}</p>
                </div>
                <p className="sm:col-span-5 text-[12px] sm:text-[13px] text-[#334155] leading-snug ps-1.5 sm:ps-0"><b className="text-[#0f4a9b]">DNA here: </b>{l.dna}</p>
                <p className="hidden sm:block sm:col-span-4 text-[12px] sm:text-[13px] text-[#4a5a72] leading-snug"><b className="text-[#8a6a1f]">Assessed by: </b>{l.test}</p>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-center text-[11.5px] sm:text-[12.5px] text-[#56657a]">IB students planning their investigation can read <a href="/blogs/ib-biology-ia-research-question" className={linkCls}>how to choose an IB Biology IA research question</a>.</p>
        </div>
      </section>

      {/* ── 05 STUDY SKILLS ── */}
      <section className="py-5 sm:py-7 bg-[#f4f7fc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Biology study skills"
            title="Five skills that turn knowledge into marks"
            intro={<>Knowing the content is half the job. These five skills decide how much of it reaches the paper, and each one is practised in lessons. For the longest answers, see <a href="/blogs/why-igcse-biology-students-lose-marks-on-6-mark-questions" className={linkCls}>why students lose marks on 6-mark biology questions</a>.</>}
            short="Five skills decide how much of what your child knows reaches the paper."
          />
          <div className="grid lg:grid-cols-12 gap-2.5 sm:gap-4 items-start">
            <div className="lg:col-span-5"><LabelCell /></div>
            <ul className="lg:col-span-7 grid grid-cols-2 gap-1.5 sm:gap-2.5">
              {SKILLS.map(({ Icon, t, d }, i) => (
                <li key={t} className={`rounded-2xl bg-white border border-[#e3e9f2] px-2.5 py-2 sm:p-3.5 ${i === SKILLS.length - 1 ? 'col-span-2' : ''}`}>
                  <div className="flex items-center gap-2 sm:mb-1">
                    <span className="w-7 h-7 rounded-lg bg-[#0f4a9b]/[0.08] flex items-center justify-center flex-shrink-0"><Icon className="w-4 h-4 text-[#0f4a9b]" aria-hidden="true" /></span>
                    <h3 className="text-[12.5px] sm:text-[14.5px] font-extrabold text-[#0a1f3d] leading-tight">{t}</h3>
                  </div>
                  <p className="hidden sm:block text-[13px] text-[#4a5a72] leading-snug">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 06 ONLINE AT HOME ── */}
      <section className="py-5 sm:py-7 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-3 md:gap-6 items-center">
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] mb-2 text-[#8a6a1f]">
              <span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />How lessons work
            </span>
            <h2 className="text-[20px] sm:text-[28px] font-extrabold leading-tight mb-1.5 sm:mb-2 text-[#0a1f3d]">Online biology tuition for Al Ain families</h2>
            <p className="text-[12.5px] sm:text-[14.5px] text-[#4a5a72] leading-snug sm:leading-relaxed mb-2">
              If you are looking for biology home tuition in Al Ain, here is how Ustaad works. Your child learns at home, at their own desk, and the tutor joins over a live video link. Tutors do not travel to students’ houses. Teaching online means we can choose a biology specialist for your child’s exact board instead of whoever happens to live nearby.
            </p>
            <p className="text-[12.5px] sm:text-[14.5px] text-[#4a5a72] leading-snug sm:leading-relaxed">
              Biology works well on screen. Diagrams are drawn and labelled together on a shared whiteboard, and exam questions sit beside their mark schemes.<span className="hidden sm:inline"> Required practicals are examined on paper, so the tutor works through real methods, variables and results tables with your child.</span>
            </p>
          </div>
          <div className="md:col-span-5 rounded-[20px] bg-[#f7f9fc] border border-[#e3e9f2] p-3 sm:p-4">
            <h3 className="text-[13.5px] sm:text-[15px] font-extrabold text-[#0a1f3d] mb-2">What happens on screen</h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2">
              {[
                { Icon: PenTool, t: 'Cells, organs and cycles drawn and labelled together' },
                { Icon: FileText, t: 'Past-paper questions with the mark scheme beside them' },
                { Icon: Video, t: 'A recording of every lesson for revision' },
                { Icon: Laptop, t: 'Only a laptop or tablet with a camera is needed' },
              ].map(({ Icon, t }) => (
                <li key={t} className="flex items-start gap-2 text-[11.5px] sm:text-[13.5px] leading-snug text-[#4a5a72]">
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white border border-[#e3e9f2] flex items-center justify-center flex-shrink-0"><Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0f4a9b]" aria-hidden="true" /></span>
                  <span className="sm:pt-1">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 07 CHOOSING A TUTOR ── */}
      <section className="py-5 sm:py-7 bg-[#f4f7fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="A checklist for parents"
            title="What to look for in a biology tutor"
            intro={<>A first lesson tells you a lot if you know what to watch for. Use these five checks with any biology tutor, ours included. For more general questions, read <a href="/blogs/10-questions-hiring-private-tutor-abu-dhabi" className={linkCls}>our guide to hiring a private tutor</a>.</>}
            short="Five checks to use with any biology tutor."
          />
          <div className="rounded-2xl bg-white border border-[#e3e9f2] overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 bg-[#0a1f3d] text-white text-[11px] font-extrabold uppercase tracking-[0.12em] px-4 py-2">
              <span className="col-span-4">Look for</span><span className="col-span-8">How to check it</span>
            </div>
            <ul>
              {CHECKS.map((c, i) => (
                <li key={c.look} className={`grid sm:grid-cols-12 gap-x-4 px-3 py-2 sm:px-4 sm:py-2.5 ${i ? 'border-t border-[#eef2f7]' : ''}`}>
                  <h3 className="sm:col-span-4 flex items-center gap-2 text-[13px] sm:text-[14.5px] font-extrabold text-[#0a1f3d] leading-tight">
                    <CheckCircle2 className="w-4 h-4 text-[#0a6e62] flex-shrink-0" aria-hidden="true" />{c.look}
                  </h3>
                  <p className="sm:col-span-8 text-[12px] sm:text-[13.5px] text-[#4a5a72] leading-snug ps-6 sm:ps-0">{c.how}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 08 WHY USTAAD ── */}
      <section className="py-5 sm:py-7 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Why Ustaad"
            title="Why families explore biology tuition through Ustaad"
            intro={<>Here is what comes with every biology lesson. The full process is on <a href="/how-it-works" className={linkCls}>how Ustaad works</a>.</>}
          />
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-1.5 sm:gap-3">
            {USTAAD.map(({ Icon, t, d }) => (
              <li key={t} className="rounded-2xl border border-[#e3e9f2] bg-[#f7f9fc] px-2.5 py-2 sm:p-4">
                <Icon className="w-5 h-5 text-[#C7A24A] mb-1" aria-hidden="true" />
                <h3 className="text-[12.5px] sm:text-[14.5px] font-extrabold text-[#0a1f3d] leading-tight mb-0.5">{t}</h3>
                <p className="text-[11.5px] sm:text-[13px] text-[#4a5a72] leading-snug">{d}</p>
              </li>
            ))}
          </ul>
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
              <h2 className="text-xl sm:text-2xl lg:text-[27px] font-extrabold text-[#0a1f3d] leading-tight mb-2">Biology tutoring in Al Ain: common questions</h2>
              <p className="hidden sm:block text-[#4a5a72] text-[13.5px] leading-relaxed">Hard topics, online lessons, courses and boards, exam preparation, diagrams and choosing a tutor.</p>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-1.5 sm:gap-2">
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={faq.q} className="rounded-2xl border bg-white transition-colors" style={{ borderColor: isOpen ? NAVY : 'rgba(15,74,155,0.14)' }}>
                    <button type="button" onClick={() => setOpenFaq(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`bio-al-ain-faq-${i}`}
                      className="w-full flex items-center gap-3 text-start px-3 py-2 sm:px-4 sm:py-2.5">
                      <span className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-extrabold" style={{ background: isOpen ? NAVY : 'rgba(15,74,155,0.08)', color: isOpen ? '#fff' : NAVY }}>{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="flex-1 font-semibold text-[#0a1f3d] text-[13px] sm:text-[14px] leading-snug">{faq.q}</h3>
                      <ChevronDown className="w-4 h-4 text-[#0f4a9b] transition-transform" style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }} />
                    </button>
                    {/* Always in the HTML (indexable); shown when open */}
                    <div id={`bio-al-ain-faq-${i}`} hidden={!isOpen} className="px-4 pb-4 ps-14">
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
            <svg className="absolute -end-6 -bottom-8 w-44 h-44 opacity-20" viewBox="0 0 100 100" aria-hidden="true">
              <rect x="8" y="14" width="84" height="72" rx="16" fill="none" stroke="#f0c96a" strokeWidth="3" />
              <rect x="34" y="30" width="40" height="40" rx="14" fill="none" stroke="#f0c96a" strokeWidth="2" />
              <circle cx="22" cy="50" r="7" fill="#f0c96a" />
            </svg>
            <h2 className="relative text-xl sm:text-2xl lg:text-[26px] font-extrabold mb-2">Find the right biology tutor for your child</h2>
            <p className="relative text-blue-100/85 text-sm leading-relaxed max-w-lg mx-auto mb-5">
              Send us your child’s year or grade, exam board and the biology topics that feel hard. We match a tutor, and your first paid lesson includes a free 15-minute orientation.
            </p>
            <div className="relative flex flex-col sm:flex-row justify-center items-center gap-2.5">
              <a href={BOOKING} className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[190px] h-10 px-6 rounded-full font-bold text-sm text-white shadow-md hover:brightness-110 transition" style={{ background: GOLD }}>Book a Biology Lesson</a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[190px] h-10 px-6 rounded-full font-bold text-sm text-white bg-[#0a6e62] hover:bg-[#075e54] shadow-md transition">
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 11 RELATED ── */}
      <section className="py-5 sm:py-7 bg-[#f4f7fc] border-t border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg sm:text-2xl font-extrabold text-[#0a1f3d] mb-1">Related biology guides and Al Ain pages</h2>
          <p className="text-[12.5px] sm:text-sm text-[#4a5a72] mb-2.5 sm:mb-4">Biology in other cities, the other Al Ain sciences and reading for exam season.</p>
          <div className="grid md:grid-cols-3 gap-2 sm:gap-4">
            {[
              { head: 'Biology', links: [
                { label: 'Biology Tutoring UAE', href: '/biology', note: 'Every emirate and board' },
                { label: 'Biology Tutor Dubai', href: '/biology-tutor-dubai', note: 'Dubai families' },
                { label: 'Biology Tutor Abu Dhabi', href: '/biology-tutor-abu-dhabi', note: 'Abu Dhabi city' },
                { label: 'AP courses', href: '/ap', note: 'Including AP Biology' },
              ] },
              { head: 'Al Ain tutoring', links: [
                { label: 'Chemistry Tutor Al Ain', href: '/chemistry-tutor-al-ain', note: 'The chemistry behind biochemistry' },
                { label: 'Physics Tutor Al Ain', href: '/physics-tutor-al-ain', note: 'The third science' },
                { label: 'IGCSE Tutor Al Ain', href: '/igcse-tutor-al-ain', note: 'Cambridge and Edexcel' },
                { label: 'GCSE Tutor Al Ain', href: '/gcse-tutor-al-ain', note: 'Separate or Combined Science' },
                { label: 'A-Level Tutor Al Ain', href: '/a-level-tutor-al-ain', note: 'Year 12 and 13' },
                { label: 'IB Tutor Al Ain', href: '/ib-tutor-al-ain', note: 'MYP and Diploma' },
              ] },
              { head: 'Biology reading', links: [
                { label: '6-mark biology questions', href: '/blogs/why-igcse-biology-students-lose-marks-on-6-mark-questions', note: 'Where IGCSE marks go' },
                { label: 'IB Biology IA research question', href: '/blogs/ib-biology-ia-research-question', note: 'Getting the IA started' },
                { label: 'Reading examiner reports', href: '/blogs/how-to-read-examiner-reports-igcse-a-level', note: 'What examiners say' },
                { label: 'Contact Ustaad', href: '/contact#form', note: 'Ask about a biology tutor' },
              ] },
            ].map((g) => (
              <div key={g.head} className="rounded-2xl bg-white border border-[#e3e9f2] p-2.5 sm:p-4">
                <h3 className="text-[11px] font-extrabold uppercase tracking-[0.13em] text-[#8a6a1f] mb-2">{g.head}</h3>
                <div className="grid grid-cols-2 md:grid-cols-1 gap-1.5 sm:gap-2">
                  {g.links.map((l) => (
                    <a key={l.href} href={l.href} className="group rounded-xl border border-[#eef2f7] bg-[#f7f9fc] px-2.5 py-1.5 sm:px-3 sm:py-2 hover:border-[#0f4a9b]/40 hover:bg-white transition-colors">
                      <span className="block text-[12.5px] sm:text-[13.5px] font-bold text-[#0a1f3d] group-hover:text-[#0f4a9b] leading-tight">{l.label}</span>
                      <span className="hidden sm:block text-[12px] text-[#56657a] leading-tight mt-0.5">{l.note}</span>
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
