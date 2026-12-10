import { useState, type ReactNode, type KeyboardEvent, type UIEvent } from 'react';
import { Plus, Minus, MessageCircle, CheckCircle2, BookOpen, PenTool, Clock, Users, Target, FileText, Video, CalendarDays, Laptop } from 'lucide-react';
import { Layout, StatsBar } from './shared';
import SEOHead from './shared/SEOHead';
import { breadcrumbSchema, faqSchema } from './shared/schemas';
import QuickEnquiryForm from './shared/QuickEnquiryForm';
import { trackDelegatedClick } from './shared/analytics';

const LEAD_SOURCE = 'gcse_english_dubai';

/*
 * GCSE English Tutor Dubai — landing page.
 * Primary keyword: "GCSE English tutor in Dubai".
 * Secondary: GCSE English tutor, online GCSE English tutor, GCSE English Language tutor,
 * GCSE English Literature tutor, GCSE English tuition Dubai.
 *
 * How this page differs from related pages:
 * - /english is the all-curriculum English hub (IGCSE, A-Level, IB, AP) and ranks for IGCSE English
 *   queries, so this page keeps "IGCSE" out of its title and H1 and sends IGCSE families there.
 * - /gcse-tutor-dubai covers every GCSE subject; this page covers GCSE English only, paper by paper,
 *   for AQA, Pearson Edexcel and OCR.
 *
 * Facts used: online one-to-one lessons only (no home visits, no Dubai premises), recorded lessons,
 * free 15-minute orientation, AQA / Pearson Edexcel / OCR GCSE English. No named tutor, testimonial,
 * set-text list, price or grade outcome is stated, because none has been verified for this page.
 * Paper details are taken from each board's published specification (checked December 2026).
 *
 * Schema: Service (areaServed Dubai, provider = the Ustaad organisation), BreadcrumbList, FAQPage.
 * No LocalBusiness (no Dubai address) and no Review or AggregateRating markup.
 */

const URL_PATH = '/gcse-english-tutor-dubai';
const ENQUIRE = '#enquire';
const WA_URL = 'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%27m%20in%20Dubai%20and%20looking%20for%20a%20GCSE%20English%20tutor.%20My%20child%20is%20in%20Year%20__%20and%20their%20exam%20board%20is%20__';
const HERO_IMG = '/UpdatedImages/gcse-english-tutor-dubai-online-lesson.webp';

const TITLE = 'GCSE English Tutor in Dubai | AQA, Edexcel & OCR Online';
const DESCRIPTION = 'GCSE English tutor in Dubai for Language and Literature: online 1-to-1 lessons on AQA, Edexcel or OCR papers, set texts and timed essays. Free 15-min orientation.';

const NAVY = '#0f4a9b';
const INK = '#0a1f3d';
const GOLD = 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)';
const GOLD_TEXT = { background: 'linear-gradient(92deg,#f0c96a 0%,#fde68a 50%,#C7A24A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' } as const;
const linkCls = 'text-[#0f4a9b] font-semibold underline decoration-[#0f4a9b]/30 underline-offset-2 hover:decoration-[#0f4a9b]';

/* ── Content ─────────────────────────────────────────────────────────── */

const REASONS = [
  { Icon: BookOpen, title: 'An English specialist', text: 'Your child is matched with a tutor who teaches English, not someone covering several subjects at once.' },
  { Icon: Target, title: 'Your board, your texts', text: 'Lessons follow the AQA, Pearson Edexcel or OCR papers your child will sit and the texts their school has chosen, not a generic GCSE course.' },
  { Icon: Users, title: 'One to one, live', text: 'Every minute is spent on your child’s own reading and writing, with the tutor correcting habits as they appear.' },
  { Icon: Video, title: 'Recorded lessons', text: 'Each lesson is recorded, so a model paragraph or an essay plan can be replayed before the next piece of homework.' },
];

const QUAL_ROWS = [
  { sits: 'UK GCSE English (graded 9 to 1)', boards: 'AQA 8700 / 8702 · Pearson Edexcel 1EN0 / 1ET0 · OCR J351 / J352', where: <>This page</> },
  { sits: 'Cambridge IGCSE English', boards: 'Language 0500 / 0990 · Literature 0475 / 0992', where: <><a href="/english" className={linkCls}>English tutoring</a></> },
  { sits: 'Pearson Edexcel International GCSE English', boards: 'Language 4EA1 · Literature 4ET1', where: <><a href="/english" className={linkCls}>English tutoring</a> · <a href="/igcse-tutor-dubai" className={linkCls}>IGCSE tutor Dubai</a></> },
];

const LANGUAGE_GROUPS = [
  { Icon: FileText, title: 'Reading and analysis', items: [
    ['Reading comprehension', 'retrieving and inferring precisely from unseen fiction and non-fiction, under time pressure'],
    ['Language analysis', 'picking the words worth writing about and explaining their effect on a reader'],
    ['Structure', 'how a writer shifts focus through a text, and why that matters'],
    ['Evaluation and comparison', 'reaching a judgement, or comparing two writers’ views and methods, with evidence'],
  ] },
  { Icon: PenTool, title: 'Writing', items: [
    ['Creative writing', 'description and narrative that are planned, controlled and finished on time'],
    ['Transactional writing', 'articles, letters and speeches with a clear viewpoint and the right form for the audience'],
    ['Analytical writing', 'paragraphs that make a point, prove it and explain it, instead of listing techniques'],
    ['Technical accuracy', 'sentence variety, punctuation and spelling, which carry marks of their own in the writing sections'],
  ] },
  { Icon: Clock, title: 'Exam technique', items: [
    ['Reading the question', 'spotting exactly what each question rewards before writing anything'],
    ['Timing', 'splitting the paper between reading and writing so the last question is not rushed'],
    ['Planning fast', 'a five-minute plan for a writing task that still leaves time to check'],
    ['Mark schemes', 'practising on your child’s own board’s past papers and level descriptors'],
  ] },
];

const LITERATURE_ITEMS = [
  ['Shakespeare', 'character, theme and dramatic method, with context used only where it supports the argument'],
  ['The 19th-century novel', 'moving from the printed extract to the whole novel without retelling the plot'],
  ['Modern texts', 'essays on a post-1914 play or novel that argue a clear line from start to finish'],
  ['Poetry analysis', 'anthology comparison and unseen poems, naming the method and explaining what it does'],
  ['Essay structure', 'a thesis in the opening, topic sentences that argue, and a conclusion the essay has earned'],
  ['Textual evidence', 'short, well-chosen quotations, learned for recall in a closed-book exam'],
];

type Paper = { name: string; time: string; marks: string; weight: string; what: string };
type Board = { key: string; label: string; lang: { code: string; papers: Paper[] }; lit: { code: string; papers: Paper[] } };

const BOARDS: Board[] = [
  {
    key: 'aqa', label: 'AQA',
    lang: { code: '8700', papers: [
      { name: 'Paper 1: Explorations in Creative Reading and Writing', time: '1 h 45 min', marks: '80 marks', weight: '50%', what: 'An unseen literary fiction extract, then a descriptive or narrative writing task.' },
      { name: 'Paper 2: Writers’ Viewpoints and Perspectives', time: '1 h 45 min', marks: '80 marks', weight: '50%', what: 'Two linked non-fiction sources from different centuries, then writing to present a viewpoint.' },
    ] },
    lit: { code: '8702', papers: [
      { name: 'Paper 1: Shakespeare and the 19th-century novel', time: '1 h 45 min', marks: '64 marks', weight: '40%', what: 'Extract-to-whole-text essays on the Shakespeare play and the 19th-century novel.' },
      { name: 'Paper 2: Modern texts and poetry', time: '2 h 15 min', marks: '96 marks', weight: '60%', what: 'A modern prose or drama essay, an anthology poetry comparison and unseen poetry.' },
    ] },
  },
  {
    key: 'edexcel', label: 'Pearson Edexcel',
    lang: { code: '1EN0', papers: [
      { name: 'Paper 1: Fiction and Imaginative Writing', time: '1 h 45 min', marks: '64 marks', weight: '40%', what: 'An unseen 19th-century fiction extract, then an imaginative writing task.' },
      { name: 'Paper 2: Non-fiction and Transactional Writing', time: '2 h 5 min', marks: '96 marks', weight: '60%', what: 'Two unseen 20th or 21st-century non-fiction texts, then a transactional writing task.' },
    ] },
    lit: { code: '1ET0', papers: [
      { name: 'Paper 1: Shakespeare and Post-1914 Literature', time: '1 h 45 min', marks: '80 marks', weight: '50%', what: 'A Shakespeare extract and essay, then an essay on a post-1914 British play or novel.' },
      { name: 'Paper 2: 19th-century Novel and Poetry since 1789', time: '2 h 15 min', marks: '80 marks', weight: '50%', what: 'A 19th-century novel essay, an anthology poetry comparison and an unseen poetry comparison.' },
    ] },
  },
  {
    key: 'ocr', label: 'OCR',
    lang: { code: 'J351', papers: [
      { name: 'Component 01: Communicating information and ideas', time: '2 h', marks: '80 marks', weight: '50%', what: 'Two unseen non-fiction texts, one from the 19th century, then a non-fiction writing task.' },
      { name: 'Component 02: Exploring effects and impact', time: '2 h', marks: '80 marks', weight: '50%', what: 'Unseen literary prose texts, then a creative writing task.' },
    ] },
    lit: { code: 'J352', papers: [
      { name: 'Component 01: Exploring modern and literary heritage texts', time: '2 h', marks: '80 marks', weight: '50%', what: 'A modern prose or drama text with an unseen comparison extract, and a 19th-century prose text.' },
      { name: 'Component 02: Exploring poetry and Shakespeare', time: '2 h', marks: '80 marks', weight: '50%', what: 'An anthology poetry cluster with unseen poetry, and the Shakespeare play.' },
    ] },
  },
];

const STEPS = [
  { Icon: FileText, title: 'Initial assessment', text: 'We look at a recent mock, essay or school report, and your child completes a short live reading-and-writing task.' },
  { Icon: Target, title: 'Finding the gaps', text: 'The tutor pins down where marks drop: analysis, structure, timing, accuracy, or knowledge of the set texts.' },
  { Icon: CalendarDays, title: 'A personal plan', text: 'The weekly focus is mapped to your child’s board, papers and school calendar, including mock dates.' },
  { Icon: PenTool, title: 'Guided practice', text: 'Answers are planned and drafted live, so the tutor can correct a habit the moment it appears.' },
  { Icon: Clock, title: 'Exam preparation', text: 'Timed questions and full papers from your child’s own board, built up towards mocks and the summer exams.' },
  { Icon: CheckCircle2, title: 'Progress checks', text: 'New timed pieces are compared with the first one, so you can see what has changed in your child’s writing.' },
];

const AUDIENCE = [
  { title: 'Year 10 students', text: 'Building analysis and essay habits early, and learning the set texts properly the first time.' },
  { title: 'Year 11 students', text: 'Following up on mocks, timed practice, and revising texts and quotations before the summer exams.' },
  { title: 'Students who need extra support', text: 'A steadier pace, more worked examples, and growing confidence with longer written answers.' },
  { title: 'Students preparing for exams', text: 'Paper-by-paper timing and practice against the board’s own mark schemes.' },
  { title: 'Students strengthening their English', text: 'Wider reading, sharper analysis and more accurate writing, useful well beyond the exam.' },
];

const FAQS = [
  { q: 'What does GCSE English tutoring include?', a: 'One-to-one online lessons covering the reading and writing skills for GCSE English Language, and the set texts, poetry and essay skills for GCSE English Literature, practised on your child’s own exam board’s papers. Every lesson is recorded.' },
  { q: 'My child reads well but still loses marks in English. Why?', a: 'Marks go on what is written about the text, not on understanding it. The usual losses are retelling the story instead of analysing it, quoting without explaining the effect, and running out of time on the writing task. The first lesson looks at a recent answer to see which of these is costing the most.' },
  { q: 'Do you teach GCSE English Literature?', a: 'Yes. Lessons cover Shakespeare, the 19th-century novel, modern texts and poetry, including the anthology and unseen poems, with a focus on essay structure and short, well-chosen quotations for a closed-book exam.' },
  { q: 'Which exam boards do you support?', a: 'AQA (English Language 8700 and English Literature 8702), Pearson Edexcel (1EN0 and 1ET0) and OCR (J351 and J352). The boards set different papers, texts and mark schemes, so the tutor works from your child’s own board. For Cambridge or Edexcel IGCSE English, see our English tutoring page.' },
  { q: 'Will the tutor know my child’s set texts?', a: 'Yes. Schools in Dubai choose different texts from the same board list, so we ask which play, novel, poetry cluster and modern text your child is studying before the first lesson, and the tutor plans around those.' },
  { q: 'How many lessons a week does GCSE English need?', a: 'One a week suits most students through Year 10 and early Year 11. Two a week is usual when both Language and Literature need work, or in the weeks before mocks. We suggest a number after the orientation rather than before it.' },
  { q: 'Do you teach Year 10 and Year 11 students?', a: 'Yes. Year 10 lessons build analysis and essay habits and cover the set texts. Year 11 lessons focus on mock follow-up, timed practice and revision before the summer exams.' },
  { q: 'How can parents arrange a consultation?', a: 'Request a free 15-minute orientation with the form on this page, message us on WhatsApp at +971 56 124 9005, or call 800 9005. It helps to have your child’s exam board and a recent piece of English work to hand.' },
];

/* ── Small components ────────────────────────────────────────────────── */

function SectionHead({ eyebrow, title, intro, dark, id }: { eyebrow: string; title: ReactNode; intro?: ReactNode; dark?: boolean; id?: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-7">
      <span className={`inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] mb-2 ${dark ? 'text-[#f0c96a]' : 'text-[#8a6a1f]'}`}>
        <span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />{eyebrow}<span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />
      </span>
      <h2 id={id} className={`text-[22px] sm:text-[28px] lg:text-[32px] font-extrabold leading-tight mb-2 ${dark ? 'text-white' : 'text-[#0a1f3d]'}`}>{title}</h2>
      {intro && <p className={`text-[13.5px] sm:text-[15px] leading-relaxed ${dark ? 'text-blue-100/85' : 'text-[#4a5a72]'}`}>{intro}</p>}
    </div>
  );
}

const SERIF = { fontFamily: "Georgia, 'Times New Roman', serif" } as const;
const RULED = { backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0, transparent 21px, #dfe7f3 21px, #dfe7f3 22px)', backgroundPosition: '0 1px' } as const;

const HABITS = [
  { lost: 'Retells what happens in the extract', fix: 'Analyses how the writer creates the effect' },
  { lost: 'Drops in a quotation and moves on', fix: 'Explains what the chosen words do to the reader' },
  { lost: 'Runs out of time on the writing task', fix: 'Plans in five minutes and finishes the answer' },
];

/** A marked practice answer clipped to the page: the three habits that lose marks, crossed out in red, with the corrected habit in green. */
function MarkedAnswer() {
  return (
    <div className="relative pt-5 pb-3 sm:pb-4 px-1">
      {/* gold binder clip */}
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
        <svg width="74" height="26" viewBox="0 0 74 26" className="-mb-1"><path d="M22 24 V8 a6 6 0 0 1 6 -6 h18 a6 6 0 0 1 6 6 v16" fill="none" stroke="#d9dee8" strokeWidth="3" strokeLinecap="round" /></svg>
        <span className="block w-[86px] h-[22px] rounded-[5px]" style={{ background: 'linear-gradient(180deg,#fde9a8 0%,#e3bd5c 35%,#C7A24A 60%,#8a6a1f 100%)', boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.8), 0 6px 12px rgba(0,0,0,0.35)' }} />
      </div>
      <div className="relative -rotate-[1.2deg] rounded-2xl bg-white shadow-[0_24px_50px_rgba(0,0,0,0.35)] overflow-hidden">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px]" style={{ background: GOLD }} />
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 px-4 sm:px-5 pt-7 sm:pt-8 pb-2 border-b border-[#e8eef7]">
          <span className="text-[13px] sm:text-[14px] font-bold text-[#0a1f3d]" style={SERIF}>Practice answer · marked</span>
          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#b3261e]">Habits that lose marks</span>
        </div>
        <ol className="relative pl-11 sm:pl-12 pr-4 sm:pr-5 pt-2 pb-6 sm:py-3">
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-8 sm:left-9 w-px bg-[#f2a7a0]" />
          {HABITS.map((h, i) => (
            <li key={h.lost} className={`relative py-1.5 sm:py-2 ${i ? 'border-t border-dashed border-[#e3e9f2]' : ''}`}>
              <span aria-hidden="true" className="absolute -left-9 sm:-left-10 top-2 sm:top-2.5 w-6 h-6 rounded-full border-2 border-[#b3261e] text-[#b3261e] text-[12px] font-bold flex items-center justify-center -rotate-6" style={SERIF}>{i + 1}</span>
              <p className="text-[13px] sm:text-[14px] text-[#9a4a44] italic line-through decoration-[#d93025] decoration-2" style={SERIF}>
                <span className="sr-only">Habit that loses marks: </span>{h.lost}
              </p>
              <p className="mt-0.5 flex items-start gap-1.5 text-[13.5px] sm:text-[14.5px] font-bold text-[#17663a]" style={SERIF}>
                <CheckCircle2 className="w-4 h-4 mt-[3px] shrink-0 text-[#1f8a4c]" aria-hidden="true" /><span><span className="sr-only">After lessons: </span>{h.fix}</span>
              </p>
            </li>
          ))}
        </ol>
        <p className="hidden sm:block px-4 sm:px-5 pb-3 pr-20 text-[11.5px] sm:text-[12px] text-[#6b7a90] italic" style={SERIF}>Lessons work on these habits directly, on your child’s own answers.</p>
      </div>
      {/* red marking pen lying across the corner */}
      <svg aria-hidden="true" className="absolute -right-2 sm:-right-5 bottom-0 w-[120px] sm:w-[150px] h-auto z-20 drop-shadow-[0_8px_10px_rgba(0,0,0,0.35)]" viewBox="0 0 150 44">
        <g transform="rotate(-18 75 22)">
          <rect x="22" y="14" width="104" height="16" rx="8" fill="url(#gePenBody)" />
          <rect x="96" y="14" width="30" height="16" rx="8" fill="#0a1f3d" />
          <rect x="100" y="11" width="22" height="4" rx="2" fill="#C7A24A" />
          <path d="M22 16 L8 22 L22 28 Z" fill="#e8e2d2" />
          <path d="M8 22 L2 22" stroke="#b3261e" strokeWidth="3" strokeLinecap="round" />
          <rect x="30" y="16" width="60" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.35" />
        </g>
        <defs><linearGradient id="gePenBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e2463b" /><stop offset="1" stopColor="#8f1d17" /></linearGradient></defs>
      </svg>
    </div>
  );
}

/** A reason as a glass tile on navy: gold coin icon, outlined gold number, a large faint icon behind. */
function ReasonTile({ Icon, title, text, n }: { Icon: typeof BookOpen; title: string; text: string; n: number }) {
  return (
    <article className="group relative h-full overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-sm p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#f0c96a]/60 hover:bg-white/[0.1]">
      <Icon aria-hidden="true" className="absolute -right-4 -bottom-4 w-24 h-24 text-white/[0.06] transition-transform duration-500 group-hover:scale-110" strokeWidth={1.3} />
      <span aria-hidden="true" className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#f0c96a]/70 to-transparent" />
      <div className="relative flex items-center justify-between mb-3">
        <span className="ge-coin inline-flex w-11 h-11 rounded-full items-center justify-center"><Icon className="w-5 h-5 text-[#4a3505]" aria-hidden="true" /></span>
        <span aria-hidden="true" className="text-[34px] font-extrabold leading-none" style={{ ...SERIF, color: 'transparent', WebkitTextStroke: '1.2px rgba(240,201,106,0.75)' }}>0{n}</span>
      </div>
      <h3 className="relative text-[16.5px] font-extrabold text-white mb-1">{title}</h3>
      <p className="relative text-[13px] sm:text-[13.5px] text-blue-100/80 leading-relaxed">{text}</p>
    </article>
  );
}

/** Background objects for the why-choose section: quote marks, open book, magnifier, quill, scattered literary terms. */
function WhyBg() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 45% 50% at 22% 55%, rgba(240,201,106,0.12), transparent 70%), radial-gradient(ellipse 50% 60% at 80% 40%, rgba(59,130,246,0.22), transparent 70%)' }} />
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
      <span className="absolute left-[2%] top-[2%] font-serif text-[120px] sm:text-[200px] leading-none text-white/[0.06] select-none">“</span>
      <span className="absolute right-[2%] bottom-[-6%] font-serif text-[120px] sm:text-[200px] leading-none text-white/[0.06] select-none">”</span>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        {/* open book, top right */}
        <g transform="translate(1010 40) scale(0.8)" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="2" strokeLinejoin="round">
          <path d="M100 18 C 70 2, 30 0, -3 6 V 126 C 30 120, 70 122, 100 138 Z" />
          <path d="M100 18 C 130 2, 170 0, 203 6 V 126 C 170 120, 130 122, 100 138 Z" />
          <path d="M100 18 V 138" />
          <path d="M115 66 H 173" stroke="#f0c96a" strokeOpacity="0.5" />
        </g>
        {/* magnifier, bottom left */}
        <g transform="translate(40 560) rotate(-20)" fill="none" stroke="#ffffff" strokeOpacity="0.13" strokeWidth="2.4">
          <circle cx="40" cy="40" r="32" />
          <path d="M63 63 L 100 100" strokeWidth="7" strokeLinecap="round" />
        </g>
        {/* quill, top left */}
        <g transform="translate(150 70) rotate(28)" fill="none" stroke="#f0c96a" strokeOpacity="0.28" strokeWidth="1.8" strokeLinecap="round">
          <path d="M0 0 C 30 30, 40 80, 20 140" />
          <path d="M0 0 C 40 10, 60 60, 20 140" />
          <path d="M8 30 L 32 28 M12 55 L 40 50 M14 80 L 40 76 M16 105 L 34 102" strokeOpacity="0.2" />
        </g>
        <g fontFamily="Georgia, serif" fontStyle="italic" fill="#ffffff">
          <text x="900" y="640" fontSize="20" fillOpacity="0.08">metaphor</text>
          <text x="60" y="330" fontSize="18" fillOpacity="0.07">tone</text>
          <text x="1060" y="330" fontSize="17" fillOpacity="0.08">structure</text>
          <text x="440" y="680" fontSize="17" fillOpacity="0.07">writer’s intention</text>
        </g>
      </svg>
    </div>
  );
}

/** A skill group drawn as an exercise-book page: spiral rings, red margin, ruled lines. */
function NotebookCard({ n, Icon, title, items }: { n: number; Icon: typeof FileText; title: string; items: string[][] }) {
  return (
    <div className="ge-page group relative pt-3 h-full">
      <div aria-hidden="true" className="absolute top-0 left-6 right-6 flex justify-between z-10">
        {Array.from({ length: 9 }).map((_, k) => (
          <span key={k} className="w-2 h-5 rounded-full border-2 border-[#9aa8bd] bg-gradient-to-b from-white to-[#dfe5ee]" />
        ))}
      </div>
      <div className="relative h-full rounded-xl bg-white border border-[#e3e9f2] shadow-[0_10px_30px_rgba(10,31,61,0.08)] transition-transform duration-300 group-hover:-translate-y-1 overflow-hidden">
        <span aria-hidden="true" className="absolute top-0 bottom-0 left-[30px] w-px bg-[#f2a7a7]" />
        <div className="pl-[42px] pr-3.5 sm:pr-4 pt-5 pb-3.5">
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="w-8 h-8 shrink-0 rounded-full grid place-items-center bg-[#0f4a9b]/[0.08] border border-dashed border-[#0f4a9b]/40">
              <Icon className="w-4 h-4 text-[#0f4a9b]" aria-hidden="true" />
            </span>
            <h3 className="flex-1 text-[16px] font-extrabold text-[#0a1f3d]">
              <span style={{ background: 'linear-gradient(transparent 58%, rgba(240,201,106,0.55) 58%)' }}>{title}</span>
            </h3>
            <span className="text-[22px] leading-none font-bold text-[#C7A24A]/80" style={SERIF} aria-hidden="true">{String(n).padStart(2, '0')}</span>
          </div>
          <ul style={RULED}>
            {items.map(([k, v]) => (
              <li key={k} className="text-[13px] text-[#4a5a72] leading-[22px]">
                <strong className="text-[#0a1f3d]">{k}:</strong> {v}.
              </li>
            ))}
          </ul>
        </div>
        <span aria-hidden="true" className="absolute left-[9px] top-[38%] w-3 h-3 rounded-full bg-[#eef2f8] border border-[#dbe3ee]" />
        <span aria-hidden="true" className="absolute left-[9px] top-[72%] w-3 h-3 rounded-full bg-[#eef2f8] border border-[#dbe3ee]" />
      </div>
    </div>
  );
}

/** Timing note with the Section A / Section B paper split. */
function TimingPanel() {
  return (
    <div className="relative rounded-2xl bg-[#0a1f3d] text-white p-4 sm:p-6 overflow-hidden">
      <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#f0c96a] mb-2">
        <Clock className="w-4 h-4" aria-hidden="true" /> Timing is a skill of its own
      </span>
      <p className="text-[14px] sm:text-[15px] text-blue-100/90 leading-relaxed mb-3.5 max-w-2xl">
        Every board splits English Language between reading and writing, and the writing task at the end is the one most often rushed. Lessons practise the split until it is automatic.
      </p>
      <div aria-hidden="true">
        <div className="flex rounded-lg overflow-hidden text-[12px] sm:text-[13px] font-bold">
          <div className="flex-1 bg-[#0f4a9b] px-3 py-2">Section A · Reading</div>
          <div className="flex-1 px-3 py-2 text-[#0a1f3d]" style={{ background: GOLD }}>Section B · Writing</div>
        </div>
        <div className="relative h-8">
          <span className="absolute left-1/2 right-0 top-2 text-center text-[12.5px] sm:text-[14px] italic text-[#f0c96a]" style={SERIF}>
            where marks slip when time runs out
          </span>
        </div>
      </div>
    </div>
  );
}

/** Three notebook cards: a swipeable row on phones, a 3-column grid from md up. */
function NotebookStrip() {
  const [active, setActive] = useState(0);
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    setActive(Math.min(LANGUAGE_GROUPS.length, Math.round(el.scrollLeft / (card.offsetWidth + 16))));
  };
  return (
    <div>
      {/* One copy of every block. Phones: a swipe row whose last card is the timing panel.
          md: three notebooks, timing panel full width below. lg: photo and timing panel share the second row. */}
      <div onScroll={onScroll} className="ge-noscroll -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 pb-2 md:mx-0 md:px-0 md:grid md:grid-cols-3 lg:grid-cols-12 md:gap-5 lg:gap-6 md:overflow-visible md:pb-0">
        {LANGUAGE_GROUPS.map((g, i) => (
          <div key={g.title} className="snap-start shrink-0 w-[84%] md:w-auto lg:col-span-4">
            <NotebookCard n={i + 1} {...g} />
          </div>
        ))}
        <figure className="hidden lg:block lg:col-span-4 lg:mt-3 self-center relative mx-auto w-full max-w-[380px] rotate-[-1.5deg]">
          <span aria-hidden="true" className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 w-24 h-6 rotate-[3deg] rounded-[2px] bg-[#f0c96a]/70 shadow-sm" />
          <div className="bg-white p-2.5 pb-8 rounded-md shadow-[0_18px_40px_rgba(10,31,61,0.18)] border border-[#e9edf3]">
            <img src="/UpdatedImages/gcse-english-timed-exam-practice-dubai.webp" alt="GCSE English student in Dubai writing a timed practice answer with a countdown timer on the desk"
              width={1344} height={752} loading="lazy" decoding="async" className="w-full h-auto rounded-[3px]" />
            <figcaption className="absolute bottom-2.5 sm:bottom-3 left-0 right-0 text-center text-[13px] italic text-[#4a5a72]" style={SERIF}>
              timed practice on past papers
            </figcaption>
          </div>
        </figure>
        <div className="snap-start shrink-0 w-[84%] pt-3 md:pt-0 md:mt-2 self-stretch md:self-center flex md:block md:w-auto md:col-span-3 lg:col-span-8">
          <div className="flex-1 flex flex-col justify-center rounded-2xl bg-[#0a1f3d]"><TimingPanel /></div>
        </div>
      </div>
      <div className="md:hidden flex items-center justify-center gap-2 mt-2" aria-hidden="true">
        {[...LANGUAGE_GROUPS, { title: 'timing' }].map((g, i) => (
          <span key={g.title} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-[#C7A24A]' : 'w-1.5 bg-[#cfd8e6]'}`} />
        ))}
        <span className="ml-2 text-[12px] italic text-[#8a6a1f]" style={SERIF}>swipe for more</span>
      </div>
    </div>
  );
}

/** A paper drawn as a compact exam-paper cover: folded corner, time, marks and a weighting ring. */
/** Teaching steps drawn as six closed books: gold spine with the step number, page edges, ribbon bookmark.
    A swipe row on phones, a grid from md up. */
function BookSteps() {
  const [active, setActive] = useState(0);
  const onScroll = (e: UIEvent<HTMLOListElement>) => {
    const el = e.currentTarget;
    const card = el.firstElementChild as HTMLElement | null;
    if (card) setActive(Math.min(STEPS.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + 20))));
  };
  return (
    <div>
      <ol onScroll={onScroll} className="ge-noscroll -mx-4 px-4 flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-px-4 pt-2 pb-7 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-7 md:gap-y-8 md:overflow-visible md:pb-4">
        {STEPS.map(({ Icon, title, text }, i) => (
          <li key={title} className="snap-start shrink-0 w-[80%] md:w-auto">
            <div className="ge-book relative h-full rounded-r-xl rounded-l-[4px] bg-white pl-12 pr-4 py-4 sm:py-5">
              <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-9 rounded-l-[4px] flex flex-col items-center justify-between py-3"
                style={{ background: 'linear-gradient(90deg,#7A5E10 0%,#C7A24A 35%,#f0c96a 55%,#A8892A 80%,#7A5E10 100%)', boxShadow: 'inset -3px 0 4px rgba(0,0,0,0.25)' }}>
                <span className="w-5 h-[2px] bg-[#0a1f3d]/40 rounded-full" />
                <span className="text-[15px] font-bold text-[#0a1f3d]" style={SERIF}>{String(i + 1).padStart(2, '0')}</span>
                <span className="w-5 h-[2px] bg-[#0a1f3d]/40 rounded-full" />
              </span>
              <span aria-hidden="true" className="absolute right-5 -top-1.5 w-3.5 h-10" style={{ background: 'linear-gradient(180deg,#b3261e,#8f1d17)', clipPath: 'polygon(0 0,100% 0,100% 100%,50% 78%,0 100%)' }} />
              <span aria-hidden="true" className="ge-coin w-10 h-10 rounded-full grid place-items-center mb-2.5">
                <Icon className="w-5 h-5 text-[#0a1f3d]" aria-hidden="true" />
              </span>
              <h3 className="text-[15.5px] sm:text-[16px] font-extrabold text-[#0a1f3d] mb-1"><span className="sr-only">Step {i + 1}: </span>{title}</h3>
              <p className="text-[13px] sm:text-[13.5px] text-[#4a5a72] leading-relaxed">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="md:hidden flex items-center justify-center gap-1.5 -mt-3" aria-hidden="true">
        {STEPS.map((st, i) => <span key={st.title} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-[#f0c96a]' : 'w-1.5 bg-white/35'}`} />)}
        <span className="ml-2 text-[12px] italic text-[#f0c96a]" style={SERIF}>swipe through the steps</span>
      </div>
    </div>
  );
}

/** Generic card row: swipeable with position dots below md, the given grid from md up. */
function MobileSwipe({ children, grid, width = 'w-[82%]', hint = 'swipe for more', dark = false, gap = 16 }: { children: ReactNode[]; grid: string; width?: string; hint?: string; dark?: boolean; gap?: number }) {
  const [active, setActive] = useState(0);
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const card = el.firstElementChild as HTMLElement | null;
    if (card) setActive(Math.min(children.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + gap))));
  };
  return (
    <div>
      <div onScroll={onScroll} style={{ gap }} className={`ge-noscroll -mx-4 px-4 flex overflow-x-auto snap-x snap-mandatory scroll-px-4 pb-2 md:mx-0 md:px-0 md:overflow-visible md:pb-0 ${grid}`}>
        {children.map((c, i) => <div key={i} className={`snap-start shrink-0 ${width} md:w-auto`}>{c}</div>)}
      </div>
      <div className="md:hidden flex items-center justify-center gap-1.5 mt-2" aria-hidden="true">
        {children.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? (dark ? 'w-6 bg-[#f0c96a]' : 'w-6 bg-[#C7A24A]') : (dark ? 'w-1.5 bg-white/35' : 'w-1.5 bg-[#cfd8e6]')}`} />)}
        <span className={`ml-2 text-[12px] italic ${dark ? 'text-[#f0c96a]' : 'text-[#8a6a1f]'}`} style={SERIF}>{hint}</span>
      </div>
    </div>
  );
}

function PaperCard({ p }: { p: Paper }) {
  const [label, title] = p.name.split(': ');
  const pct = parseInt(p.weight, 10);
  const C = 2 * Math.PI * 16;
  return (
    <article className="relative flex gap-3 rounded-lg bg-white border border-[#dfe5ee] shadow-[0_6px_16px_rgba(10,31,61,0.06)] px-3.5 py-3 overflow-hidden">
      <span aria-hidden="true" className="absolute top-0 right-0 w-5 h-5" style={{ background: 'linear-gradient(225deg, #f7f3e8 50%, #dfe5ee 50%, #eef2f8 100%)' }} />
      <div className="flex-1 min-w-0">
        <h4 className="text-[13.5px] sm:text-[14px] font-extrabold text-[#0a1f3d] leading-snug">
          <span className="block text-[15px] font-bold text-[#0f4a9b]" style={SERIF}>{label}</span>{title}
        </h4>
        <p className="text-[12.5px] text-[#4a5a72] leading-snug mt-1">{p.what}</p>
        <p className="mt-1.5 flex flex-wrap gap-x-3 text-[12px] font-bold text-[#0a1f3d]">
          <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#8a6a1f]" aria-hidden="true" />{p.time}</span>
          <span className="inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5 text-[#8a6a1f]" aria-hidden="true" />{p.marks}</span>
        </p>
      </div>
      <div className="relative w-11 h-11 shrink-0 self-center" role="img" aria-label={`${p.weight} of the GCSE`}>
        <svg viewBox="0 0 40 40" className="w-11 h-11 -rotate-90" aria-hidden="true">
          <circle cx="20" cy="20" r="16" fill="none" stroke="#eef2f8" strokeWidth="4" />
          <circle cx="20" cy="20" r="16" fill="none" stroke="#C7A24A" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${(C * pct) / 100} ${C}`} />
        </svg>
        <span className="absolute inset-0 grid place-items-center text-[10.5px] font-extrabold text-[#0a1f3d]">{p.weight}</span>
      </div>
    </article>
  );
}

/** Horizontal swipe row on phones with labelled position markers; a 2-column grid from md up. */
function SwipeRow({ labels, children }: { labels: string[]; children: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const card = el.firstElementChild as HTMLElement | null;
    if (card) setActive(Math.min(labels.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + 16))));
  };
  return (
    <div>
      <div onScroll={onScroll} className="ge-noscroll -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 pb-2 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0">
        {children.map((c, i) => <div key={labels[i]} className="snap-start shrink-0 w-[88%] md:w-auto">{c}</div>)}
      </div>
      <div className="md:hidden flex items-center justify-center gap-2 mt-1.5" aria-hidden="true">
        {labels.map((l, i) => <span key={l} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-[#C7A24A]' : 'w-1.5 bg-[#cfd8e6]'}`} />)}
        <span className="ml-1 text-[12px] italic text-[#8a6a1f]" style={SERIF}>swipe for {labels[active === 0 ? 1 : 0]}</span>
      </div>
    </div>
  );
}

/* Exam board paper map: one tab per board. Every panel is in the server-rendered HTML;
   inactive panels use the hidden attribute. Arrow keys move between tabs. */
function PaperMap() {
  const [active, setActive] = useState(0);
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (active + (e.key === 'ArrowRight' ? 1 : BOARDS.length - 1)) % BOARDS.length;
    setActive(next);
    document.getElementById(`gcse-eng-tab-${BOARDS[next].key}`)?.focus();
  };
  return (
    <div>
      <div role="tablist" aria-label="GCSE English exam boards" className="flex justify-center gap-1.5 sm:gap-2 mb-4">
        {BOARDS.map((b, i) => (
          <button key={b.key} id={`gcse-eng-tab-${b.key}`} type="button" role="tab" aria-selected={active === i} aria-controls={`gcse-eng-panel-${b.key}`} tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)} onKeyDown={onKey}
            className={`min-h-[46px] px-3.5 sm:px-6 rounded-2xl text-[13px] sm:text-[14px] font-extrabold border transition ${active === i ? 'text-white border-transparent shadow-md' : 'text-[#0a1f3d] bg-white border-[#d6dfec] hover:border-[#0f4a9b]'}`}
            style={active === i ? { background: 'linear-gradient(135deg,#1e5bb3,#0f4a9b,#0a3a79)' } : undefined}>
            <span className="block leading-tight">{b.label}</span>
            <span className={`block text-[10.5px] font-bold tracking-wide ${active === i ? 'text-[#f0c96a]' : 'text-[#8a6a1f]'}`}>{b.lang.code} · {b.lit.code}</span>
          </button>
        ))}
      </div>
      {BOARDS.map((b, i) => (
        <div key={b.key} id={`gcse-eng-panel-${b.key}`} role="tabpanel" aria-labelledby={`gcse-eng-tab-${b.key}`} hidden={active !== i}>
          <SwipeRow labels={['English Language', 'English Literature']}>
            {[{ label: 'English Language', d: b.lang, Icon: PenTool }, { label: 'English Literature', d: b.lit, Icon: BookOpen }].map(({ label, d, Icon }) => (
              <div key={label} className="h-full">
                <h3 className="inline-flex items-center gap-2 rounded-t-xl bg-[#0a1f3d] text-white px-3.5 py-1.5 text-[13px] font-extrabold">
                  <Icon className="w-4 h-4 text-[#f0c96a]" aria-hidden="true" /><span className="sr-only">{b.label} GCSE </span>{label} <span className="text-[#f0c96a]">{d.code}</span>
                </h3>
                <div className="rounded-b-2xl rounded-tr-2xl bg-[#f7f3e8] border border-[#eadfc4] p-2.5 sm:p-3">
                  <div className="flex flex-col gap-2.5">{d.papers.map((p) => <PaperCard key={p.name} p={p} />)}</div>
                </div>
              </div>
            ))}
          </SwipeRow>
        </div>
      ))}
      <p className="mt-3 text-center text-[11px] sm:text-[12px] leading-snug text-[#6b7a90] max-w-3xl mx-auto">
        Paper details from each board’s published specification, checked December 2026. English Language also has a separately reported Spoken Language endorsement. Your child’s exam entry confirms the exact papers they will sit.
      </p>
    </div>
  );
}

/* Literature: the same sentence before and after a lesson, to show what "analysis" means */
function BeforeAfter() {
  return (
    <MobileSwipe grid="md:grid md:grid-cols-2" width="w-[86%]" hint="swipe to see the analysis">{[
      <figure key="before" className="h-full rounded-2xl border border-red-200 bg-red-50/60 p-4">
        <figcaption className="text-[11px] font-extrabold uppercase tracking-[0.13em] text-red-700 mb-2">Retelling the plot</figcaption>
        <p className="font-serif text-[15px] sm:text-[16px] text-[#3b2a2a] leading-relaxed">“In Act 1, Macbeth meets the witches and they tell him he will be king, so he starts thinking about killing Duncan.”</p>
        <p className="mt-2 text-[12.5px] text-red-800/80">Accurate, but it only says what happens. There is no method and no argument.</p>
      </figure>,
      <figure key="after" className="h-full rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
        <figcaption className="text-[11px] font-extrabold uppercase tracking-[0.13em] text-emerald-700 mb-2">Analysing the method</figcaption>
        <p className="font-serif text-[15px] sm:text-[16px] text-[#1f3329] leading-relaxed">“Shakespeare shows ambition taking hold before Macbeth acts: the aside ‘why do I yield to that suggestion’ presents murder as a temptation he is already obeying.”</p>
        <p className="mt-2 text-[12.5px] text-emerald-800/80">A short quotation, the method named (the aside), and a point that answers the question.</p>
      </figure>,
    ]}</MobileSwipe>
  );
}

/* Hero backdrop: ruled exercise-book lines with a red margin, large quotation marks,
   a margin annotation, underlined words and faint English terms.
   Decorative only; the busier parts are hidden on small screens. */
function HeroPaper() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 35px, rgba(255,255,255,0.05) 35px 36px)' }} />
      <div className="absolute left-[9%] top-0 bottom-0 w-px bg-[#c0392b]/30 hidden sm:block" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 45%, rgba(15,74,155,0.28), transparent 70%)' }} />
      <span className="absolute left-[3%] sm:left-[24%] top-[8%] font-serif text-[110px] sm:text-[180px] leading-none text-white/[0.09] sm:text-white/[0.06] select-none">“</span>
      <span className="hidden sm:block absolute right-[3%] sm:right-[24%] bottom-[-2%] font-serif text-[110px] sm:text-[180px] leading-none text-white/[0.09] sm:text-white/[0.06] select-none">”</span>
      {/* Mobile: a smaller open book (bottom right) and fountain pen (bottom left), kept to the edges so they never sit behind text */}
      <svg className="md:hidden absolute inset-0 w-full h-full" viewBox="0 0 390 640" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(294 536) scale(0.42)">
          <g fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
            <path d="M100 18 C 70 2, 30 0, -3 6 V 126 C 30 120, 70 122, 100 138 Z" />
            <path d="M100 18 C 130 2, 170 0, 203 6 V 126 C 170 120, 130 122, 100 138 Z" />
            <path d="M100 18 V 138" />
          </g>
          <g stroke="#ffffff" strokeOpacity="0.14" strokeWidth="2.4" strokeLinecap="round">
            <path d="M13 30 H 85 M13 48 H 85 M13 66 H 75 M13 84 H 85 M13 102 H 65" />
            <path d="M115 30 H 187 M115 48 H 187 M115 84 H 180 M115 102 H 187" />
          </g>
          <path d="M115 66 H 173" stroke="#f0c96a" strokeOpacity="0.6" strokeWidth="3.4" strokeLinecap="round" />
        </g>
        <g transform="translate(-8 520) rotate(-38) scale(0.55)" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="3" strokeLinejoin="round">
          <rect x="0" y="0" width="48" height="128" rx="10" />
          <path d="M0 40 H 48" />
          <path d="M6 128 L 24 180 L 42 128" />
          <circle cx="24" cy="154" r="4" fill="#f0c96a" fillOpacity="0.6" stroke="none" />
        </g>
        <path className="ge-ink" d="M150 628 q45 -7 90 0" fill="none" stroke="#f0c96a" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <svg className="hidden md:block absolute inset-0 w-full h-full" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice">
        <g fill="none" strokeLinecap="round">
          <path className="ge-ink" d="M330 478 q60 -8 120 0" stroke="#f0c96a" strokeOpacity="0.35" strokeWidth="2.5" />
          <path className="ge-ink" d="M930 150 q70 -10 140 0" stroke="#f0c96a" strokeOpacity="0.3" strokeWidth="2.5" />
        </g>
        {/* open book, top left */}
        <g transform="translate(0 70)">
        <g fill="none" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
          <path d="M175 128 C 145 112, 105 110, 72 116 V 236 C 105 230, 145 232, 175 248 Z" />
          <path d="M175 128 C 205 112, 245 110, 278 116 V 236 C 245 230, 205 232, 175 248 Z" />
          <path d="M175 128 V 248" />
        </g>
        <g stroke="#ffffff" strokeOpacity="0.1" strokeWidth="1.4" strokeLinecap="round">
          <path d="M88 140 H 160 M88 158 H 160 M88 176 H 150 M88 194 H 160 M88 212 H 140" />
          <path d="M190 140 H 262 M190 158 H 262 M190 194 H 255 M190 212 H 262" />
        </g>
        <path d="M190 176 H 248" stroke="#f0c96a" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        {/* fountain pen, right */}
        <g transform="rotate(-38 1080 380)" fill="none" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.8" strokeLinejoin="round">
          <rect x="1056" y="290" width="48" height="128" rx="10" />
          <path d="M1056 330 H 1104" />
          <path d="M1062 418 L 1080 470 L 1098 418" />
          <path d="M1080 448 V 470" strokeOpacity="0.22" />
          <circle cx="1080" cy="444" r="3" fill="#f0c96a" fillOpacity="0.5" stroke="none" />
        </g>
        <g fontFamily="Georgia, serif" fontStyle="italic" fill="#ffffff">
          <text x="330" y="470" fontSize="22" fillOpacity="0.09">imagery</text>
          <text x="935" y="142" fontSize="22" fillOpacity="0.08">juxtaposition</text>
          <text x="1000" y="215" fontSize="15" fillOpacity="0.1" fill="#9ec5ff">effect on reader?</text>
          <text x="70" y="430" fontSize="18" fillOpacity="0.08">AO2 · language, form, structure</text>
          <text x="860" y="520" fontSize="18" fillOpacity="0.08">Paper 1 · Section B</text>
        </g>
      </svg>
    </div>
  );
}

const PAGE_CSS = `
@keyframes ge-ink-draw { from { stroke-dashoffset: 160; } to { stroke-dashoffset: 0; } }
.ge-ink { stroke-dasharray: 160; animation: ge-ink-draw 1.4s cubic-bezier(0.22,1,0.36,1) 0.3s both; }

.ge-book { transform: perspective(1100px) rotateY(-6deg); transform-origin: left center; transition: transform .45s cubic-bezier(0.22,1,0.36,1);
  box-shadow: 3px 3px 0 #f4efe2, 5px 5px 0 #d8d0bd, 7px 7px 0 #f4efe2, 9px 9px 0 #cfc6b0, 18px 22px 30px rgba(3,15,40,0.45); }
.ge-book:hover { transform: perspective(1100px) rotateY(0deg) translateY(-4px); }
.ge-coin { background: radial-gradient(circle at 32% 28%, #fff7d6 0%, #f0c96a 35%, #C7A24A 65%, #8a6a1f 100%);
  box-shadow: inset 0 -3px 5px rgba(90,60,0,0.45), inset 0 2px 3px rgba(255,255,255,0.7), 0 4px 10px rgba(122,94,16,0.35); }
@media (prefers-reduced-motion: reduce) { .ge-book { transition: none; } }
.ge-noscroll { scrollbar-width: none; }
.ge-noscroll::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: reduce) { .ge-ink { animation: none; stroke-dasharray: none; } }
`;

/* ── Page ────────────────────────────────────────────────────────────── */

export default function GCSEEnglishTutorDubaiPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://ustaad.ae${URL_PATH}#service`,
    name: 'GCSE English Tutor in Dubai',
    serviceType: 'GCSE English tutoring',
    description: DESCRIPTION,
    url: `https://ustaad.ae${URL_PATH}`,
    image: `https://ustaad.ae${HERO_IMG}`,
    provider: { '@type': 'EducationalOrganization', '@id': 'https://ustaad.ae/#organization', name: 'Ustaad', url: 'https://ustaad.ae' },
    areaServed: { '@type': 'City', name: 'Dubai' },
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: `https://ustaad.ae${URL_PATH}`, name: 'Live online one-to-one lessons' },
    audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: 'GCSE students in Year 10 and Year 11' },
    about: [
      { '@type': 'Thing', name: 'GCSE English Language' },
      { '@type': 'Thing', name: 'GCSE English Literature' },
    ],
    offers: { '@type': 'Offer', priceCurrency: 'AED', category: 'Paid', availability: 'https://schema.org/InStock' },
  };

  return (
    <Layout>
      <div onClick={(e) => trackDelegatedClick(e, LEAD_SOURCE)}>
      <SEOHead
        title={TITLE}
        description={DESCRIPTION}
        canonical={URL_PATH}
        ogImage={HERO_IMG}
        placename="Dubai, UAE"
        schema={[
          breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'GCSE', url: '/gcse' }, { name: 'GCSE Tutor Dubai', url: '/gcse-tutor-dubai' }, { name: 'GCSE English Tutor Dubai', url: URL_PATH }]),
          serviceSchema,
          faqSchema(FAQS),
        ]}
      />

      <style>{PAGE_CSS}</style>

      {/* ── 01 HERO ── */}
      <section className="relative -mt-10 overflow-hidden bg-[#060f22] flex flex-col items-center justify-center pt-[104px] pb-24 sm:pt-20 sm:pb-16">
        <HeroPaper />
        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl w-full">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold text-blue-100/90 bg-white/[0.08] border border-white/15 mb-3 shadow-sm">
            DUBAI | YEAR 10 &amp; 11 · AQA · EDEXCEL · OCR | ONLINE 1-TO-1
          </div>
          <h1 className="font-extrabold tracking-tight text-white leading-[1.14] mb-3 text-[clamp(1.75rem,4.2vw,3rem)] max-w-3xl">
            GCSE English Tutor in Dubai{' '}
            <span style={GOLD_TEXT}>for Language and Literature</span>
          </h1>
          <p className="text-blue-100/85 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl mb-5 px-4 font-medium">
            One-to-one online GCSE English tuition for Year 10 and Year 11 students in Dubai, planned around your child’s exam board, set texts and the feedback on their last essay or mock.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full px-4 mb-4">
            <a href={ENQUIRE} data-ga-event="orientation_cta_click" data-ga-location="hero" className="inline-flex items-center justify-center gap-2 w-full max-w-[290px] sm:w-auto sm:max-w-none sm:min-w-[220px] px-7 h-11 rounded-full font-bold text-xs sm:text-sm text-white transition-all hover:-translate-y-0.5 shadow-lg"
              style={{ background: 'linear-gradient(135deg,#1e5bb3,#0f4a9b,#0a3a79)', boxShadow: '0 4px 16px rgba(15,74,155,0.5)' }}>
              Book a free 15-min orientation
            </a>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" data-ga-event="whatsapp_click" data-ga-location="hero" className="inline-flex items-center justify-center gap-2 w-full max-w-[290px] sm:w-auto sm:max-w-none sm:min-w-[220px] px-6 h-11 rounded-full font-bold text-xs sm:text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] transition-all hover:-translate-y-0.5 shadow-md shadow-[#25D366]/20">
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Us
            </a>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs text-blue-200/75">
            {['Online, one to one', 'Free 15-min orientation', 'Every lesson recorded'].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#f0c96a]" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StatsBar />

      {/* ── 02 WHY CHOOSE ── */}
      <section className="relative overflow-hidden py-9 sm:py-12" style={{ background: 'linear-gradient(160deg,#0a1f3d 0%,#0f2f63 55%,#0f4a9b 100%)' }}>
        <WhyBg />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            dark
            eyebrow="Why families choose Ustaad"
            title={<>Why choose our <span style={GOLD_TEXT}>GCSE English tutoring</span></>}
            intro="Most GCSE English marks are lost in how an answer is built, not in what a student knows."
          />
          <div className="grid lg:grid-cols-12 gap-5 lg:gap-10 items-center">
            <div className="min-w-0 lg:col-span-5">
              <MarkedAnswer />
            </div>
            <div className="min-w-0 lg:col-span-7">
              <MobileSwipe grid="md:grid md:grid-cols-2" gap={14} dark>
                {REASONS.map((r, i) => <ReasonTile key={r.title} {...r} n={i + 1} />)}
              </MobileSwipe>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 GCSE OR IGCSE ── */}
      <section className="py-7 sm:py-10 bg-[#f4f7fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Check first"
            title={<>GCSE or IGCSE English? <span style={{ color: NAVY }}>Check before you book</span></>}
            intro="Many British-curriculum schools in Dubai enter students for IGCSE English, not UK GCSE English, and the papers are different. So the first thing we check is which qualification is on your child’s exam entry."
          />
          <div className="grid md:grid-cols-3 gap-2.5 sm:gap-4" role="list" aria-label="Which English qualification your child sits and where to find tutoring for it">
            {QUAL_ROWS.map((r, i) => {
              const here = i === 0;
              return (
                <div key={r.sits} role="listitem" className={`relative rounded-xl bg-white border overflow-hidden ${here ? 'border-[#C7A24A] shadow-[0_10px_28px_rgba(199,162,74,0.18)]' : 'border-[#e3e9f2]'}`}>
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px]" style={{ background: here ? GOLD : '#f2a7a7' }} />
                  <div className="p-3 sm:p-4 pt-3.5 sm:pt-5">
                    <h3 className={`text-[14.5px] sm:text-[15.5px] font-extrabold text-[#0a1f3d] leading-snug ${here ? 'pr-24' : ''}`}><span className="sr-only">If your child sits </span>{r.sits}</h3>
                    <p className="mt-1.5 sm:mt-2 flex flex-wrap gap-1">
                      {r.boards.split(' · ').map((c) => (
                        <span key={c} className="text-[11px] sm:text-[11.5px] font-semibold text-[#0f4a9b] bg-[#0f4a9b]/[0.06] border border-[#0f4a9b]/15 rounded-md px-1.5 py-0.5">{c}</span>
                      ))}
                    </p>
                    <p className="mt-2 sm:mt-3 sm:pt-2.5 sm:border-t sm:border-dashed sm:border-[#dfe5ee] text-[12.5px] sm:text-[13px] text-[#4a5a72]">
                      <span className="font-bold text-[#0a1f3d]">Where to look: </span>{r.where}
                    </p>
                  </div>
                  {here && (
                    <span aria-hidden="true" className="absolute top-3 right-2.5 rotate-[6deg] rounded-md border-2 border-[#C7A24A] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#8a6a1f] bg-white/80" style={SERIF}>
                      You are here
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 04 LANGUAGE ── */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="English Language"
            title={<>GCSE English Language <span style={{ color: NAVY }}>tuition</span></>}
            intro="English Language papers are unseen: your child cannot revise the extracts in advance. Marks come from skills that improve with feedback, which is why one-to-one practice helps here."
          />
          <NotebookStrip />

        </div>
      </section>

      {/* ── 05 LITERATURE ── */}
      <section className="py-8 sm:py-12 bg-[#f4f7fc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="English Literature"
            title={<>GCSE English Literature <span style={{ color: NAVY }}>tuition</span></>}
            intro="GCSE English Literature exams are closed book on every board, so your child quotes from memory. Lessons cover the texts their school has chosen and the essay skills that turn knowing a text into marks."
          />
          <div className="grid lg:grid-cols-12 gap-5 lg:gap-8 items-start mb-5 sm:mb-6">
            <div className="hidden md:block lg:col-span-5">
              <img src="/UpdatedImages/gcse-english-literature-quotation-cards-poetry.webp" alt="Annotated GCSE English Literature poetry anthology with colour-coded quotation revision cards"
                width={1344} height={752} loading="lazy" decoding="async" className="w-full h-auto rounded-2xl shadow-[0_16px_40px_rgba(10,31,61,0.15)]" />
            </div>
            <div className="lg:col-span-7">
              <h3 className="text-[16px] sm:text-[19px] font-extrabold text-[#0a1f3d] mb-2 sm:mb-3">What Literature lessons cover</h3>
              <MobileSwipe grid="md:grid md:grid-cols-2" width="w-[70%]" gap={10}>
                {LITERATURE_ITEMS.map(([k, v]) => (
                  <div key={k} className="h-full rounded-xl bg-white border border-[#e3e9f2] p-3">
                    <span className="block text-[14px] font-extrabold text-[#0a1f3d] mb-0.5">{k}</span>
                    <span className="block text-[13px] text-[#4a5a72] leading-relaxed">{v.charAt(0).toUpperCase() + v.slice(1)}.</span>
                  </div>
                ))}
              </MobileSwipe>
            </div>
          </div>
          <h3 className="text-[16px] sm:text-[19px] font-extrabold text-[#0a1f3d] mb-2 sm:mb-1 text-center">The same point, before and after</h3>
          <p className="hidden sm:block text-[13.5px] text-[#4a5a72] text-center mb-4 max-w-2xl mx-auto">The most common Literature problem is retelling the story. Here is what changes when a sentence starts analysing instead.</p>
          <BeforeAfter />
        </div>
      </section>

      {/* ── 06 EXAM BOARDS ── */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Exam board support"
            title={<>GCSE English for <span style={{ color: NAVY }}>AQA, Pearson Edexcel and OCR</span></>}
            intro="Paper titles, set texts, timings and mark schemes all differ by board, so the tutor confirms your child’s board at the first lesson and works from its own past papers. Choose a board to see its papers."
          />
          <PaperMap />
        </div>
      </section>

      {/* ── 07 TEACHING APPROACH ── */}
      <section className="relative overflow-hidden py-8 sm:py-12" style={{ background: 'linear-gradient(135deg,#1e5bb3 0%,#0f4a9b 55%,#0a3a79 100%)' }}>
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 31px, rgba(255,255,255,0.06) 31px 32px)' }} />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead dark eyebrow="Our teaching approach" title={<>How our GCSE English <span style={GOLD_TEXT}>lessons work</span></>}
            intro="Six steps, from the first look at your child’s work to regular checks on how it is changing." />
          <BookSteps />
          <p className="mt-5 text-center text-[13.5px] text-blue-100/90 max-w-2xl mx-auto">
            We do not promise a particular grade. We will show you what we are working on and how your child’s answers are changing.
          </p>
        </div>
      </section>

      {/* ── 08 WHO CAN BENEFIT ── */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Who it is for" title={<>Who GCSE English tutoring <span style={{ color: NAVY }}>is for</span></>} />
          <MobileSwipe grid="md:grid md:grid-cols-3 lg:grid-cols-5" width="w-[72%]" gap={12}>
            {AUDIENCE.map((a) => (
              <div key={a.title} className="h-full rounded-2xl border border-[#e3e9f2] bg-[#fbfcfe] p-4">
                <h3 className="text-[15px] font-extrabold text-[#0a1f3d] mb-1">{a.title}</h3>
                <p className="text-[13px] text-[#4a5a72] leading-relaxed">{a.text}</p>
              </div>
            ))}
          </MobileSwipe>
        </div>
      </section>

      {/* ── 09 TUTORS AND DELIVERY ── */}
      <section className="py-8 sm:py-12 bg-[#f4f7fc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <SectionHead eyebrow="Your tutor" title={<>Who teaches <span style={{ color: NAVY }}>your child</span></>} />
            <div className="rounded-2xl bg-white border border-[#e3e9f2] p-4 sm:p-5 text-[14px] text-[#4a5a72] leading-relaxed">
              <p className="mb-3">Your child is matched with an English specialist whose experience fits their exam board and year group, and the same tutor teaches them each week.</p>
              <p className="mb-3">At the free 15-minute orientation you can ask about the tutor’s background and teaching experience before you book anything.</p>
              <p>See <a href="/tutors" className={linkCls}>how Ustaad checks and matches tutors</a> before the first lesson.</p>
            </div>
          </div>
          <div className="mt-8 sm:mt-10">
            <SectionHead eyebrow="Location and delivery" title={<>Online GCSE English lessons <span style={{ color: NAVY }}>across Dubai</span></>} />
            <div className="grid lg:grid-cols-2 gap-5 lg:gap-8 items-center">
            <img src="/UpdatedImages/gcse-english-creative-writing-feedback-tablet.webp" alt="English tutor marking a GCSE creative writing answer on a tablet during an online lesson"
              width={1344} height={752} loading="lazy" decoding="async" className="hidden md:block w-full h-auto rounded-2xl shadow-[0_16px_40px_rgba(10,31,61,0.15)]" />
            <div>
            <MobileSwipe grid="md:grid md:grid-cols-1" width="w-[80%]" gap={10}>
              {[
                { Icon: Laptop, t: <><strong className="text-[#0a1f3d]">Online only.</strong> Ustaad has no tutoring centre in Dubai and does not offer home visits, so families anywhere in Dubai use the same service.</> },
                { Icon: CalendarDays, t: <><strong className="text-[#0a1f3d]">Scheduling.</strong> Lessons are booked at times that fit around school, on UAE time (GMT+4).</> },
                { Icon: Video, t: <><strong className="text-[#0a1f3d]">Recorded.</strong> Every lesson is recorded, and essays are shared and marked on screen.</> },
              ].map(({ Icon, t }, i) => (
                <div key={i} className="h-full flex gap-2.5 rounded-xl bg-white border border-[#e3e9f2] p-3 text-[13.5px] text-[#4a5a72]"><Icon className="w-5 h-5 text-[#0f4a9b] shrink-0 mt-0.5" aria-hidden="true" /><span>{t}</span></div>
              ))}
            </MobileSwipe>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10 FAQ ── */}
      <section id="faqs" className="py-8 sm:py-12 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-4 lg:gap-8 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0f4a9b]/5 border border-[#0f4a9b]/12 text-[#0f4a9b] text-xs font-bold mb-2.5">FAQ</div>
              <h2 className="text-xl sm:text-2xl lg:text-[27px] font-extrabold text-[#0a1f3d] leading-tight mb-2">
                GCSE English tutor in Dubai: <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0f4a9b] to-[#1e5ba8]">questions parents ask</span>
              </h2>
              <p className="hidden sm:block text-gray-600 text-[13.5px] leading-relaxed">What lessons include, exam boards, year groups, online lessons and how to get started.</p>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-2">
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={faq.q} className="rounded-2xl border bg-white transition-colors" style={{ borderColor: isOpen ? NAVY : 'rgba(15,74,155,0.14)' }}>
                    <button type="button" onClick={() => setOpenFaq(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`gcse-eng-faq-${i}`}
                      className="w-full flex items-center gap-3 text-left px-3 py-2.5 sm:px-4 min-h-[48px]">
                      <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-extrabold" style={{ background: isOpen ? NAVY : 'rgba(15,74,155,0.08)', color: isOpen ? '#fff' : NAVY }}>{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="flex-1 font-semibold text-[#0a1f3d] text-[14px] leading-snug">{faq.q}</h3>
                      {isOpen ? <Minus className="w-4 h-4 text-[#0f4a9b]" aria-hidden="true" /> : <Plus className="w-4 h-4 text-[#0f4a9b]" aria-hidden="true" />}
                    </button>
                    <div id={`gcse-eng-faq-${i}`} hidden={!isOpen} className="px-4 pb-4 pl-14">
                      <p className="text-gray-600 text-[13.5px] leading-relaxed">
                        {faq.a.includes('English tutoring page') ? (
                          <>{faq.a.split('English tutoring page')[0]}<a href="/english" className={linkCls}>English tutoring page</a>{faq.a.split('English tutoring page')[1]}</>
                        ) : faq.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 11 FINAL CTA ── */}
      <section id="enquire" className="scroll-mt-24 py-8 sm:py-12" style={{ background: `linear-gradient(135deg, ${INK} 0%, #0f3a7a 60%, #1e5ba8 100%)` }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-5 text-center lg:text-left text-white">
            <h2 className="text-[24px] sm:text-[30px] font-extrabold leading-tight mb-2">Book a free 15-minute orientation</h2>
            <p className="text-blue-100/85 text-[14px] sm:text-[15px] leading-relaxed mb-4">
              Tell us your child’s year group, exam board and what their last English feedback said. We will suggest a starting point and match a GCSE English tutor.
            </p>
            <ul className="grid gap-1.5 text-[13.5px] text-blue-100/85 max-w-sm mx-auto lg:mx-0">
              {['No obligation to book lessons', 'Same-board tutor matching', 'Lessons online across Dubai'].map((t) => (
                <li key={t} className="flex items-center gap-2 justify-center lg:justify-start"><CheckCircle2 className="w-4 h-4 text-[#f0c96a]" aria-hidden="true" /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <QuickEnquiryForm
              idPrefix="gcse-eng"
              leadSource={LEAD_SOURCE}
              subject="GCSE English"
              curriculum="GCSE"
              area="Dubai"
              whatsappUrl={WA_URL}
              yearOptions={[
                { value: 'year-9', label: 'Year 9' },
                { value: 'year-10', label: 'Year 10' },
                { value: 'year-11', label: 'Year 11' },
                { value: 'other', label: 'Other' },
              ]}
              boardOptions={[
                { value: 'aqa', label: 'AQA' },
                { value: 'edexcel', label: 'Pearson Edexcel' },
                { value: 'ocr', label: 'OCR' },
                { value: 'igcse', label: 'IGCSE (Cambridge or Edexcel)' },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ── RELATED ── */}
      <section className="py-8 sm:py-10 bg-[#f4f7fc] border-t border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg sm:text-2xl font-extrabold text-[#0a1f3d] mb-1">More English and GCSE support</h2>
          <p className="text-[13px] sm:text-sm text-[#4a5a72] mb-4">Other Ustaad pages for English students and GCSE families in Dubai.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            {[
              { label: 'English Tutoring UAE', href: '/english', note: 'IGCSE, A-Level, IB and AP' },
              { label: 'GCSE Tutor Dubai', href: '/gcse-tutor-dubai', note: 'Every GCSE subject' },
              { label: 'IGCSE Tutor Dubai', href: '/igcse-tutor-dubai', note: 'Cambridge and Edexcel' },
              { label: 'GCSE Tutors UAE', href: '/gcse', note: 'AQA, Edexcel and OCR' },
            ].map((l) => (
              <a key={l.href} href={l.href} className="group rounded-xl border border-[#e3e9f2] bg-white px-3 py-2.5 hover:border-[#0f4a9b]/40 transition-colors">
                <span className="flex items-center justify-between text-[13.5px] font-bold text-[#0a1f3d] group-hover:text-[#0f4a9b] leading-tight">{l.label}</span>
                <span className="block text-[12px] text-[#6b7a90] leading-tight mt-0.5">{l.note}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      </div>
    </Layout>
  );
}
