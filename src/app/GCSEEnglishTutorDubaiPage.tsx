import { useState, type ReactNode, type KeyboardEvent, type UIEvent, type PointerEvent } from 'react';
import { Plus, Minus, LifeBuoy, Sparkles, GraduationCap, Mic, MonitorUp, MessageCircle, CheckCircle2, Drama, Feather, Quote, Library, AlignLeft, BookOpen, PenTool, Clock, Users, Target, FileText, Video, CalendarDays, Laptop } from 'lucide-react';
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
const DESCRIPTION = 'GCSE English tutor in Dubai: online 1-to-1 Language and Literature lessons on AQA, Edexcel or OCR papers, set texts and timed essays. Free 15-min orientation.';

const NAVY = '#0f4a9b';
const INK = '#0a1f3d';
const GOLD = 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)';
const GOLD_TEXT = { background: 'linear-gradient(92deg,#f0c96a 0%,#fde68a 50%,#C7A24A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' } as const;
const linkCls = 'text-[#0f4a9b] font-semibold underline decoration-[#0f4a9b]/30 underline-offset-2 hover:decoration-[#0f4a9b]';

/* ── Content ─────────────────────────────────────────────────────────── */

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
        <div className="ps-[42px] pe-3.5 sm:pe-4 pt-5 pb-3.5">
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="w-8 h-8 shrink-0 rounded-full grid place-items-center bg-[#0f4a9b]/[0.08] border border-dashed border-[#0f4a9b]/40">
              <Icon className="w-4 h-4 text-[#0f4a9b]" aria-hidden="true" />
            </span>
            <h3 className="flex-1 text-[16px] font-extrabold text-[#0a1f3d]">
              <span style={{ background: 'linear-gradient(transparent 58%, rgba(240,201,106,0.55) 58%)' }}>{title}</span>
            </h3>
            <span className="text-[22px] leading-none font-bold text-[#9a7a2c]" style={SERIF} aria-hidden="true">{String(n).padStart(2, '0')}</span>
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
          <div key={g.title} className="relative snap-start shrink-0 w-[84%] md:w-auto lg:col-span-4">
            <NotebookCard n={i + 1} {...g} />
          </div>
        ))}
        <figure className="hidden lg:block lg:col-span-4 lg:mt-3 self-center relative mx-auto w-full max-w-[380px] rotate-[-1.5deg]">
          <span aria-hidden="true" className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 w-24 h-6 rotate-[3deg] rounded-[2px] bg-[#f0c96a]/70 shadow-sm" />
          <div className="bg-white p-2.5 pb-8 rounded-md shadow-[0_18px_40px_rgba(10,31,61,0.18)] border border-[#e9edf3]">
            <img src="/UpdatedImages/gcse-english-timed-exam-practice-dubai.webp" srcSet="/UpdatedImages/gcse-english-timed-exam-practice-dubai-720.webp 720w, /UpdatedImages/gcse-english-timed-exam-practice-dubai.webp 1344w" sizes="380px" alt="GCSE English student in Dubai writing a timed practice answer with a countdown timer on the desk"
              width={1344} height={752} loading="lazy" decoding="async" className="w-full h-auto rounded-[3px]" />
            <figcaption className="absolute bottom-2.5 sm:bottom-3 left-0 right-0 text-center text-[13px] italic text-[#4a5a72]" style={SERIF}>
              timed practice on past papers
            </figcaption>
          </div>
        </figure>
        <div className="relative snap-start shrink-0 w-[84%] pt-3 md:pt-0 md:mt-2 self-stretch md:self-center flex md:block md:w-auto md:col-span-3 lg:col-span-8">
          <div className="flex-1 flex flex-col justify-center rounded-2xl bg-[#0a1f3d]"><TimingPanel /></div>
        </div>
      </div>
      <div className="md:hidden flex items-center justify-center gap-2 mt-2" aria-hidden="true">
        {[...LANGUAGE_GROUPS, { title: 'timing' }].map((g, i) => (
          <span key={g.title} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-[#C7A24A]' : 'w-1.5 bg-[#cfd8e6]'}`} />
        ))}
        <span className="ms-2 text-[12px] italic text-[#8a6a1f]" style={SERIF}>swipe for more</span>
      </div>
    </div>
  );
}

/** A paper drawn as a compact exam-paper cover: folded corner, time, marks and a weighting ring. */
/** Teaching steps drawn as six closed books: gold spine with the step number, page edges, ribbon bookmark.
    A swipe row on phones, a grid from md up. */
/** Animated online-lesson window: a shared Macbeth paragraph, the word "yield" highlighted, a tutor comment, live video tiles. Decorative. */
function LessonWindow() {
  return (
    <div aria-hidden="true" className="relative mx-auto max-w-[500px] rounded-2xl bg-[#0a1f3d] p-2 sm:p-2.5 shadow-[0_24px_50px_rgba(10,31,61,0.28)]">
      <div className="flex items-center justify-between px-2 pb-2">
        <div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#e2463b]/80" /><span className="w-2.5 h-2.5 rounded-full bg-[#f0c96a]/80" /><span className="w-2.5 h-2.5 rounded-full bg-[#4ade80]/70" /></div>
        <span className="text-[10.5px] sm:text-[11px] font-semibold text-blue-100/85">Online lesson · GCSE English Literature</span>
        <span className="flex items-center gap-1 text-[10px] font-extrabold tracking-wider text-[#ff8a80]"><span className="ge-rec w-2 h-2 rounded-full bg-[#e2463b]" />REC</span>
      </div>
      <div className="grid grid-cols-[1fr_28%] gap-2 items-stretch">
        {/* shared essay */}
        <div className="relative flex flex-col rounded-xl bg-white p-3 sm:p-3.5">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8a6a1f]">Shared essay</p>
            <span className="text-[9.5px] font-semibold text-[#56657a]">Macbeth · Act 1</span>
          </div>
          <p className="text-[11.5px] sm:text-[12.5px] leading-[1.6] text-[#2a3a52]" style={SERIF}>
            Macbeth asks “why do I <span className="relative inline-block"><span className="ge-hl absolute inset-x-[-2px] inset-y-[1px] rounded-sm bg-[#f0c96a]/70" /><span className="relative font-bold text-[#0a1f3d]">yield</span></span> to that suggestion”, which shows the murder already tempts him before he has decided anything.
          </p>
          <div className="ge-note mt-2 flex items-start gap-1.5 rounded-lg bg-[#effaf3] border border-[#cdebd8] px-2 py-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 mt-[1px] shrink-0 text-[#1f8a4c]" />
            <p className="text-[10.5px] sm:text-[11px] leading-snug text-[#17663a]"><span className="font-bold">Tutor:</span> Good choice. Now say what “yield” suggests about his will.</p>
          </div>
          <div className="mt-auto pt-2.5 flex flex-wrap gap-1.5">
            {['Quotation', 'Language analysis', 'Writer’s method'].map((c) => <span key={c} className="rounded-full bg-[#eef4ff] border border-[#dbe6f7] px-2 py-0.5 text-[9.5px] font-semibold text-[#0f4a9b]">{c}</span>)}
          </div>
        </div>
        {/* video tiles */}
        <div className="flex flex-col justify-between gap-2">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-[#1e5bb3]">
            <img src="/UpdatedImages/gcse-english-lesson-tutor-avatar.webp" alt="" width={240} height={240} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-center" />
            <span className="ge-speak absolute inset-0 rounded-xl ring-2 ring-[#f0c96a]" />
            <span className="absolute left-1.5 bottom-1.5 flex items-center gap-1 rounded-md bg-[#0a1f3d]/75 px-1.5 py-0.5 text-[9px] font-semibold text-white">
              <span className="flex items-end gap-[2px] h-2">{[0, 1, 2].map((b) => <span key={b} className="ge-wave w-[2px] h-full rounded-full bg-[#f0c96a]" style={{ animationDelay: `${b * 0.15}s` }} />)}</span>Tutor
            </span>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-xl bg-[#f3e2b3]">
            <img src="/UpdatedImages/gcse-english-lesson-student-avatar.webp" alt="" width={240} height={240} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-center" />
            <span className="absolute left-1.5 bottom-1.5 flex items-center gap-1 rounded-md bg-[#0a1f3d]/75 px-1.5 py-0.5 text-[9px] font-semibold text-white"><Mic className="w-2.5 h-2.5" />Student</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 px-1 pt-2.5 pb-0.5">
        <div className="flex items-center gap-2">
          {[Mic, Video, MonitorUp].map((I, i) => <span key={i} className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"><I className="w-3.5 h-3.5 text-white/85" /></span>)}
        </div>
        <span className="text-[10px] font-semibold text-blue-100/75">UAE time · GMT+4</span>
      </div>
    </div>
  );
}

/** A small pencil drawn in brand colours: red eraser, navy ferrule, gold body, sharpened tip. */
function Pencil() {
  return (
    <svg width="78" height="20" viewBox="0 0 56 14" aria-hidden="true" className="drop-shadow-[0_2px_3px_rgba(10,31,61,0.25)]">
      <defs><linearGradient id="gePencilBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d77e" /><stop offset="0.5" stopColor="#C7A24A" /><stop offset="1" stopColor="#8a6a1f" /></linearGradient></defs>
      <rect x="0" y="2" width="7" height="10" rx="2" fill="#d9574d" />
      <rect x="6" y="2" width="6" height="10" fill="#0a1f3d" />
      <rect x="12" y="2" width="30" height="10" fill="url(#gePencilBody)" />
      <path d="M42 2 L53 7 L42 12 Z" fill="#ecd3a6" />
      <path d="M49.5 5.4 L53 7 L49.5 8.6 Z" fill="#0a1f3d" />
    </svg>
  );
}

/** Teaching steps as lesson cards: a pencil draws a navy-to-gold line across the top, longer at each step. */
function PencilSteps() {
  return (
    <MobileSwipe grid="md:grid md:grid-cols-2 lg:grid-cols-3" gap={16} hint="swipe through the steps">
      {STEPS.map(({ Icon, title, text }, i) => {
        const pct = Math.round(((i + 1) / STEPS.length) * 100);
        return (
          <article key={title} className="group relative h-full rounded-2xl bg-white border border-[#e3e9f2] shadow-[0_10px_28px_rgba(10,31,61,0.07)] px-4 sm:px-5 pt-4 pb-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(15,74,155,0.13)]">
            <div className="relative h-5 mb-3 me-14" aria-hidden="true">
              <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-[#eef2f8]" />
              <span className="absolute left-0 top-1/2 -translate-y-1/2 h-[3px] rounded-full" style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#0f4a9b,#C7A24A)' }} />
              <span className="absolute top-1/2 -translate-y-1/2" style={{ left: `max(0px, calc(${pct}% - 70px))` }}><Pencil /></span>
            </div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[30px] font-bold leading-none text-[#0f4a9b]" style={SERIF}>{String(i + 1).padStart(2, '0')}</span>
              <span className="w-px h-8 bg-[#e3e9f2]" />
              <span className="inline-flex w-9 h-9 rounded-lg items-center justify-center bg-[#fbf6e9] border border-[#efe1bd]"><Icon className="w-[18px] h-[18px] text-[#8a6a1f]" aria-hidden="true" /></span>
              <h3 className="text-[15.5px] sm:text-[16px] font-extrabold text-[#0a1f3d] leading-tight"><span className="sr-only">Step {i + 1}: </span>{title}</h3>
            </div>
            <p className="text-[13px] sm:text-[13.5px] text-[#4a5a72] leading-relaxed">{text}</p>
          </article>
        );
      })}
    </MobileSwipe>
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
        {children.map((c, i) => <div key={i} className={`relative snap-start shrink-0 ${width} md:w-auto`}>{c}</div>)}
      </div>
      <div className="md:hidden flex items-center justify-center gap-1.5 mt-2" aria-hidden="true">
        {children.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? (dark ? 'w-6 bg-[#f0c96a]' : 'w-6 bg-[#C7A24A]') : (dark ? 'w-1.5 bg-white/35' : 'w-1.5 bg-[#cfd8e6]')}`} />)}
        <span className={`ms-2 text-[12px] italic ${dark ? 'text-[#f0c96a]' : 'text-[#8a6a1f]'}`} style={SERIF}>{hint}</span>
      </div>
    </div>
  );
}

/** One paper as a clean row: label and title, a one-line summary, then time, marks and share of the GCSE. */
function PaperRow({ p }: { p: Paper }) {
  const [label, title] = p.name.split(': ');
  return (
    <article className="py-3 sm:py-3.5 first:pt-0 last:pb-0">
      <div className="flex items-baseline justify-between gap-3">
        <h4 className="text-[13.5px] sm:text-[14px] font-bold text-[#0a1f3d] leading-snug">
          <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#8a6a1f] mb-0.5">{label}</span>{title}
        </h4>
        <span className="shrink-0 text-[20px] sm:text-[22px] font-extrabold leading-none text-[#0f4a9b] tabular-nums">{p.weight}<span className="sr-only"> of the GCSE</span></span>
      </div>
      <p className="mt-1 text-[12.5px] text-[#4a5a72] leading-snug">{p.what}</p>
      <div className="mt-2 flex items-center gap-3">
        <span className="flex-1 h-1 rounded-full bg-[#eef2f8] overflow-hidden" aria-hidden="true"><span className="block h-full rounded-full bg-[#0f4a9b]" style={{ width: p.weight }} /></span>
        <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#4a5a72]"><Clock className="w-3.5 h-3.5 text-[#9aa8bd]" aria-hidden="true" />{p.time}</span>
        <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#4a5a72]"><FileText className="w-3.5 h-3.5 text-[#9aa8bd]" aria-hidden="true" />{p.marks}</span>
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
        {children.map((c, i) => <div key={labels[i]} className="relative snap-start shrink-0 w-[88%] md:w-auto">{c}</div>)}
      </div>
      <div className="md:hidden flex items-center justify-center gap-2 mt-1.5" aria-hidden="true">
        {labels.map((l, i) => <span key={l} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-[#C7A24A]' : 'w-1.5 bg-[#cfd8e6]'}`} />)}
        <span className="ms-1 text-[12px] italic text-[#8a6a1f]" style={SERIF}>swipe for {labels[active === 0 ? 1 : 0]}</span>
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
      <div className="flex justify-center mb-5">
        <div role="tablist" aria-label="GCSE English exam boards" className="inline-flex p-1 rounded-full bg-[#f1f4f9] border border-[#e3e9f2]">
          {BOARDS.map((b, i) => (
            <button key={b.key} id={`gcse-eng-tab-${b.key}`} type="button" role="tab" aria-selected={active === i} aria-controls={`gcse-eng-panel-${b.key}`} tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)} onKeyDown={onKey}
              className={`min-h-[40px] px-4 sm:px-6 rounded-full text-[13px] sm:text-[14px] font-bold transition ${active === i ? 'bg-[#0a1f3d] text-white shadow-sm' : 'text-[#4a5a72] hover:text-[#0a1f3d]'}`}>
              {b.label}
            </button>
          ))}
        </div>
      </div>
      {BOARDS.map((b, i) => (
        <div key={b.key} id={`gcse-eng-panel-${b.key}`} role="tabpanel" aria-labelledby={`gcse-eng-tab-${b.key}`} hidden={active !== i}>
          <SwipeRow labels={['English Language', 'English Literature']}>
            {[{ label: 'English Language', d: b.lang, Icon: PenTool }, { label: 'English Literature', d: b.lit, Icon: BookOpen }].map(({ label, d, Icon }) => (
              <div key={label} className="h-full rounded-2xl bg-white border border-[#e3e9f2] shadow-[0_4px_18px_rgba(10,31,61,0.05)] overflow-hidden">
                <h3 className="flex items-center gap-2.5 px-4 sm:px-5 py-3 border-b border-[#eef2f8] text-[14.5px] sm:text-[15px] font-extrabold text-[#0a1f3d]">
                  <span className="w-8 h-8 shrink-0 rounded-lg grid place-items-center bg-[#eef4ff]"><Icon className="w-4 h-4 text-[#0f4a9b]" aria-hidden="true" /></span>
                  <span><span className="sr-only">{b.label} GCSE </span>{label}</span>
                  <span className="ms-auto text-[11.5px] font-bold text-[#8a6a1f] bg-[#C7A24A]/[0.1] border border-[#C7A24A]/30 rounded-md px-2 py-0.5">{d.code}</span>
                </h3>
                <div className="px-4 sm:px-5 py-3.5 divide-y divide-[#eef2f8]">{d.papers.map((p) => <PaperRow key={p.name} p={p} />)}</div>
              </div>
            ))}
          </SwipeRow>
        </div>
      ))}
      <p className="mt-3 text-center text-[11px] sm:text-[12px] leading-snug text-[#56657a] max-w-3xl mx-auto">
        Paper details from each board’s published specification, checked December 2026. English Language also has a separately reported Spoken Language endorsement. Your child’s exam entry confirms the exact papers they will sit.
      </p>
    </div>
  );
}

const LIT_ICONS = [Drama, BookOpen, Library, Feather, AlignLeft, Quote];

/** A Literature topic as a revision card: navy spine with a gold dot, icon, serif title. */
function LitCard({ k, v, i }: { k: string; v: string; i: number }) {
  const Icon = LIT_ICONS[i];
  return (
    <div className="relative h-full flex gap-3 rounded-xl bg-white border border-[#e3e9f2] shadow-[0_6px_18px_rgba(10,31,61,0.06)] ps-5 pe-3 py-3 overflow-hidden transition-transform duration-300 hover:-translate-y-0.5">
      <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-[6px]" style={{ background: 'linear-gradient(180deg,#0f4a9b,#0a1f3d)' }} />
      <span aria-hidden="true" className="absolute left-[1px] top-3 w-1 h-1 rounded-full bg-[#f0c96a]" />
      <span className="inline-flex w-9 h-9 shrink-0 rounded-lg items-center justify-center bg-[#eef4ff] border border-[#dbe6f7]"><Icon className="w-[18px] h-[18px] text-[#0f4a9b]" aria-hidden="true" /></span>
      <div className="min-w-0">
        <h4 className="text-[14.5px] font-bold text-[#0a1f3d] leading-snug" style={SERIF}>{k}</h4>
        <p className="text-[12.5px] text-[#4a5a72] leading-snug mt-0.5">{v.charAt(0).toUpperCase() + v.slice(1)}.</p>
      </div>
    </div>
  );
}

/* Literature: the same sentence before and after a lesson, to show what "analysis" means */
/** A paper page of the Macbeth booklet: spine shading on the left, a page number at the foot. */
function BookPage({ n, children }: { n: number; children: ReactNode }) {
  return (
    <div className="relative h-full rounded-e-lg bg-[#fffdf8] px-5 sm:px-6 pt-5 pb-8 overflow-hidden">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-6" style={{ background: 'linear-gradient(90deg, rgba(10,31,61,0.13), rgba(10,31,61,0))' }} />
      <div className="relative h-full flex flex-col">{children}</div>
      <span aria-hidden="true" className="absolute bottom-2.5 inset-x-0 text-center text-[11px] text-[#9aa8bd]" style={SERIF}>{n}</span>
    </div>
  );
}

const BOOK_LEAVES: ReactNode[] = [
  <div key="cover" className="relative h-full rounded-e-lg overflow-hidden p-3" style={{ background: 'linear-gradient(150deg,#0f2f63 0%,#0a1f3d 55%,#071629 100%)' }}>
    <span aria-hidden="true" className="absolute inset-y-0 left-0 w-4 bg-black/25" />
    <div className="relative h-full rounded-md border border-[#C7A24A]/70 p-1">
      <div className="h-full rounded-[4px] border border-[#C7A24A]/35 flex flex-col items-center justify-center text-center px-4">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#f0c96a]/80">GCSE English Literature</p>
        <Drama className="mt-5 w-10 h-10 text-[#f0c96a]" strokeWidth={1.3} aria-hidden="true" />
        <h3 className="mt-3 text-[40px] sm:text-[44px] leading-none text-[#f0c96a]" style={SERIF}>Macbeth</h3>
        <p className="mt-2 text-[12px] uppercase tracking-[0.3em] text-white/75">William Shakespeare</p>
        <span aria-hidden="true" className="my-4 w-16 h-px bg-[#C7A24A]/60" />
        <p className="text-[15px] italic text-white/90" style={SERIF}>The same point, before and after</p>
        <p className="mt-6 text-[11px] font-semibold text-[#f0c96a]/80">Tap or swipe to open</p>
      </div>
    </div>
  </div>,
  <BookPage key="p1" n={1}>
    <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#8a6a1f]">Act 1, Scene 3</p>
    <h4 className="mt-1 text-[19px] text-[#0a1f3d]" style={SERIF}>The moment</h4>
    <blockquote className="mt-3 border-s-2 border-[#C7A24A] ps-3 text-[14px] italic leading-relaxed text-[#0a1f3d]" style={SERIF}>
      If good, why do I yield to that suggestion<br />Whose horrid image doth unfix my hair<br />And make my seated heart knock at my ribs…
    </blockquote>
    <p className="mt-1.5 ps-3 text-[11.5px] text-[#56657a]">Macbeth, in an aside, after the witches’ prophecy</p>
    <p className="mt-auto text-[13px] leading-relaxed text-[#4a5a72]">Retelling the story is the most common Literature problem. Turn the page to see one point about this moment written two ways.</p>
  </BookPage>,
  <BookPage key="p2" n={2}>
    <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#b3473e]">Before · retelling the plot</p>
    <p className="mt-3 text-[15.5px] leading-relaxed text-[#4a5a72]" style={SERIF}>“In Act 1, Macbeth meets the witches and they tell him he will be king, so he starts thinking about killing Duncan.”</p>
    <p className="mt-auto rounded-lg bg-[#f6f9fe] border border-[#e3e9f2] px-3 py-2 text-[12.5px] text-[#4a5a72]"><span className="font-bold text-[#0a1f3d]">Tutor’s note: </span>Accurate, but it only says what happens.</p>
  </BookPage>,
  <BookPage key="p3" n={3}>
    <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#8a6a1f]">After · analysing the method</p>
    <p className="mt-3 text-[15.5px] leading-relaxed text-[#0a1f3d]" style={SERIF}>“Shakespeare shows ambition taking hold before Macbeth acts: the aside <mark className="bg-[#f0c96a]/45 text-[#0a1f3d] rounded px-0.5">‘why do I yield to that suggestion’</mark> presents murder as a temptation he is already obeying.”</p>
    <p className="mt-auto rounded-lg bg-[#f6f9fe] border border-[#e3e9f2] px-3 py-2 text-[12.5px] text-[#4a5a72]"><span className="font-bold text-[#0a1f3d]">Tutor’s note: </span>A short quotation, the method named, and a point that answers the question.</p>
  </BookPage>,
  <BookPage key="p4" n={4}>
    <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#8a6a1f]">What changed</p>
    <ul className="mt-3 space-y-2.5">
      {['It starts from Shakespeare’s choices, not the plot.', 'It quotes seven words instead of retelling the scene.', 'It names the method: the aside.', 'It ties the point to ambition, the theme being asked about.'].map((t) => (
        <li key={t} className="flex gap-2 text-[13.5px] leading-snug text-[#0a1f3d]"><CheckCircle2 className="w-4 h-4 mt-[1px] shrink-0 text-[#1f8a4c]" aria-hidden="true" />{t}</li>
      ))}
    </ul>
    <p className="mt-auto text-[13px] italic leading-relaxed text-[#4a5a72]" style={SERIF}>In lessons, students redraft their own paragraphs the same way, with the tutor’s notes on each draft.</p>
  </BookPage>,
];

/** The Before and After example as a Macbeth booklet. Tap, swipe or use the buttons to turn pages.
    Every page is in the server-rendered HTML; turned pages rotate away on their left edge. */
function ShakespeareBook() {
  const last = BOOK_LEAVES.length - 1;
  const [page, setPage] = useState(0);
  const [startX, setStartX] = useState<number | null>(null);
  const go = (n: number) => setPage(Math.max(0, Math.min(last, n)));
  const onDown = (e: PointerEvent<HTMLDivElement>) => setStartX(e.clientX);
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    setStartX(null);
    if (dx < -35) go(page + 1);
    else if (dx > 35) go(page - 1);
    else go(page === last ? 0 : page + 1);
  };
  const btn = 'min-h-[36px] px-3.5 rounded-full text-[12.5px] font-bold border transition disabled:opacity-35 disabled:cursor-default';
  return (
    <div className="flex flex-col items-center">
      <h3 className="sr-only">The same point, before and after</h3>
      <div className="relative w-full max-w-[340px] h-[365px] sm:h-[400px]">
        {/* page edges and shadow under the book */}
        <span aria-hidden="true" className="absolute inset-0 translate-x-[6px] translate-y-[6px] rounded-e-lg bg-[#e9e2d0] shadow-[0_18px_36px_rgba(10,31,61,0.22)]" />
        <span aria-hidden="true" className="absolute inset-0 translate-x-[3px] translate-y-[3px] rounded-e-lg bg-[#f4efe2] border border-[#e3dccb]" />
        <span aria-hidden="true" className="absolute -left-2.5 -top-1 -bottom-1 w-3.5 rounded-s-md z-20" style={{ background: 'linear-gradient(90deg,#071629,#0f2f63 60%,#0a1f3d)' }}>
          <span className="absolute inset-x-0 top-6 h-px bg-[#C7A24A]/60" /><span className="absolute inset-x-0 bottom-6 h-px bg-[#C7A24A]/60" />
        </span>
        <div role="group" aria-roledescription="booklet" aria-label={`Macbeth booklet, page ${page + 1} of ${last + 1}`}
          className="relative h-full cursor-pointer select-none" style={{ perspective: '1600px', touchAction: 'pan-y' }}
          onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => setStartX(null)}>
          {BOOK_LEAVES.map((leaf, i) => (
            <div key={i} className="ge-leaf absolute inset-0 rounded-e-lg shadow-[2px_0_10px_rgba(10,31,61,0.12)]"
              style={{ zIndex: BOOK_LEAVES.length - i, transform: i < page ? 'rotateY(-180deg)' : 'rotateY(0deg)' }}>
              {leaf}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2.5">
        <button type="button" className={`${btn} bg-white text-[#0a1f3d] border-[#d6dfec] hover:border-[#0f4a9b]`} disabled={page === 0} onClick={() => go(page - 1)}>Back</button>
        <span className="flex gap-1.5" aria-hidden="true">
          {BOOK_LEAVES.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === page ? 'w-5 bg-[#C7A24A]' : 'w-1.5 bg-[#cfd8e6]'}`} />)}
        </span>
        <button type="button" className={`${btn} text-white border-transparent bg-[#0a1f3d] hover:bg-[#0f4a9b]`} onClick={() => go(page === last ? 0 : page + 1)}>
          {page === 0 ? 'Open the book' : page === last ? 'Close the book' : 'Turn the page'}
        </button>
      </div>
    </div>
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
@keyframes ge-rec-blink { 0%,100% { opacity: 1; } 50% { opacity: 0.25; } }
.ge-rec { animation: ge-rec-blink 1.4s ease-in-out infinite; }
@keyframes ge-wave-bar { 0%,100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }
.ge-wave { transform-origin: bottom; animation: ge-wave-bar 0.9s ease-in-out infinite; }
@keyframes ge-hl-draw { 0% { transform: scaleX(0); } 30%,88% { transform: scaleX(1); } 100% { transform: scaleX(1); opacity: 0; } }
.ge-hl { transform-origin: left; animation: ge-hl-draw 5s ease-in-out infinite; }
@keyframes ge-tick-pop { 0%,35% { opacity: 0; transform: scale(0.4); } 45%,85% { opacity: 1; transform: scale(1); } 100% { opacity: 0; } }
.ge-tick { animation: ge-tick-pop 4s ease-in-out infinite; }
@keyframes ge-note-in { 0%,45% { opacity: 0; transform: translateY(4px); } 55%,85% { opacity: 1; transform: none; } 100% { opacity: 0; } }
.ge-note { animation: ge-note-in 5s ease-in-out infinite; }
@keyframes ge-speak-ring { 0%,100% { opacity: 0.25; } 50% { opacity: 1; } }
.ge-speak { animation: ge-speak-ring 1.6s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ge-rec, .ge-wave, .ge-hl, .ge-tick, .ge-note, .ge-speak { animation: none; } .ge-hl { width: auto; } }
.ge-leaf { transform-origin: left center; backface-visibility: hidden; -webkit-backface-visibility: hidden; transition: transform .9s cubic-bezier(0.645,0.045,0.355,1); }
@media (prefers-reduced-motion: reduce) { .ge-leaf { transition: none; } }
.ge-cv { content-visibility: auto; contain-intrinsic-size: auto 760px; }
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
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px]" style={{ background: here ? GOLD : NAVY }} />
                  <div className="p-3 sm:p-4 pt-3.5 sm:pt-5">
                    <h3 className={`text-[14.5px] sm:text-[15.5px] font-extrabold text-[#0a1f3d] leading-snug ${here ? 'pe-24' : ''}`}><span className="sr-only">If your child sits </span>{r.sits}</h3>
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
      <section className="ge-cv py-8 sm:py-12 bg-white">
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
      <section className="ge-cv relative overflow-hidden py-7 sm:py-8 bg-[#f4f7fc]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <span className="absolute left-[2%] top-[-3%] font-serif text-[110px] sm:text-[170px] leading-none text-[#0f4a9b]/[0.06] select-none">“</span>
          <BookOpen className="hidden sm:block absolute right-[3%] top-[6%] w-16 h-16 sm:w-24 sm:h-24 text-[#0f4a9b]/[0.06]" strokeWidth={1.2} />
          <Feather className="hidden sm:block absolute left-[4%] bottom-[6%] w-20 h-20 text-[#C7A24A]/[0.14]" strokeWidth={1.2} />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="English Literature"
            title={<>GCSE English Literature <span style={{ color: NAVY }}>tuition</span></>}
            intro="Literature exams are closed book on every board, so your child quotes from memory. Lessons cover their school’s set texts and the essay skills that earn the marks."
          />
          <div className="grid lg:grid-cols-12 gap-4 lg:gap-6 items-stretch">
            <div className="min-w-0 lg:col-span-7">
              <h3 className="sr-only">What Literature lessons cover</h3>
              <MobileSwipe grid="md:grid md:grid-cols-2" width="w-[80%]" gap={10}>
                {LITERATURE_ITEMS.map(([k, v], i) => <LitCard key={k} k={k} v={v} i={i} />)}
              </MobileSwipe>
            </div>
            <div className="min-w-0 lg:col-span-5">
              <ShakespeareBook />
            </div>
          </div>
        </div>
      </section>

      {/* ── 06 EXAM BOARDS ── */}
      <section className="ge-cv py-8 sm:py-12 bg-white">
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
      <section className="ge-cv relative overflow-hidden py-7 sm:py-8 bg-white">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C7A24A]/60 to-transparent" />
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 45% 55% at 12% 20%, rgba(15,74,155,0.06), transparent 70%), radial-gradient(ellipse 40% 50% at 90% 85%, rgba(199,162,74,0.09), transparent 70%)' }} />
        <PenTool aria-hidden="true" className="hidden sm:block absolute right-[4%] top-[8%] w-20 h-20 text-[#0f4a9b]/[0.06] pointer-events-none" strokeWidth={1.2} />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Our teaching approach" title={<>How our GCSE English <span style={{ color: NAVY }}>lessons work</span></>}
            intro="Six steps, from the first look at your child’s work to regular checks on how it is changing." />
          <PencilSteps />
          <p className="mt-4 sm:mt-5 text-center text-[12.5px] sm:text-[13.5px] text-[#4a5a72] max-w-2xl mx-auto">
            We do not promise a particular grade. We will show you what we are working on and how your child’s answers are changing.
          </p>
        </div>
      </section>

      {/* ── 08 WHO CAN BENEFIT ── */}
      <section className="ge-cv relative py-8 sm:py-10 bg-white">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C7A24A]/50 to-transparent" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Who it is for" title={<>Who GCSE English tutoring <span style={{ color: NAVY }}>is for</span></>} />
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 sm:gap-4">
            {AUDIENCE.slice(0, 2).map((a, i) => {
              const dark = i === 0;
              return (
                <article key={a.title} className={`relative overflow-hidden rounded-2xl p-4 sm:p-6 md:col-span-3 min-h-[150px] sm:min-h-[170px] flex flex-col justify-end ${dark ? 'text-white' : 'text-[#0a1f3d]'}`}
                  style={{ background: dark ? 'linear-gradient(150deg,#0a1f3d 0%,#0f4a9b 100%)' : 'linear-gradient(150deg,#fdf6e3 0%,#f3e2b3 100%)', boxShadow: dark ? '0 18px 36px rgba(10,31,61,0.22)' : '0 18px 36px rgba(199,162,74,0.22)' }}>
                  <span aria-hidden="true" className="absolute -right-1 -top-3 sm:-right-2 sm:-top-8 text-[80px] sm:text-[150px] font-bold leading-none select-none" style={{ ...SERIF, color: dark ? 'rgba(240,201,106,0.16)' : 'rgba(138,106,31,0.14)' }}>{i === 0 ? '10' : '11'}</span>
                  <GraduationCap aria-hidden="true" className={`relative w-6 h-6 mb-auto ${dark ? 'text-[#f0c96a]' : 'text-[#8a6a1f]'}`} />
                  <h3 className="relative mt-6 text-[16px] sm:text-[20px] font-extrabold leading-tight">{a.title}</h3>
                  <p className={`relative mt-1 text-[12.5px] sm:text-[14px] leading-relaxed ${dark ? 'text-blue-100/85' : 'text-[#5a4a1f]'}`}>{a.text}</p>
                </article>
              );
            })}
            {AUDIENCE.slice(2).map((a, i) => {
              const Icon = [LifeBuoy, Clock, Sparkles][i];
              return (
                <article key={a.title} className="col-span-2 md:col-span-2 flex md:flex-col gap-3 rounded-2xl bg-[#f6f9fe] border border-[#e3e9f2] p-4 transition-all duration-300 hover:bg-white hover:shadow-[0_12px_28px_rgba(15,74,155,0.10)]">
                  <span className="inline-flex w-10 h-10 shrink-0 rounded-xl items-center justify-center bg-white border border-[#e3e9f2] shadow-sm"><Icon className="w-5 h-5 text-[#0f4a9b]" aria-hidden="true" /></span>
                  <div>
                    <h3 className="text-[15px] font-extrabold text-[#0a1f3d] leading-snug">{a.title}</h3>
                    <p className="mt-0.5 text-[13px] text-[#4a5a72] leading-relaxed">{a.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 09 TUTOR ── */}
      <section className="ge-cv py-8 sm:py-11 bg-[#f4f7fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-4 lg:gap-12">
          <div className="lg:col-span-4 text-center lg:text-start lg:pt-2">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] mb-2 text-[#8a6a1f]">
              <span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />Your tutor
            </span>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold leading-tight text-[#0a1f3d]">Who teaches <span style={{ color: NAVY }}>your child</span></h2>
          </div>
          <ul className="lg:col-span-8 divide-y divide-[#dfe6f1]">
            {[
              { Icon: Users, lead: 'One specialist', t: <>Your child is matched with an English specialist whose experience fits their exam board and year group, and the same tutor teaches them each week.</> },
              { Icon: MessageCircle, lead: 'Ask first', t: <>At the free 15-minute orientation you can ask about the tutor’s background and teaching experience before you book anything.</> },
              { Icon: CheckCircle2, lead: 'How we check', t: <>See <a href="/tutors" className={linkCls}>how Ustaad checks and matches tutors</a> before the first lesson.</> },
            ].map(({ Icon, lead, t }) => (
              <li key={lead} className="flex gap-3.5 py-3 first:pt-0 last:pb-0 lg:first:pt-1">
                <span className="inline-flex w-8 h-8 shrink-0 rounded-lg items-center justify-center bg-white border border-[#dfe6f1]"><Icon className="w-4 h-4 text-[#0f4a9b]" aria-hidden="true" /></span>
                <p className="text-[13.5px] sm:text-[14px] text-[#4a5a72] leading-relaxed"><strong className="text-[#0a1f3d] font-extrabold">{lead}.</strong> {t}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 09b LOCATION AND DELIVERY ── */}
      <section className="ge-cv relative overflow-hidden py-8 sm:py-11 bg-white border-b border-[#e8eef7]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 45% 60% at 20% 50%, rgba(15,74,155,0.07), transparent 70%)' }} />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <LessonWindow />
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="text-center lg:text-start mb-4">
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] mb-2 text-[#8a6a1f]">
                <span className="w-5 h-[2px] rounded-full" style={{ background: GOLD }} />Location and delivery
              </span>
              <h2 className="text-[22px] sm:text-[26px] font-extrabold leading-tight text-[#0a1f3d]">Online GCSE English lessons <span style={{ color: NAVY }}>across Dubai</span></h2>
            </div>
            <ul className="divide-y divide-[#e8eef7]">
              {[
                { Icon: Laptop, lead: 'Online only', t: 'Ustaad has no tutoring centre in Dubai and does not offer home visits, so families anywhere in Dubai use the same service.' },
                { Icon: CalendarDays, lead: 'Scheduling', t: 'Lessons are booked at times that fit around school, on UAE time (GMT+4).' },
                { Icon: Video, lead: 'Recorded', t: 'Every lesson is recorded, and essays are shared and marked on screen.' },
              ].map(({ Icon, lead, t }) => (
                <li key={lead} className="flex gap-3.5 py-3 first:pt-0 last:pb-0">
                  <span className="inline-flex w-8 h-8 shrink-0 rounded-lg items-center justify-center bg-[#eef4ff]"><Icon className="w-4 h-4 text-[#0f4a9b]" aria-hidden="true" /></span>
                  <p className="text-[13.5px] sm:text-[14px] text-[#4a5a72] leading-relaxed"><strong className="text-[#0a1f3d] font-extrabold">{lead}.</strong> {t}</p>
                </li>
              ))}
            </ul>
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
                      className="w-full flex items-center gap-3 text-start px-3 py-2.5 sm:px-4 min-h-[48px]">
                      <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-extrabold" style={{ background: isOpen ? NAVY : 'rgba(15,74,155,0.08)', color: isOpen ? '#fff' : NAVY }}>{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="flex-1 font-semibold text-[#0a1f3d] text-[14px] leading-snug">{faq.q}</h3>
                      {isOpen ? <Minus className="w-4 h-4 text-[#0f4a9b]" aria-hidden="true" /> : <Plus className="w-4 h-4 text-[#0f4a9b]" aria-hidden="true" />}
                    </button>
                    <div id={`gcse-eng-faq-${i}`} hidden={!isOpen} className="px-4 pb-4 ps-14">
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
          <div className="lg:col-span-5 text-center lg:text-start text-white">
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
      <section className="ge-cv py-8 sm:py-10 bg-[#f4f7fc] border-t border-slate-200/80">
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
                <span className="block text-[12px] text-[#56657a] leading-tight mt-0.5">{l.note}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      </div>
    </Layout>
  );
}
