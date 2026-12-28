import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  ChevronDown, MessageCircle, CheckCircle2, Microscope, Dna, HeartPulse, Leaf, Trees, Bird,
  PenTool, BookOpen, ListOrdered, LineChart, ClipboardCheck, Laptop, FileText, Video, CalendarCheck, Target, Users,
  XCircle, Lightbulb, AlertTriangle,
} from 'lucide-react';
import { Layout, StatsBar } from './shared';
import SEOHead from './shared/SEOHead';
import { HeroLife, BodyMap, ChallengeIcon } from './BiologyArt';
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
 * - This page: one exam question traced across six linked ideas, six areas of biology as tabs,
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

const TITLE = 'Biology Tutor Al Ain | 1-to-1 Online Lessons, Every Board';
const DESCRIPTION = 'Biology tutor in Al Ain: online 1-to-1 lessons that make cells, genetics and physiology make sense, with diagrams, key terms and exam practice.';

const NAVY = '#0f4a9b';
const INK = '#0a1f3d';
const GOLD = 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)';
const GOLD_TEXT = { background: 'linear-gradient(92deg,#f0c96a 0%,#fde68a 50%,#C7A24A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' } as const;
const linkCls = 'text-[#0f4a9b] font-semibold underline decoration-[#0f4a9b]/30 underline-offset-2 hover:decoration-[#0f4a9b]';

/* ── Content ─────────────────────────────────────────────────────────── */

const CHALLENGES: { t: string; d: string }[] = [
  { t: 'A new language', d: 'Hundreds of new terms, and many sound alike.' },
  { t: 'Systems that depend on each other', d: 'One question can cover breathing, blood and nerves.' },
  { t: 'Processes with an order', d: 'A step in the wrong place costs the mark.' },
  { t: 'Unfamiliar examples', d: 'Exams use organisms your child has never seen.' },
];

const CHAIN = [
  { tag: 'Cells', t: 'Muscle cells respire faster to release more energy for contraction.' },
  { tag: 'Blood', t: 'More carbon dioxide enters the blood, and its pH falls.' },
  { tag: 'Nervous system', t: 'Receptors detect the change, and the brain sends more impulses to the breathing muscles.' },
  { tag: 'Breathing', t: 'The diaphragm and intercostal muscles contract faster and more strongly.' },
  { tag: 'Gas exchange', t: 'More oxygen diffuses into the blood at the alveoli, and more carbon dioxide leaves it.' },
  { tag: 'Circulation', t: 'The heart beats faster, so haemoglobin delivers that oxygen to the muscles sooner.' },
];

type Area = { key: string; short: string; name: string; Icon: typeof Microscope; learn: string; idea: string; draw: string; trap: string };
const AREAS: Area[] = [
  {
    key: 'cells', short: 'Cells', name: 'Cell biology', Icon: Microscope,
    learn: 'The parts of a cell and what each one does, how animal, plant and bacterial cells differ, microscopes and magnification, and how substances cross membranes by diffusion, osmosis and active transport.',
    idea: 'Structure explains function. A root hair cell is long and thin because its job is to absorb water.',
    draw: 'Plant and animal cells as seen under a light microscope, and electron micrographs at A-Level and IB.',
    trap: 'Mixing up the cell wall and the cell membrane, and forgetting to convert units when using magnification = image size ÷ actual size.',
  },
  {
    key: 'genetics', short: 'Genetics', name: 'Genetics and inheritance', Icon: Dna,
    learn: 'DNA, genes and alleles, how characteristics pass from parents to children, genetic crosses, mutation, and at higher levels how a gene is used to make a protein.',
    idea: 'The genotype is the set of instructions. The phenotype is what those instructions produce in a particular environment.',
    draw: 'Punnett squares and family pedigree charts.',
    trap: 'Using gene and allele as if they mean the same thing, and drawing a cross without first writing the parents’ gametes.',
  },
  {
    key: 'physiology', short: 'Physiology', name: 'Human physiology', Icon: HeartPulse,
    learn: 'Digestion, breathing, circulation, the nervous and hormone systems, homeostasis and defence against disease, each studied as a system that keeps cells alive.',
    idea: 'Every organ system supplies or protects cells: oxygen and glucose in, waste out, and conditions kept steady.',
    draw: 'The heart and its vessels, the gas exchange system, a reflex arc and the nephron.',
    trap: 'Writing that the heart “pumps oxygen”, or that every artery carries oxygenated blood (the pulmonary artery does not).',
  },
  {
    key: 'plants', short: 'Plants', name: 'Plant biology and photosynthesis', Icon: Leaf,
    learn: 'Photosynthesis and the factors that limit its rate, the structure of a leaf, transport in xylem and phloem, transpiration, and how plants respond to light and gravity.',
    idea: 'A leaf is built to capture light and exchange gases, and losing water is the price it pays for that.',
    draw: 'A leaf cross-section, and graphs of photosynthesis rate against light intensity.',
    trap: 'Saying that plants do not respire, or describing a limiting-factor graph without naming what limits the rate on the flat part.',
  },
  {
    key: 'ecology', short: 'Ecology', name: 'Ecology and ecosystems', Icon: Trees,
    learn: 'Food chains and webs, energy transfer between feeding levels, the carbon and nitrogen cycles, sampling with quadrats, and how human activity affects ecosystems.',
    idea: 'Energy passes through an ecosystem and some is lost at every level, while matter is recycled again and again.',
    draw: 'Pyramids of numbers and biomass, and the stages of a nutrient cycle.',
    trap: 'Saying energy is “made” or “used up”, and confusing a population with a community.',
  },
  {
    key: 'evolution', short: 'Evolution', name: 'Evolution and adaptation', Icon: Bird,
    learn: 'Variation, natural selection, adaptation, how new species form, classification, and the evidence for evolution, including antibiotic resistance in bacteria.',
    idea: 'Individuals do not evolve. Variation is already there, and the environment decides which variants survive and reproduce.',
    draw: 'Classification keys and evolutionary trees.',
    trap: 'Writing that bacteria “become resistant because they need to”, instead of explaining selection of a mutation that was already present.',
  },
];

const LEVELS = [
  {
    level: 'Lower secondary', short: 'Year 7 to 9',  who: 'Year 7 to 9 · Grade 6 to 8 · IB MYP',
    dna: 'Cells have a nucleus that holds genetic material, and children inherit features from both parents.',
    test: 'School tests with short recall questions, simple explanations and first practical write-ups.',
  },
  {
    level: 'GCSE and IGCSE', short: 'GCSE',  who: 'Year 10 and 11 · Cambridge, Edexcel, AQA, OCR',
    dna: 'DNA is a double helix, and a gene is a section of it that codes for a protein. Alleles, genetic crosses and mutation, with an outline of how proteins are made.',
    test: 'Structured questions, data and practical questions, and longer 6-mark explanations.',
  },
  {
    level: 'A-Level', short: 'A-Level',  who: 'Year 12 and 13 · Cambridge, Edexcel, OxfordAQA',
    dna: 'DNA replication, transcription and translation, how genes are switched on and off, and genetic technology.',
    test: 'Long papers set in unfamiliar contexts, data analysis, statistical tests and practical skills.',
  },
  {
    level: 'IB Biology SL and HL', short: 'IB',  who: 'IB Diploma, Year 12 and 13',
    dna: 'DNA structure, replication and protein synthesis, with HL going further into how gene expression is controlled.',
    test: 'Papers with data-based questions, plus the Internal Assessment, a student’s own investigation.',
  },
  {
    level: 'AP Biology', short: 'AP',  who: 'American curriculum, Grade 11 and 12',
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
  { Icon: PenTool, s: 'Labelled diagrams', t: 'Drawing and labelling diagrams', d: 'Clear single-line drawings, ruled label lines that touch the structure, and magnification worked out with units.' },
  { Icon: BookOpen, s: 'Precise key terms', t: 'Using terms precisely', d: 'Word roots first, then the pairs that get confused: mitosis and meiosis, gene and allele, xylem and phloem.' },
  { Icon: ListOrdered, s: 'Processes in order', t: 'Explaining processes in order', d: 'Retelling a process such as protein synthesis out loud, step by step, before writing it down.' },
  { Icon: LineChart, s: 'Graphs and results', t: 'Reading graphs and results', d: 'Describing a trend with figures, spotting anomalies, and naming the variables and controls in an experiment.' },
  { Icon: ClipboardCheck, s: 'Exam command words', t: 'Structured and application questions', d: 'Matching command words such as describe, explain and suggest to what the mark scheme rewards.' },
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
  { q: 'Is biology tuition in Al Ain available online?', a: 'Yes. Every lesson is live and one-to-one over video, and your child joins from home. Ustaad does not send tutors to houses in Al Ain or anywhere else. Before the first lesson, have plain paper and a pencil ready for diagrams, and choose a quiet room where your child can explain answers out loud.' },
  { q: 'Which biology topics can students get help with?', a: 'Any topic on your child’s syllabus: cells and microscopy, transport in plants and animals, enzymes, genetics and inheritance, human physiology and homeostasis, ecology, evolution, reproduction, and the practical skills tested on paper. At A-Level, IB and AP this extends to biochemistry, gene expression and statistical tests.' },
  { q: 'Which boards and papers does the Al Ain biology tutor cover?', a: 'Cambridge IGCSE Biology (0610) and Edexcel International GCSE Biology (4BI1); GCSE Biology on AQA (8461), Edexcel (1BI0) and OCR Gateway (J247), including the biology in Combined Science; Cambridge International A-Level Biology (9700), Edexcel International A-Level Biology and OxfordAQA International A-Level Biology (9610); IB Biology SL and HL; and AP Biology. Send us the code on your child’s timetable or report, and the tutor plans around those papers.' },
  { q: 'How can my child prepare better for biology exams?', a: 'Three habits make the biggest difference. Test recall instead of rereading notes, for example by drawing a diagram from memory and then checking it. Practise past-paper questions and mark them with the official mark scheme, noting the exact words that earn credit. And read the examiner report for each paper, which lists the mistakes most students made. A tutor builds these habits into every week rather than leaving them for the month before exams.' },
  { q: 'My child’s school sits Paper 6, not the lab exam. Does that change the lessons?', a: 'A little. Cambridge IGCSE Paper 6, the Alternative to Practical, tests practical skills in writing: planning a method, naming variables, drawing results tables and reading graphs. The tutor works through past Paper 6 questions so your child learns to describe an experiment they may never have run. Students sitting the Paper 5 lab test practise the same skills, plus what to record during the practical itself.' },
  { q: 'What happens at the monthly parent check-in?', a: 'An academic coordinator goes through the month with you: the topics covered, your child’s past-paper scores, and where marks are still being lost. You hear what the next few weeks of lessons will focus on, and you can raise anything about the lessons or the tutor at the same time.' },
];

/* ── Small components ────────────────────────────────────────────────── */

function BreathChain() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = window.setInterval(() => setActive(a => (a + 1) % CHAIN.length), 3500);
    return () => window.clearInterval(t);
  }, [auto]);
  const pick = (i: number) => { setAuto(false); setActive(i); };
  const step = CHAIN[active];
  return (
    <div className="relative overflow-hidden rounded-3xl p-4 sm:p-5 lg:px-7 text-white shadow-xl" style={{ background: `radial-gradient(120% 120% at 100% 0%, ${NAVY} 0%, ${INK} 65%)` }}>
      <div className="grid grid-cols-[104px_1fr] sm:grid-cols-[150px_1fr] lg:grid-cols-[150px_1fr_240px] gap-4 sm:gap-5 items-center">
        <div className="h-[150px] sm:h-[220px] row-span-2 lg:row-span-1"><BodyMap active={active} onPick={pick} /></div>
        <div className="min-w-0">
          <p className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#f0c96a] mb-1">One question, six linked ideas</p>
          <h3 className="text-[14px] sm:text-[19px] font-extrabold leading-snug mb-2 sm:mb-4">“Explain why a person breathes faster while running.”</h3>
          <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-2 sm:mb-3" role="tablist" aria-label="Steps">
            {CHAIN.map((c, i) => (
              <button key={c.tag} type="button" role="tab" aria-selected={active === i} onClick={() => pick(i)}
                className={`rounded-full text-[10.5px] sm:text-[11.5px] font-bold px-2 py-0.5 sm:py-1 border transition-colors ${active === i ? 'bg-[#f0c96a] border-[#f0c96a] text-[#0a1f3d]' : 'border-white/20 text-blue-100/80 hover:border-[#f0c96a]/60'}`}>
                <span className="sm:hidden">{i + 1}</span><span className="hidden sm:inline">{i + 1}. {c.tag}</span>
              </button>
            ))}
          </div>
          <motion.p key={active} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="text-[12.5px] sm:text-[15px] leading-snug sm:leading-relaxed text-blue-50/90 min-h-[54px] sm:min-h-[48px]">
            <b className="text-[#f0c96a]">{step.tag}.</b> {step.t}
          </motion.p>
        </div>
        <div className="col-span-2 sm:col-span-1 sm:col-start-2 lg:col-start-auto grid grid-cols-2 lg:grid-cols-1 gap-2 text-[11px] sm:text-[12.5px] leading-snug">
          <p className="flex gap-2 rounded-2xl bg-white/[0.05] px-3 py-2"><XCircle className="w-4 h-4 flex-shrink-0 text-[#fca5a5] mt-0.5" /><span><b className="text-[#fca5a5]">Memorised answer:</b> “To get more oxygen.” It names no process, so it earns little.</span></p>
          <p className="flex gap-2 rounded-2xl bg-[#C7A24A]/15 px-3 py-2"><CheckCircle2 className="w-4 h-4 flex-shrink-0 text-[#f0c96a] mt-0.5" /><span><b className="text-[#f0c96a]">Connected answer:</b> links respiration, the blood, the brain and the breathing muscles in order.</span></p>
        </div>
      </div>
    </div>
  );
}

function CheckScorecard() {
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const toggle = (i: number) => setSeen(prev => { const n = new Set(prev); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const count = seen.size;
  const all = count === CHECKS.length;
  return (
    <div className="rounded-[22px] overflow-hidden bg-white border border-[#e3e9f2] shadow-[0_18px_44px_rgba(10,31,61,0.08)]">
      <div className="relative flex items-center gap-3 px-3.5 sm:px-5 py-2.5 sm:py-3.5 text-white" style={{ background: `linear-gradient(120deg, ${NAVY} 0%, ${INK} 100%)` }}>
        <span className="hidden sm:flex w-10 h-10 rounded-xl bg-white/10 border border-white/15 items-center justify-center flex-shrink-0"><ClipboardCheck className="w-5 h-5 text-[#f0c96a]" aria-hidden="true" /></span>
        <div className="flex-1 min-w-0 text-start">
          <h3 className="text-[13.5px] sm:text-[16px] font-extrabold leading-tight">First-lesson scorecard</h3>
          <p className="text-[11px] sm:text-[12.5px] text-blue-100/80 leading-snug">{all ? 'All five seen. That is a tutor worth keeping.' : 'Tick each check as you see it in the trial lesson.'}</p>
        </div>
        <div className="flex-shrink-0 text-end">
          <div className="text-[18px] sm:text-[24px] font-extrabold leading-none tabular-nums"><span style={GOLD_TEXT}>{count}</span><span className="text-white/50 text-[13px] sm:text-[15px]"> / {CHECKS.length}</span></div>
          <div className="text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.12em] font-bold text-blue-100/70 mt-0.5">checks seen</div>
        </div>
        <span className="absolute bottom-0 inset-x-0 h-[3px] bg-white/10" aria-hidden="true">
          <span className="block h-full transition-all duration-500 ease-out" style={{ width: `${(count / CHECKS.length) * 100}%`, background: GOLD }} />
        </span>
      </div>
      <ul className="flex sm:grid lg:grid-cols-5 gap-2.5 sm:gap-px sm:bg-[#eef2f7] overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none scroll-px-3 touch-pan-x px-3 py-3 sm:p-0" style={{ scrollbarWidth: 'none' }}>
        {CHECKS.map((c, i) => {
          const on = seen.has(i);
          return (
            <li key={c.look} className="bg-white flex-shrink-0 w-[78%] sm:w-auto snap-start rounded-2xl sm:rounded-none border border-[#e3e9f2] sm:border-0 overflow-hidden">
              <button type="button" onClick={() => toggle(i)} aria-pressed={on}
                className={`w-full h-full text-start flex flex-col sm:flex-row lg:flex-col items-start gap-2 sm:gap-2.5 lg:gap-3 px-3.5 py-3 sm:px-4 sm:py-3 lg:px-4 lg:py-4 transition-colors ${on ? 'bg-[#fbf7ec]' : 'hover:bg-[#f7f9fc]'}`}>
                <span className="flex w-full sm:w-auto lg:w-full items-center justify-between gap-2 flex-shrink-0">
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300"
                    style={on ? { background: GOLD, borderColor: 'transparent', color: '#fff', boxShadow: '0 6px 14px rgba(199,162,74,0.35)' } : { borderColor: 'rgba(15,74,155,0.25)', color: NAVY }}>
                    {on ? <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> : <span className="text-[11px] font-extrabold">{i + 1}</span>}
                  </span>
                  <span className="sm:hidden lg:inline text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8a6a1f]">{on ? 'Seen' : 'Check ' + (i + 1)}</span>
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-[13px] sm:text-[14.5px] font-extrabold text-[#0a1f3d] leading-tight mb-0.5 lg:mb-1.5" role="heading" aria-level={4}>{c.look}</span>
                  <span className="block text-[12px] sm:text-[13px] font-normal text-[#4a5a72] leading-snug">{c.how}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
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

/* Six areas of biology: an inline explorer. A rail of six areas sits beside the chosen area's
   details. Every panel is rendered (hidden until chosen) so all the text is crawlable. */
const areaImg = (k: string) => `/images/biology/areas/biology-${k}.webp`;
const AREA_ALT: Record<string, string> = {
  cells: 'Illustrated plant cell',
  genetics: 'Illustrated DNA double helix',
  physiology: 'Illustrated human heart',
  plants: 'Illustrated green leaf',
  ecology: 'Illustrated ecosystem with trees and water',
  evolution: 'Illustration for evolution and adaptation',
};

function AreaCards() {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = AREAS.length;
  const pick = (i: number) => { setOn(i); tabs.current[i]?.focus(); };
  const onKey = (e: KeyboardEvent) => {
    const rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'ArrowDown') { e.preventDefault(); pick((on + 1) % n); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); pick((on + n - 1) % n); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); pick(rtl ? (on + n - 1) % n : (on + 1) % n); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); pick(rtl ? (on + 1) % n : (on + n - 1) % n); }
  };
  return (
    <div className="grid lg:grid-cols-12 gap-2.5 sm:gap-4 items-stretch">
      {/* rail */}
      <div role="tablist" aria-label="Areas of biology" onKeyDown={onKey}
        className="lg:col-span-4 flex lg:flex-col gap-1.5 sm:gap-2 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none touch-pan-x scroll-px-4 -mx-4 px-4 lg:mx-0 lg:px-0 pb-1 lg:pb-0" style={{ scrollbarWidth: 'none' }}>
        {AREAS.map((x, i) => {
          const act = i === on;
          return (
            <button key={x.key} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`bal-area-tab-${i}`}
              aria-selected={act} aria-controls={`bal-area-panel-${i}`} tabIndex={act ? 0 : -1} onClick={() => setOn(i)}
              className={`group flex-shrink-0 snap-start flex items-center gap-2 sm:gap-3 rounded-2xl p-1 pe-3 sm:p-1.5 sm:pe-4 text-start transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A24A] ${act ? 'bg-[#0a1f3d] border-[#0a1f3d] text-white shadow-[0_10px_24px_rgba(10,31,61,0.25)]' : 'bg-white border-[#e3e9f2] text-[#0a1f3d] hover:border-[#0f4a9b]/40'}`}>
              <img src={areaImg(x.key)} alt="" width={480} height={480} loading="lazy" decoding="async"
                className={`w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl object-cover flex-shrink-0 bg-[#021a42] ${act ? 'ring-2 ring-[#f0c96a]' : ''}`} />
              <span className="min-w-0 flex-1">
                <span className={`block text-[9.5px] sm:text-[10px] font-extrabold tracking-[0.14em] ${act ? 'text-[#f0c96a]' : 'text-[#8a6a1f]'}`}>{String(i + 1).padStart(2, '0')}</span>
                <span className="block text-[12.5px] sm:text-[14px] font-extrabold leading-tight whitespace-nowrap"><span className="lg:hidden">{x.short}</span><span className="hidden lg:inline">{x.name}</span></span>
              </span>
            </button>
          );
        })}
      </div>

      {/* panels */}
      <div className="lg:col-span-8">
        {AREAS.map((a, i) => {
          const rows = [
            { h: 'The idea that unlocks it', v: a.idea, Icon: Lightbulb, c: NAVY, bg: 'rgba(15,74,155,0.06)' },
            { h: 'Diagrams to master', v: a.draw, Icon: PenTool, c: '#8a6a1f', bg: 'rgba(199,162,74,0.10)' },
            { h: 'Where answers go wrong', v: a.trap, Icon: AlertTriangle, c: '#9b2c2c', bg: 'rgba(155,44,44,0.06)' },
          ];
          return (
            <div key={a.key} role="tabpanel" id={`bal-area-panel-${i}`} aria-labelledby={`bal-area-tab-${i}`} hidden={i !== on}
              className="h-full rounded-3xl bg-white border border-[#e3e9f2] shadow-[0_18px_44px_rgba(10,31,61,0.08)] overflow-hidden">
              <div className="flex items-center gap-3 sm:gap-5 px-3.5 py-2.5 sm:p-5 text-white" style={{ background: `radial-gradient(120% 140% at 0% 0%, ${NAVY} 0%, ${INK} 60%, #021a42 100%)` }}>
                <img src={areaImg(a.key)} alt={AREA_ALT[a.key] ?? ''} width={480} height={480} loading="lazy" decoding="async"
                  className="hidden sm:block w-24 h-24 rounded-2xl object-cover flex-shrink-0 ring-1 ring-white/15 shadow-[0_10px_24px_rgba(0,0,0,0.3)]" />
                <div className="min-w-0 text-start">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#f0c96a]">{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</p>
                  <h3 className="text-[15px] sm:text-[21px] font-extrabold leading-tight mb-0.5 sm:mb-1">{a.name}</h3>
                  <p className="text-[11.5px] sm:text-[13px] text-blue-100/85 leading-snug">{a.learn}</p>
                </div>
              </div>
              <ul className="grid md:grid-cols-3 gap-1.5 sm:gap-3 p-2 sm:p-5">
                {rows.map((r) => (
                  <li key={r.h} className="rounded-xl sm:rounded-2xl px-2.5 py-2 sm:p-4 text-start" style={{ background: r.bg }}>
                    <p className="flex items-center gap-1.5 text-[10.5px] sm:text-[12px] font-extrabold uppercase tracking-[0.06em] mb-0.5 sm:mb-1.5" style={{ color: r.c }}>
                      <r.Icon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />{r.h}
                    </p>
                    <p className="text-[11.5px] sm:text-[13.5px] text-[#334155] leading-snug">{r.v}</p>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* Label-the-cell self-test: plain leader lines, no arrows */
function LevelSteps() {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = LEVELS.length;
  const pick = (i: number) => { setOn(i); tabs.current[i]?.focus(); };
  const onKey = (e: KeyboardEvent) => {
    const rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'ArrowDown') { e.preventDefault(); pick((on + 1) % n); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); pick((on + n - 1) % n); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); pick(rtl ? (on + n - 1) % n : (on + 1) % n); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); pick(rtl ? (on + 1) % n : (on + n - 1) % n); }
    else if (e.key === 'Home') { e.preventDefault(); pick(0); }
    else if (e.key === 'End') { e.preventDefault(); pick(n - 1); }
  };
  return (
    <div className="relative overflow-hidden rounded-3xl text-white shadow-[0_18px_40px_rgba(10,31,61,0.22)] grid md:grid-cols-12"
      style={{ background: `radial-gradient(120% 140% at 0% 0%, ${NAVY} 0%, ${INK} 55%, #021a42 100%)` }}>
      {/* ladder of levels */}
      <div className="md:col-span-5 relative p-3 sm:p-5">
        <span className="absolute top-7 bottom-7 sm:top-9 sm:bottom-9 start-[calc(0.75rem+15px)] sm:start-[calc(1.25rem+17px)] w-[2px] rounded-full bg-white/15" aria-hidden="true">
          <span className="block w-full rounded-full transition-all duration-500" style={{ height: `${(on / (n - 1)) * 100}%`, background: 'linear-gradient(180deg,#fde68a,#C7A24A)' }} />
        </span>
        <div role="tablist" aria-label="Levels" aria-orientation="vertical" onKeyDown={onKey} className="relative flex flex-col gap-1 sm:gap-1.5">
          {LEVELS.map((l, i) => {
            const act = i === on, done = i < on;
            return (
              <button key={l.level} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`bal-lv-tab-${i}`}
                aria-selected={act} aria-controls={`bal-lv-panel-${i}`} tabIndex={act ? 0 : -1} onClick={() => setOn(i)}
                className={`group flex items-center gap-3 rounded-2xl p-1 sm:p-1.5 pe-3 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0c96a] ${act ? 'bg-white/[0.09] ring-1 ring-[#f0c96a]/40' : 'hover:bg-white/[0.05]'}`}>
                <span className={`flex-shrink-0 flex items-center justify-center rounded-full font-extrabold w-[32px] h-[32px] text-[12px] sm:w-[36px] sm:h-[36px] sm:text-[13px] transition-all ${act || done ? 'text-[#0a1f3d]' : 'bg-[#0d2f63] text-white/70 ring-1 ring-white/20'} ${act ? 'shadow-[0_0_0_5px_rgba(240,201,106,0.18)]' : ''}`}
                  style={act || done ? { background: 'linear-gradient(135deg,#fde68a 0%,#f0c96a 45%,#C7A24A 100%)' } : undefined}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0">
                  <span className={`block text-[13.5px] sm:text-[15px] font-extrabold leading-tight ${act ? 'text-white' : 'text-white/75 group-hover:text-white'}`}>{l.level}</span>
                  <span className={`hidden sm:block text-[11.5px] leading-tight truncate ${act ? 'text-white/70' : 'text-white/45'}`}>{l.who}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      {/* panels: all rendered so every level's text is in the page */}
      <div className="md:col-span-7 p-3 pt-0 sm:p-5 md:ps-0">
        {LEVELS.map((l, i) => (
          <div key={l.level} role="tabpanel" id={`bal-lv-panel-${i}`} aria-labelledby={`bal-lv-tab-${i}`} hidden={i !== on}
            className="h-full rounded-2xl bg-white text-[#0a1f3d] p-4 sm:p-6 flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[18px] sm:text-[24px] font-extrabold leading-tight text-[#0a1f3d]">{l.level}</h3>
                <p className="text-[11.5px] sm:text-[13px] text-[#56657a] leading-tight mt-0.5">{l.who}</p>
              </div>
              <span className="text-[34px] sm:text-[44px] font-extrabold leading-none" style={GOLD_TEXT} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="mt-3 sm:mt-4 flex flex-col gap-2.5 sm:gap-3">
              <div className="flex gap-3">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#0f4a9b]/[0.08] flex items-center justify-center flex-shrink-0"><Dna className="w-4 h-4 sm:w-5 sm:h-5 text-[#0f4a9b]" aria-hidden="true" /></span>
                <p className="text-[13px] sm:text-[14.5px] text-[#334155] leading-snug"><b className="text-[#0f4a9b]">DNA here: </b>{l.dna}</p>
              </div>
              <div className="h-px bg-[#e8edf4]" />
              <div className="flex gap-3">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#C7A24A]/[0.14] flex items-center justify-center flex-shrink-0"><ClipboardCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#8a6a1f]" aria-hidden="true" /></span>
                <p className="text-[13px] sm:text-[14.5px] text-[#4a5a72] leading-snug"><b className="text-[#8a6a1f]">Assessed by: </b>{l.test}</p>
              </div>
            </div>
            <div className="mt-auto pt-3 sm:pt-4 flex items-center gap-3">
              <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8a6a1f] whitespace-nowrap">How deep it goes</span>
              <span className="flex-1 grid grid-cols-5 gap-1" aria-hidden="true">
                {LEVELS.map((_, k) => <span key={k} className="h-1.5 rounded-full" style={{ background: k <= i ? GOLD : '#e8edf4' }} />)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Textbook-style plant cell (Fig. 1). Ruled label lines end on the structure, the way the mark scheme wants them.
   Tapping a number or its chip reveals the name; the line under the figure gives that part's job. */
const RIBOSOMES = [[84,40],[96,58],[130,34],[160,48],[204,34],[250,52],[276,70],[262,118],[278,184],[250,214],[204,222],[150,214],[118,222],[86,206],[80,168],[90,92],[124,60],[246,186],[112,182],[214,48]];
function PlantCellFigure({ shown, active, onPick }: { shown: Set<number>; active: number | null; onPick: (n: number) => void }) {
  const pins = [
    { n: 1, tx: 75, ty: 70, py: 70, side: 'l' },
    { n: 2, tx: 98, ty: 132, py: 132, side: 'l' },
    { n: 3, tx: 69, ty: 196, py: 196, side: 'l' },
    { n: 4, tx: 237, ty: 41, py: 41, side: 'r' },
    { n: 5, tx: 222, ty: 120, py: 120, side: 'r' },
    { n: 6, tx: 236, ty: 210, py: 210, side: 'r' },
  ] as const;
  const chloro = [[112, 41, 0], [176, 38, 0], [237, 41, 0], [270, 100, 90], [270, 152, 90], [176, 212, 0], [116, 208, 0]] as const;
  return (
    <svg viewBox="0 0 360 248" className="w-full h-auto" role="img" aria-label="Figure 1: a plant cell with six numbered parts to label">
      <defs>
        <linearGradient id="pc-wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d7ead6" /><stop offset="1" stopColor="#bfdcbf" /></linearGradient>
        <radialGradient id="pc-cyto" cx="0.5" cy="0.45" r="0.7"><stop offset="0" stopColor="#fbfdf7" /><stop offset="1" stopColor="#eef6e6" /></radialGradient>
        <radialGradient id="pc-vac" cx="0.42" cy="0.38" r="0.75"><stop offset="0" stopColor="#f3f8fe" /><stop offset="1" stopColor="#dbe8f7" /></radialGradient>
        <radialGradient id="pc-nuc" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#f6ecd2" /><stop offset="1" stopColor="#e4d2a6" /></radialGradient>
        <linearGradient id="pc-chl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fd39a" /><stop offset="1" stopColor="#5fae63" /></linearGradient>
      </defs>
      {/* cell wall, membrane and cytoplasm */}
      <rect x="62" y="16" width="236" height="216" rx="26" fill="url(#pc-wall)" stroke="#2f6b3f" strokeWidth="1.4" />
      <rect x="70" y="24" width="220" height="200" rx="20" fill="url(#pc-cyto)" stroke="#3f8455" strokeWidth="1.1" />
      {RIBOSOMES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" fill="#5b7a63" opacity="0.55" />)}
      {/* permanent vacuole with tonoplast */}
      <rect x="138" y="58" width="114" height="136" rx="34" fill="url(#pc-vac)" stroke="#6f97c9" strokeWidth="1.3" />
      {/* nucleus: envelope with pores, nucleolus, chromatin */}
      <circle cx="102" cy="132" r="22" fill="url(#pc-nuc)" stroke="#8a6a1f" strokeWidth="1.3" strokeDasharray="9 1.6" />
      <circle cx="102" cy="132" r="19" fill="none" stroke="#a8892a" strokeWidth="0.6" opacity="0.7" />
      <circle cx="106" cy="128" r="6.2" fill="#a8873f" opacity="0.85" />
      <path d="M90 138 q4 -5 8 0 t8 0 M93 122 q3 3 6 0" fill="none" stroke="#9a7b33" strokeWidth="0.7" opacity="0.7" />
      {/* chloroplasts with grana */}
      {chloro.map(([x, y, r]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
          <ellipse rx="14" ry="7.2" fill="url(#pc-chl)" stroke="#2f6b3f" strokeWidth="0.9" />
          {[-7, -2.3, 2.3, 7].map((gx) => <rect key={gx} x={gx - 1.5} y="-3.6" width="3" height="7.2" rx="0.8" fill="#2f7d3f" opacity="0.75" />)}
          <line x1="-11" y1="0" x2="11" y2="0" stroke="#2f7d3f" strokeWidth="0.5" opacity="0.6" />
        </g>
      ))}
      {/* mitochondria with cristae */}
      {[[236, 210, 0], [96, 82, -25]].map(([x, y, r]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
          <ellipse rx="12" ry="6" fill="#f7cdb8" stroke="#b4532a" strokeWidth="0.9" />
          <path d="M-8 3 v-4 M-4 -3 v4 M0 3 v-4 M4 -3 v4 M8 3 v-4" stroke="#b4532a" strokeWidth="0.8" />
        </g>
      ))}
      {/* ruled label lines and numbered markers */}
      {pins.map((p) => {
        const mx = p.side === 'l' ? 24 : 336;
        const on = shown.has(p.n); const act = active === p.n;
        return (
          <g key={p.n} onClick={() => onPick(p.n)} style={{ cursor: 'pointer' }}>
            <line x1={p.side === 'l' ? mx + 11 : mx - 11} y1={p.py} x2={p.tx} y2={p.ty} stroke={act ? NAVY : '#0a1f3d'} strokeWidth={act ? 1.3 : 0.85} />
            <circle cx={p.tx} cy={p.ty} r="1.8" fill={act ? NAVY : '#0a1f3d'} />
            <circle cx={mx} cy={p.py} r="11" fill={on ? NAVY : '#fff'} stroke={NAVY} strokeWidth="1.5" />
            <text x={mx} y={p.py + 4} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={on ? '#fff' : NAVY} fontFamily="Inter, system-ui">{p.n}</text>
          </g>
        );
      })}
      <text x="180" y="245" textAnchor="middle" fontSize="8.5" fill="#56657a" fontFamily="Inter, system-ui" letterSpacing="0.3">Fig. 1  A generalised plant cell (not to scale)</text>
    </svg>
  );
}

function LabelCell() {
  const [shown, setShown] = useState<Set<number>>(new Set());
  const [active, setActive] = useState<number | null>(null);
  const all = shown.size === CELL_PARTS.length;
  const pick = (n: number) => {
    setShown((s) => { const c = new Set(s); if (c.has(n) && active === n) c.delete(n); else c.add(n); return c; });
    setActive((a) => (a === n && shown.has(n) ? null : n));
  };
  const current = CELL_PARTS.find((p) => p.n === active && shown.has(p.n));
  return (
    <div className="h-full flex flex-col rounded-2xl bg-white border border-[#e3e9f2] p-3 sm:p-4 shadow-[0_16px_36px_rgba(10,31,61,0.06)]">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="hidden sm:block text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a6a1f]">Skill 1 in practice</span>
          <h3 className="text-[13.5px] sm:text-[15px] font-extrabold text-[#0a1f3d] leading-tight">Label the plant cell</h3>
        </div>
        <button type="button" onClick={() => { setShown(all ? new Set() : new Set(CELL_PARTS.map((p) => p.n))); setActive(null); }}
          className="flex-shrink-0 text-[11.5px] sm:text-[12px] font-bold text-[#0f4a9b] rounded-full border border-[#0f4a9b]/25 px-3 py-1 hover:bg-[#0f4a9b]/[0.06]">
          {all ? 'Hide answers' : 'Show all'}
        </button>
      </div>
      <div className="mx-auto w-full max-w-[250px] sm:max-w-[360px] lg:max-w-[330px] sm:my-1"><PlantCellFigure shown={shown} active={active} onPick={pick} /></div>
      <ul className="grid grid-cols-3 gap-1 sm:gap-1.5">
        {CELL_PARTS.map((p) => {
          const on = shown.has(p.n);
          return (
            <li key={p.n}>
              <button type="button" onClick={() => pick(p.n)} aria-pressed={on}
                className={`w-full h-full flex items-center gap-1.5 rounded-lg border px-1.5 sm:px-2 py-1 sm:py-1.5 text-start transition-colors ${active === p.n && on ? 'border-[#0f4a9b]/50 bg-[#0f4a9b]/[0.06]' : 'border-[#eef2f7] bg-[#f7f9fc] hover:border-[#0f4a9b]/30'}`}>
                <span className="flex-shrink-0 w-[18px] h-[18px] rounded-full text-[10px] font-extrabold flex items-center justify-center" style={{ background: on ? NAVY : 'rgba(15,74,155,0.1)', color: on ? '#fff' : NAVY }}>{p.n}</span>
                <span className={`text-[10.5px] sm:text-[12px] leading-tight ${on ? 'font-bold text-[#0a1f3d]' : 'text-[#7a879a]'}`}>{on ? p.name : 'Reveal'}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className={`mt-1.5 sm:mt-2 sm:min-h-[2.6em] text-[11px] sm:text-[12.5px] leading-snug text-[#4a5a72] ${current ? '' : 'hidden sm:block'}`} aria-live="polite">
        {current ? <><b className="text-[#0a1f3d] me-1.5">{current.name}</b><span>{current.job}</span></> : 'Name each numbered part, then tap to check. Each answer also shows what that part does.'}
      </p>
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
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 w-full max-w-[290px] sm:w-auto sm:max-w-none sm:min-w-[220px] px-6 h-11 rounded-full font-bold text-xs sm:text-sm text-white bg-[#25D366] hover:bg-[#1ebe5a] transition-all hover:-translate-y-0.5 shadow-md">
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
      <section className="relative py-6 sm:py-10 bg-gradient-to-b from-white to-[#f4f7fc] overflow-hidden">
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Beyond memorisation"
            title="Why biology needs more than memorising"
            intro="Exams ask students to connect facts, not only recall them. One short question can draw on cells, blood, nerves and muscles at once."
            short="Exams ask students to connect facts, not only recall them."
          />
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-3 sm:mb-5">
            {CHALLENGES.map(({ t, d }, ci) => (
              <li key={t} className="flex flex-col lg:flex-row items-center lg:items-start text-center lg:text-start gap-1.5 lg:gap-3 rounded-2xl bg-white border border-[#e3e9f2] px-2 py-3 sm:px-4 lg:py-3.5 shadow-[0_2px_10px_rgba(15,74,155,0.05)]">
                <span className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-[#f0c96a]" style={{ background: `linear-gradient(140deg, ${NAVY} 0%, ${INK} 100%)` }}><ChallengeIcon k={ci} /></span>
                <div>
                  <h3 className="text-[12.5px] sm:text-[14.5px] font-extrabold text-[#0a1f3d] leading-tight">{t}</h3>
                  <p className="hidden sm:block text-[12.5px] text-[#4a5a72] leading-snug mt-1">{d}</p>
                </div>
              </li>
            ))}
          </ul>
          <BreathChain />
        </div>
      </section>

      {/* ── 03 AREAS OF BIOLOGY ── */}
      <section className="relative py-5 sm:py-10 bg-[#f4f7fc] overflow-hidden">
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="What students learn"
            title="Six areas of biology, and what makes each one click"
            intro="Almost every school biology course is built from these six areas. Choose one to see what is taught and where answers usually go wrong."
            short="Choose an area to see what is taught and where answers go wrong."
          />
          <AreaCards />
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
          <LevelSteps />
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
          <div className="grid lg:grid-cols-12 gap-2 sm:gap-4 items-stretch">
            <div className="order-2 lg:order-1 lg:col-span-5"><LabelCell /></div>
            <ol className="order-1 lg:order-2 lg:col-span-7 rounded-2xl overflow-hidden border border-[#e3e9f2] shadow-[0_16px_36px_rgba(10,31,61,0.06)] grid grid-cols-2 lg:grid-cols-1 gap-px bg-[#eef2f7]">
              {SKILLS.map(({ Icon, s: short, t, d }, i) => (
                <li key={t} className={`bg-white flex items-center lg:items-start gap-2 sm:gap-3.5 px-2 py-1.5 sm:px-4 sm:py-3 lg:py-[11px] ${i === SKILLS.length - 1 ? 'col-span-2 lg:col-span-1' : ''}`}>
                  <span className="relative flex-shrink-0 w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0f4a9b 0%, #0a1f3d 100%)' }}>
                    <Icon className="w-3.5 h-3.5 sm:w-[18px] sm:h-[18px] text-white" aria-hidden="true" />
                    <span className="absolute -top-1.5 -end-1.5 w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full text-[9px] sm:text-[10px] font-extrabold flex items-center justify-center text-[#0a1f3d] ring-2 ring-white" style={{ background: GOLD }}>{i + 1}</span>
                  </span>
                  <div className="min-w-0 flex-1 text-start">
                    <h3 className="text-[12px] sm:text-[15px] font-extrabold text-[#0a1f3d] leading-tight text-start"><span className="sm:hidden">{short}</span><span className="hidden sm:inline">{t}</span></h3>
                    <p className="hidden sm:block mt-0.5 text-[13px] text-[#4a5a72] leading-snug">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── 06 ONLINE AT HOME ── */}
      <section className="py-5 sm:py-7 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-3 md:gap-8 items-center">
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] mb-2 text-[#8a6a1f]">
              <span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />How lessons work
            </span>
            <h2 className="text-[20px] sm:text-[28px] font-extrabold leading-tight mb-1.5 sm:mb-2 text-[#0a1f3d]">Online biology tuition for Al Ain families</h2>
            <p className="text-[12.5px] sm:text-[14.5px] text-[#4a5a72] leading-snug sm:leading-relaxed mb-2">
              If you are looking for biology home tuition in Al Ain, here is how Ustaad works. Your child learns at home, at their own desk, and the tutor joins over a live video link. Tutors do not travel to students’ houses. Teaching online means we can choose a biology specialist for your child’s exact board instead of whoever happens to live nearby.
            </p>
            <p className="text-[12.5px] sm:text-[14.5px] text-[#4a5a72] leading-snug sm:leading-relaxed">
              Biology works well on screen. Diagrams are drawn and labelled together on a shared whiteboard, and exam questions sit beside their mark schemes.<span className="hidden sm:inline"> For GCSE and for Cambridge IGCSE Paper 6, practical skills are examined on paper; schools that enter the Paper 5 lab test run it in school. Either way, the tutor works through real methods, variables and results tables with your child.</span>
            </p>
            <ul className="mt-2.5 sm:mt-3.5 flex flex-wrap gap-1.5 sm:gap-2">
              {[
                { Icon: Laptop, t: 'At home, at their own desk' },
                { Icon: Video, t: 'Live video link' },
                { Icon: BookOpen, t: 'A specialist for their board' },
              ].map(({ Icon, t }) => (
                <li key={t} className="inline-flex items-center gap-1.5 rounded-full border border-[#0f4a9b]/15 bg-[#0f4a9b]/[0.05] px-2.5 sm:px-3 py-1 text-[11px] sm:text-[12.5px] font-bold text-[#0a1f3d]">
                  <Icon className="w-3.5 h-3.5 text-[#0f4a9b]" aria-hidden="true" />{t}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5 rounded-[20px] overflow-hidden bg-white border border-[#e3e9f2] shadow-[0_18px_40px_rgba(10,31,61,0.09)]">
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-white" style={{ background: `linear-gradient(120deg, ${NAVY} 0%, ${INK} 100%)` }}>
              <span className="flex gap-1" aria-hidden="true">{['#f87171', '#fbbf24', '#4ade80'].map((c) => <span key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />)}</span>
              <h3 className="flex-1 text-[13px] sm:text-[14.5px] font-extrabold ms-1">What happens on screen</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-2 py-0.5 text-[10px] sm:text-[11px] font-bold">
                <span className="relative flex w-1.5 h-1.5"><span className="absolute inline-flex w-full h-full rounded-full bg-red-400 opacity-75 animate-ping" /><span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-red-500" /></span>Live lesson
              </span>
            </div>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-px bg-[#eef2f7]">
              {[
                { Icon: PenTool, t: 'Cells, organs and cycles drawn and labelled together' },
                { Icon: FileText, t: 'Past-paper questions with the mark scheme beside them' },
                { Icon: Video, t: 'A recording of every lesson for revision' },
                { Icon: Laptop, t: 'Only a laptop or tablet with a camera is needed' },
              ].map(({ Icon, t }) => (
                <li key={t} className="bg-white flex items-center gap-2.5 sm:gap-3 px-2.5 py-2 sm:px-4 sm:py-3 text-[11.5px] sm:text-[13.5px] leading-snug text-[#33445c] font-medium">
                  <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0f4a9b 0%, #0a1f3d 100%)' }}><Icon className="w-3.5 h-3.5 sm:w-[17px] sm:h-[17px] text-white" aria-hidden="true" /></span>
                  <span className="text-start">{t}</span>
                </li>
              ))}
            </ul>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-[#f7f9fc] border-t border-[#eef2f7] text-[12px] text-[#56657a]">
              <span className="w-5 h-[2px] rounded-full flex-shrink-0" style={{ background: GOLD }} />One tutor, one student, at home in Al Ain
            </div>
          </div>
        </div>
      </section>

      {/* ── 07 CHOOSING A TUTOR ── */}
      <section className="py-5 sm:py-7 bg-[#f4f7fc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="A checklist for parents"
            title="What to look for in a biology tutor"
            intro={<>A first lesson tells you a lot if you know what to watch for. Use these five checks with any biology tutor, ours included. For more general questions, read <a href="/blogs/10-questions-hiring-private-tutor-abu-dhabi" className={linkCls}>our guide to hiring a private tutor</a>.</>}
            short="Five checks to use with any biology tutor."
          />
          <CheckScorecard />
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
          <ul className="flex sm:grid sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none scrollbar-none touch-pan-x scroll-px-4 -mx-4 px-4 sm:mx-0 sm:px-0 pt-1 pb-3 sm:p-0" style={{ scrollbarWidth: 'none' }}>
            {USTAAD.map(({ Icon, t, d }, i) => (
              <li key={t} className="group relative overflow-hidden flex-shrink-0 w-[68%] sm:w-auto snap-start rounded-2xl border border-[#e3e9f2] bg-white px-3.5 py-3 sm:px-5 sm:py-5 shadow-[0_1px_2px_rgba(10,31,61,0.04),0_8px_24px_rgba(10,31,61,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C7A24A]/50 hover:shadow-[0_14px_34px_rgba(10,31,61,0.12)]">
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" style={{ background: GOLD }} aria-hidden="true" />
                <span className="absolute top-2 end-2.5 sm:top-4 sm:end-5 text-[10px] sm:text-[12px] font-extrabold tabular-nums text-[#0f4a9b]/25" aria-hidden="true">0{i + 1}</span>
                <span className="flex w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl items-center justify-center mb-2 sm:mb-3 shadow-[0_6px_14px_rgba(10,31,61,0.22)]" style={{ background: 'linear-gradient(135deg, #0f4a9b 0%, #0a1f3d 100%)' }}>
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#f0c96a]" aria-hidden="true" />
                </span>
                <h3 className="text-[13.5px] sm:text-[15.5px] font-extrabold text-[#0a1f3d] leading-tight mb-0.5 sm:mb-1 text-start">{t}</h3>
                <p className="text-[12px] sm:text-[13.5px] text-[#4a5a72] leading-snug sm:leading-relaxed text-start">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 09 FAQ ── */}
      <section id="faqs" className="py-6 sm:py-9 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-4 lg:gap-8 items-start">
            <div className="lg:col-span-4 flex flex-col items-start text-start lg:sticky lg:top-20">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0f4a9b]/5 border border-[#0f4a9b]/12 text-[#0f4a9b] text-xs font-bold mb-2.5">
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#0f4a9b]/10 text-[10px]">?</span>
                COMMON QUESTIONS
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-[27px] font-extrabold text-[#0a1f3d] leading-tight mb-2">
                Biology tutoring in Al Ain: <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0f4a9b] to-[#1e5ba8]">common questions</span>
              </h2>
              <p className="hidden sm:block text-gray-600 text-[13.5px] leading-relaxed">Hard topics, online lessons, courses and boards, exam preparation, diagrams and choosing a tutor.</p>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-2">
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i;
                const tone = { background: isOpen ? '#0f4a9b' : 'rgba(15,74,155,0.08)', color: isOpen ? '#fff' : '#0f4a9b' };
                return (
                  <div key={faq.q} className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <button type="button" onClick={() => setOpenFaq(isOpen ? null : i)} aria-label={`Toggle FAQ: ${faq.q}`} tabIndex={-1}
                        className="flex-shrink-0 hidden sm:flex items-center justify-center font-extrabold text-base rounded-full"
                        style={{ width: 40, height: 40, minWidth: 40, minHeight: 40, ...tone, transition: 'background 300ms ease, color 300ms ease', cursor: 'pointer', border: 'none', boxShadow: 'inset 0 0 0 2px #fff' }}>
                        ?
                      </button>
                      <button type="button" onClick={() => setOpenFaq(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`bio-al-ain-faq-${i}`}
                        className="flex-1 flex items-center gap-3 text-start rounded-full border bg-white shadow-xs transition-colors hover:border-[#0f4a9b]/50"
                        style={{ minHeight: '44px', padding: '7px 8px 7px 16px', paddingInlineStart: 16, paddingInlineEnd: 8, cursor: 'pointer', borderColor: isOpen ? '#0f4a9b' : 'rgba(15,74,155,0.12)' }}>
                        <h3 className="flex-1 font-semibold text-[#0a1f3d] text-[13px] sm:text-[14px] leading-snug">{faq.q}</h3>
                        <span className="flex-shrink-0 flex items-center justify-center"
                          style={{ width: 32, height: 32, minWidth: 32, minHeight: 32, borderRadius: '50%', ...tone, transition: 'background 300ms ease, color 300ms ease, transform 300ms cubic-bezier(0.22,1,0.36,1)', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>
                    </div>
                    {/* Always in the HTML (indexable); shown when open */}
                    <div id={`bio-al-ain-faq-${i}`} hidden={!isOpen} className="sm:ms-[52px]">
                      <div className="flex items-start gap-3 rounded-2xl border p-3.5 sm:p-4 lg:px-4 lg:py-3 bg-[#f8fafc]" style={{ borderColor: 'rgba(15,74,155,0.15)', boxShadow: '0 4px 16px rgba(15,74,155,0.06)' }}>
                        <p className="flex-1 text-gray-600 text-[13px] sm:text-[13.5px] leading-relaxed">{faq.a}</p>
                        <span className="flex-shrink-0 hidden sm:flex items-center justify-center rounded-full" style={{ width: 32, height: 32, minWidth: 32, minHeight: 32, background: '#0f4a9b', color: '#fff' }}>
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
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[190px] h-10 px-6 rounded-full font-bold text-sm text-white bg-[#25D366] hover:bg-[#1ebe5a] shadow-md transition">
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
