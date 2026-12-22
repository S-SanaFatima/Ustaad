import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  User,
  Clock,
  Brain,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Mail,
  Home,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { Layout } from './shared';
import SEOHead from './shared/SEOHead';
import { breadcrumbSchema, articleSchema } from './shared/schemas';

/*
 * Target keywords: how to study during Ramadan (primary), studying while fasting,
 * Ramadan study timetable, best time to study in Ramadan, revising for mocks in Ramadan,
 * Ramadan 2027 UAE schools.
 * Owner page for studying and revising during Ramadan. /blogs/sleep-and-memory-why-all-nighters-backfire
 * has a short Ramadan section about sleep only and links here; /blogs/winter-break-revision-plan-uae-students
 * covers December. Different intent from /blogs/exam-stamina-uae-students (sitting a full paper).
 */

const BOOKING_URL = '/contact#form';
const WA_URL =
  'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%20read%20your%20guide%20to%20studying%20during%20Ramadan%20and%20would%20like%20to%20ask%20about%20lessons%20after%20iftar.';

const THEME_GRADIENT = 'linear-gradient(90deg, #0f4a9b 0%, #1e5ba8 100%)';

const BLOG = {
  title: 'How to Study During Ramadan: UAE Revision Guide | Ustaad',
  h1: 'How to Study During Ramadan: A Revision Routine That Works With Fasting, for UAE Students',
  titleLine1: 'How to Study During Ramadan:',
  titleLine2: 'A Revision Routine That Works With Fasting, for UAE Students',
  categoryBadge: 'USTAAD UAE | PSYCHOLOGY OF LEARNING',
  slug: 'how-to-study-during-ramadan-uae',
  description:
    'How to study during Ramadan in the UAE: when focus peaks while fasting, a revision timetable built around suhoor and iftar, and how to plan 2027 mocks.',
  subtitle:
    'Ramadan 2027 is expected to begin around 8 February, right in the middle of mocks, coursework deadlines and spring-term revision. Fasting changes when a student can concentrate, not whether they can. Here is how to match the right kind of study to each part of the day.',
  heroImage: '/images/blogs/how-to-study-during-ramadan-uae-hero.webp',
  heroAlt:
    'Teenage student revising a maths past paper at a desk in a Dubai apartment after iftar, with water, dates and a timer on the desk and a Ramadan lantern behind',
  heroCaption: 'After iftar, with water on the desk and a timer set: for many students this is the strongest study window of the day.',
  datePublished: '2026-12-04',
  dateModified: '2026-12-04',
  publishedText: '4 December 2026',
  author: 'Nimra Shahzada',
  authorRole: 'Writer on learning and the psychology of studying',
  authorUrl: '/authors/nimra-shahzada',
  reviewer: 'Ustaad Editorial Team',
  reviewerRole: 'Every guide is checked for accuracy and parent clarity',
  reviewerUrl: '/editorial',
  readTime: '8 min read',
  tags: [
    'Ramadan',
    'Studying While Fasting',
    'Revision Timetable',
    'Mock Exams',
    'Attention',
    'UAE Schools',
    'Parent Guidance',
  ],
};

const FAQS = [
  {
    q: 'What is the best time to study during Ramadan?',
    a: 'For most students, the strongest window is about an hour after iftar, once they have eaten, rehydrated and rested briefly. Use it for the hardest work, such as new topics or timed past-paper questions. Late afternoon, just before iftar, is usually the weakest time and suits light tasks like organising notes.',
  },
  {
    q: 'Is it better to study through the night and sleep after suhoor?',
    a: 'It works for some students at weekends, but on school days it often leaves them short of sleep and less alert in lessons. Sleep is when the day’s learning is consolidated, so protect one consistent core block of sleep and avoid late-night marathons before school.',
  },
  {
    q: 'How many hours should a student study each day in Ramadan?',
    a: 'There is no fixed number. Shorter, focused blocks work better than long sessions while fasting: two blocks of 30 to 45 minutes after iftar on a school day is realistic for most secondary students, with longer sessions at the weekend. The quality of the work matters more than the hours logged.',
  },
  {
    q: 'When does Ramadan 2027 start in the UAE?',
    a: 'Ramadan 2027 is expected to begin around 8 February 2027 and to last 29 or 30 days, so it should end in early March. The exact dates depend on the moon sighting and are confirmed by the UAE authorities shortly before.',
  },
  {
    q: 'Do UAE schools change their timings during Ramadan?',
    a: 'Yes. In Dubai and Abu Dhabi the Ramadan school day has been capped at five hours in recent years, and Dubai private schools also finish early on Fridays for prayers. Each school sets its own start and finish times, so use the timetable your school sends home.',
  },
  {
    q: 'Should my child pause tutoring during Ramadan?',
    a: 'Most students are better off keeping it going, because the month overlaps mocks and coursework deadlines. What changes is the timing. An online lesson can sit in the strong window after iftar, so it uses the hours when your child can concentrate rather than the tired afternoon.',
  },
];

const FAQ_SCHEMA_DATA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const TOC_ITEMS = [
  { label: 'Why Ramadan 2027 matters for UAE students', id: 'ramadan-2027-school-year' },
  { label: 'What fasting changes about focus and memory', id: 'fasting-focus-memory' },
  { label: 'Match the task to the time of day', id: 'match-task-to-time' },
  { label: 'A sample Ramadan revision timetable', id: 'ramadan-revision-timetable' },
  { label: 'Mocks, coursework and the IA in Ramadan', id: 'mocks-coursework-ramadan' },
  { label: 'For parents: what helps at home', id: 'for-parents' },
  { label: 'Frequently asked questions', id: 'faqs' },
  { label: 'Sources and further reading', id: 'sources' },
];

const RELATED_GUIDES = [
  {
    slug: 'sleep-and-memory-why-all-nighters-backfire',
    title: 'Sleep and Memory: Why All-Nighters Backfire for UAE Students',
  },
  {
    slug: 'illusion-of-competence-revision-false-confidence',
    title: 'The Illusion of Competence: Why Re-Reading Notes Gives UAE Students False Confidence',
  },
  {
    slug: 'phone-distraction-while-studying-uae',
    title: 'Phone Distraction While Studying: Why Teenagers Lose Focus, and What Actually Works',
  },
];

const linkCls = 'text-[#0f4a9b] font-semibold underline hover:text-[#0a3a79]';
const proseCls = 'space-y-3.5 text-sm lg:text-[15px] text-gray-700 leading-[1.8] text-justify';

function SectionHeading({ num, id, children }: { num: string; id: string; children: React.ReactNode }) {
  return (
    <div id={id} className="mt-10 mb-4 scroll-mt-24">
      <span className="block text-[11px] font-extrabold text-[#0f4a9b]/50 tracking-wider mb-1">{num}</span>
      <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a1f3d] leading-snug tracking-tight">{children}</h2>
    </div>
  );
}

function NarrativeBox({ label = 'PARENT TAKEAWAY', children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-2xl border border-[#0f4a9b]/15 bg-gradient-to-br from-white to-[#f8fafd] p-5 sm:p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="h-4 w-4 text-[#C7A24A]" />
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#0a1f3d]">{label}</span>
      </div>
      <div className="text-sm text-gray-700 leading-relaxed italic">{children}</div>
    </div>
  );
}

function CheckList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2.5 my-3 ps-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <CheckCircle2 className="h-4 w-4 text-[#0f4a9b] shrink-0 mt-1" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SocialShare({ url, title }: { url: string; title: string }) {
  const enc = encodeURIComponent(url);
  const encT = encodeURIComponent(title);
  return (
    <div className="flex items-center gap-1.5 ms-auto">
      <a href={`https://twitter.com/intent/tweet?url=${enc}&text=${encT}`} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 transition text-gray-500 hover:text-[#0f4a9b]" aria-label="Share on X">
        <span className="text-xs font-bold">X</span>
      </a>
      <a href={`https://wa.me/?text=${encT}%20${enc}`} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#25D366]/10 hover:bg-[#25D366]/20 transition text-[#25D366]" aria-label="Share on WhatsApp">
        <MessageCircle className="h-3.5 w-3.5" />
      </a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${enc}`} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#1877f2]/10 hover:bg-[#1877f2]/20 transition text-[#1877f2] font-bold text-xs" aria-label="Share on Facebook">f</a>
      <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${enc}&title=${encT}`} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#0a66c2]/10 hover:bg-[#0a66c2]/20 transition text-[#0a66c2] font-bold text-xs" aria-label="Share on LinkedIn">in</a>
      <a href={`mailto:?subject=${encT}&body=${enc}`}
        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 transition text-gray-500" aria-label="Share via Email">
        <Mail className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

function TOC({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  return (
    <div className="my-6 rounded-2xl border border-[#0f4a9b]/10 bg-[#f8fafd] overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-3.5 text-start">
        <div className="flex items-center gap-2">
          <BookOpen className="h-3.5 w-3.5 text-[#0f4a9b] shrink-0" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0f4a9b]">In This Guide</span>
        </div>
        <span className="lg:hidden text-[#0f4a9b]">
          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </span>
      </button>
      <div className={`lg:block ${open ? 'block' : 'hidden'}`}>
        <div className="px-5 pb-3.5 space-y-0.5">
          {TOC_ITEMS.map((item, i) => (
            <a key={i} href={`#${item.id}`}
              onClick={(e) => { e.preventDefault(); document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
              className="flex items-center gap-2.5 group py-0.5">
              <span className="shrink-0 text-[10px] font-extrabold text-[#0f4a9b]/35 w-4">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-[13px] text-gray-500 group-hover:text-[#0f4a9b] transition-colors leading-snug">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Stacked-on-mobile table, matching the other guides */
function ResponsiveTable({ headers, rows, widths }: { headers: string[]; rows: React.ReactNode[][]; widths: string[] }) {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full text-start text-xs sm:text-[13px] border-collapse">
        <thead className="hidden sm:table-header-group bg-[#0a1f3d] text-white">
          <tr>
            {headers.map((h, i) => (
              <th key={h} className={`px-3.5 py-3 font-bold align-top ${widths[i]}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {rows.map((row, ri) => (
            <tr key={ri} className="block sm:table-row even:bg-slate-50/60">
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  data-label={headers[ci]}
                  className={
                    ci === 0
                      ? 'block sm:table-cell px-3.5 py-2.5 sm:align-top font-bold text-white bg-[#0f4a9b] sm:bg-transparent sm:text-[#0a1f3d]'
                      : "block sm:table-cell px-3.5 py-2 sm:py-2.5 sm:align-top text-gray-700 before:content-[attr(data-label)] before:block before:text-[10px] before:font-extrabold before:uppercase before:tracking-wider before:text-[#0f4a9b]/70 before:mb-0.5 sm:before:hidden"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* In-article photo: lazy-loaded, fixed dimensions to avoid layout shift */
function BlogFigure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="my-7">
      <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-[16/9] bg-slate-100">
        <img src={src} alt={alt} width={1344} height={752} loading="lazy" decoding="async" className="w-full h-full object-cover block" />
      </div>
      <figcaption className="mt-2 text-center text-xs text-gray-400 italic">{caption}</figcaption>
    </figure>
  );
}

/* Coded graphic: a typical fasting school day, and the kind of study that suits each part */
function FastingDayStrip() {
  const segs = [
    { label: 'Suhoor & Fajr', h: 1.5, level: 2, task: 'Sleep or 15 min of flashcards' },
    { label: 'School', h: 5, level: 3, task: 'Lessons: take notes, ask questions' },
    { label: 'Afternoon', h: 3, level: 1, task: 'Rest, then light tasks only' },
    { label: 'Before iftar', h: 1.5, level: 0, task: 'Organise notes, plan the evening' },
    { label: 'Iftar & rest', h: 1.5, level: 1, task: 'Eat, drink water, no study' },
    { label: 'After iftar', h: 2.5, level: 4, task: 'Hardest work: new topics, past papers' },
    { label: 'Before bed', h: 0.75, level: 2, task: '10 min recall, no new content' },
  ];
  const total = segs.reduce((t, s) => t + s.h, 0);
  const shade = ['#e2e8f0', '#bfd0ea', '#7fa1d4', '#3f73bd', '#0f4a9b'];
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-white p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">A fasting school day, and what to study when</span>
      <p className="text-[12px] text-gray-500 mb-4">Illustration only. Darker blue means more mental energy for demanding work; every student&apos;s pattern is a little different.</p>
      <div className="hidden sm:flex h-8 rounded-lg overflow-hidden" aria-hidden="true">
        {segs.map((s) => (
          <div key={s.label} style={{ width: `${(s.h / total) * 100}%`, background: shade[s.level] }} />
        ))}
      </div>
      <ol className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-[12.5px] text-gray-700">
        {segs.map((s) => (
          <li key={s.label} className="flex items-start gap-2.5">
            <span className="mt-1 w-3 h-3 rounded-sm shrink-0" style={{ background: shade[s.level] }} />
            <span><strong className="text-[#0a1f3d]">{s.label}:</strong> {s.task}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export default function HowToStudyDuringRamadanBlog() {
  const canonical = `/blogs/${BLOG.slug}`;
  const [tocOpen, setTocOpen] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const shareUrl = typeof window !== 'undefined' ? window.location.href : `https://ustaad.ae${canonical}`;

  return (
    <Layout>
      <SEOHead
        title={BLOG.title}
        description={BLOG.description}
        canonical={canonical}
        ogImage={BLOG.heroImage}
        author={BLOG.author}
        placename="Dubai, UAE"
        ogType="article"
        preloadHeroImage={BLOG.heroImage}
        schema={[
          {
            ...articleSchema({
              title: BLOG.h1,
              description: BLOG.description,
              url: canonical,
              datePublished: BLOG.datePublished,
              dateModified: BLOG.dateModified,
              author: { name: BLOG.author, url: BLOG.authorUrl, jobTitle: BLOG.authorRole },
              reviewer: { type: 'Organization', name: BLOG.reviewer, url: BLOG.reviewerUrl },
              image: BLOG.heroImage,
              timeRequired: 'PT8M',
            }),
            articleSection: 'Psychology of Learning',
            keywords: 'how to study during Ramadan, studying while fasting, Ramadan study timetable, best time to study in Ramadan, Ramadan 2027 UAE schools, revising for mocks in Ramadan',
          },
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blogs' },
            { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' },
            { name: 'How to Study During Ramadan', url: canonical },
          ]),
          FAQ_SCHEMA_DATA,
        ]}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-[#f8fafd] border-b border-slate-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-1.5 text-xs text-gray-400">
          <a href="/" className="hover:text-[#0f4a9b] transition flex items-center gap-1"><Home className="h-3 w-3" /> Home</a>
          <span>/</span>
          <a href="/blogs" className="hover:text-[#0f4a9b] transition">Blog</a>
          <span>/</span>
          <a href="/blogs/psychology-of-learning" className="hover:text-[#0f4a9b] transition truncate max-w-[150px]">Psychology of Learning</a>
          <span>/</span>
          <span className="text-[#0f4a9b] font-semibold truncate max-w-[180px]">Studying During Ramadan</span>
        </div>
      </div>

      <article className="pt-7 pb-16 bg-white antialiased">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0f4a9b]/6 rounded-full mb-3 border border-[#0f4a9b]/10">
              <Brain className="h-3.5 w-3.5 text-[#0f4a9b]" />
              <span className="text-[11px] font-extrabold text-[#0f4a9b] tracking-wide">{BLOG.categoryBadge}</span>
            </div>

            <h1 className="text-2xl lg:text-[2rem] font-extrabold text-[#0a1f3d] tracking-tight leading-[1.2] mb-3">
              {BLOG.titleLine1}{' '}
              <span className="italic" style={{ background: THEME_GRADIENT, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {BLOG.titleLine2}
              </span>
            </h1>

            <p className="text-gray-500 text-sm lg:text-[15px] leading-relaxed mb-3 text-justify">{BLOG.subtitle}</p>

            <div className="mb-4 mt-2 space-y-2">
              <div className="flex items-start gap-2 text-xs text-gray-500">
                <User className="h-3.5 w-3.5 text-[#C7A24A] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <span className="font-medium">Written by:</span>{' '}
                  <a href={BLOG.authorUrl} className="text-[#0f4a9b] font-semibold underline hover:text-[#0a3a79]">{BLOG.author}</a>
                  <span className="block sm:inline">{' '}<a href={BLOG.authorUrl} className="text-gray-500 hover:text-[#0f4a9b]">| {BLOG.authorRole}</a></span>
                </span>
              </div>
              <div className="flex items-start gap-2 text-xs text-gray-500">
                <User className="h-3.5 w-3.5 text-[#C7A24A] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <span className="font-medium">Reviewed by:</span>{' '}
                  <a href={BLOG.reviewerUrl} className="text-[#0f4a9b] font-semibold underline hover:text-[#0a3a79]">{BLOG.reviewer}</a>
                  <span className="block sm:inline">{' '}<span className="text-gray-500">| {BLOG.reviewerRole}</span></span>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-400 pt-1">
                <time dateTime={BLOG.datePublished} className="flex items-center gap-1.5 min-w-0">
                  <Calendar className="h-3.5 w-3.5 text-[#C7A24A] shrink-0" />
                  <span className="leading-snug">Published {BLOG.publishedText}</span>
                </time>
                <span className="text-gray-300" aria-hidden="true">|</span>
                <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-[#C7A24A] shrink-0" /><span>{BLOG.readTime}</span></span>
                <SocialShare url={shareUrl} title={BLOG.title} />
              </div>
            </div>
          </motion.div>

          <figure className="my-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-[16/9] bg-slate-100">
              <img src={BLOG.heroImage} alt={BLOG.heroAlt} width={1344} height={752} className="w-full h-full object-cover block" loading="eager" fetchPriority="high" />
            </div>
            <figcaption className="mt-2 text-center text-xs text-gray-400 italic">{BLOG.heroCaption}</figcaption>
          </figure>

          <TOC open={tocOpen} setOpen={setTocOpen} />

          {/* Opening */}
          <div className={proseCls}>
            <p>
              A Year 11 student in Sharjah gets home from a shortened school day at 1:30 pm, sits down to revise physics, and an hour later has read the same page three times. By 5 pm, with iftar close, even that feels impossible. The student decides to &ldquo;make it up&rdquo; by staying awake until suhoor, and goes into school the next morning more tired than the day before.
            </p>
            <p>
              That is how many students approach studying during Ramadan: the usual timetable, with the same hours, simply squeezed into a harder day. It rarely works. Fasting does not stop a student learning, but it changes <em>when</em> they can concentrate. A good Ramadan routine moves the demanding work to the hours when the brain is ready for it, and gives the low-energy hours lighter jobs.
            </p>
          </div>

          {/* Quick answer */}
          <div className="my-6 p-4 sm:p-5 rounded-2xl text-white shadow-md" style={{ background: THEME_GRADIENT }}>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-[#F5D77F] font-extrabold mb-1.5">Quick answer</span>
            <p className="text-[13.5px] leading-relaxed text-white/95">
              To study well during Ramadan, do your hardest work about an hour after iftar, when energy returns. Keep the afternoon for rest and light tasks, work in short blocks of 30 to 45 minutes, test yourself instead of rereading, drink water between iftar and suhoor, and protect one steady block of sleep. Plan mocks and coursework before Ramadan starts, not during it.
            </p>
          </div>

          {/* 01 */}
          <SectionHeading num="01" id="ramadan-2027-school-year">Why Ramadan 2027 matters for UAE students</SectionHeading>
          <div className={proseCls}>
            <p>
              Because the Islamic calendar is lunar, the month arrives about 11 days earlier every year. In 2027 that places it from around the second week of February into early March, with the exact start depending on the moon sighting. For students in British, IB and American schools in Dubai, Abu Dhabi, Sharjah and Al Ain, that is one of the busiest stretches of the year:
            </p>
            <CheckList
              items={[
                'Year 11 and Year 13 mocks, or the results of January mocks and the revision that follows them.',
                'Coursework and non-exam assessment deadlines, which many schools set for late winter.',
                <>IB Internal Assessment and Extended Essay drafts, which usually need to be finished well before the May exams. Our <a href="/ib-curriculum" className={linkCls}>IB support</a> covers both.</>,
                'Spring-term content that still has to be learned before final exams in May and June.',
              ]}
            />
            <p>
              Schools also shorten the day. In recent years, the regulators in Dubai and Abu Dhabi have limited the Ramadan school day to about five hours, and each school publishes its own times. A shorter day sounds like more time to revise, but the extra hours fall in the afternoon, which for a fasting student is usually the weakest part of the day.
            </p>
          </div>

          {/* 02 */}
          <SectionHeading num="02" id="fasting-focus-memory">What fasting changes about focus and memory</SectionHeading>
          <div className={proseCls}>
            <p>
              Concentration depends on energy, hydration and sleep. Ramadan changes all three at once, and it changes them in a pattern that repeats every day.
            </p>
            <h3 className="mt-5 mb-1 text-base sm:text-lg font-extrabold text-[#0a1f3d]">Energy and attention through the day</h3>
            <p>
              Most students feel reasonably alert in the morning after suhoor. Energy tends to fall through the afternoon, reaching its lowest point in the last hour or two before iftar, when hunger and thirst make it hard to hold attention on anything demanding. After iftar and a short rest, energy returns, often strongly. Tasks that need sustained attention, such as a long maths problem or a structured essay, suffer most in the low window.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/ramadan-afternoon-light-study-task.webp"
            alt="Teenage student sitting on a sofa in a Dubai apartment in late afternoon light, sorting revision flashcards into piles beside a closed laptop and a stack of notes"
            caption="The low-energy afternoon suits light jobs such as sorting flashcards, not new learning."
          />
          <div className={proseCls}>
            <h3 className="mt-5 mb-1 text-base sm:text-lg font-extrabold text-[#0a1f3d]">Hydration</h3>
            <p>
              Even mild dehydration has been linked to poorer concentration, more fatigue and headaches. Students cannot drink during the fast, so the hours between iftar and suhoor matter. Spreading water across the evening works better than a large amount at once.
            </p>
            <h3 className="mt-5 mb-1 text-base sm:text-lg font-extrabold text-[#0a1f3d]">Sleep</h3>
            <p>
              Late nights, Taraweeh and an early suhoor often cut sleep short or break it into pieces. That matters for learning, because sleep is when the brain consolidates what was studied during the day. Our guide to <a href="/blogs/sleep-and-memory-why-all-nighters-backfire" className={linkCls}>sleep and memory</a> explains why one steady core block of sleep, plus a short afternoon rest, protects memory better than staying up until suhoor.
            </p>
          </div>
          <FastingDayStrip />

          {/* 03 */}
          <SectionHeading num="03" id="match-task-to-time">Match the task to the time of day</SectionHeading>
          <div className={proseCls}>
            <p>
              The most useful idea from the psychology of learning here is <strong>cognitive load</strong>: some tasks demand far more working memory than others. Learning a new topic or solving an unfamiliar exam question is high load. Reviewing flashcards, organising notes or watching a lesson recording again is much lower. During Ramadan, the trick is to stop treating every study hour as equal.
            </p>
          </div>
          <ResponsiveTable
            headers={['Time of day', 'Energy', 'Best study tasks']}
            widths={['w-[24%]', 'w-[18%]', 'w-[58%]']}
            rows={[
              ['After suhoor', 'Moderate', 'Sleep comes first on school days. If awake anyway, 10 to 15 minutes of flashcards or formula recall.'],
              ['After school', 'Falling', 'Rest or nap for 20 to 30 minutes, then light tasks: sorting notes, checking homework instructions, rewatching part of a lesson.'],
              ['Before iftar', 'Lowest', 'Plan the evening: choose the past-paper questions or topic for after iftar. No new learning.'],
              ['After iftar', 'Highest', 'The main study block: new topics, timed past-paper questions, essay planning, anything your child finds hard.'],
              ['Before bed', 'Moderate', 'Ten minutes of recall on what was studied tonight. Writing it from memory helps it stick overnight.'],
            ]}
          />
          <div className={proseCls}>
            <p>
              Short blocks work better than long ones while fasting. Thirty to 45 minutes of focused work, followed by a short break, is easier to sustain than a two-hour session. Within each block, testing beats rereading: answering questions from memory shows what your child really knows, which is the point of our guide to <a href="/blogs/illusion-of-competence-revision-false-confidence" className={linkCls}>the illusion of competence</a>. Keeping the phone in another room during the evening block protects the best hours of the day, as our guide to <a href="/blogs/phone-distraction-while-studying-uae" className={linkCls}>phone distraction while studying</a> explains.
            </p>
          </div>

          {/* 04 */}
          <SectionHeading num="04" id="ramadan-revision-timetable">A sample Ramadan revision timetable</SectionHeading>
          <div className={proseCls}>
            <p>
              Here is a realistic school-day plan for a Year 11 or Year 13 student, assuming iftar around 6:20 pm, which is roughly when sunset falls in the UAE in February. Adjust the times to your family&apos;s routine and to Taraweeh if your child attends.
            </p>
          </div>
          <ResponsiveTable
            headers={['Time', 'What happens', 'Notes']}
            widths={['w-[22%]', 'w-[42%]', 'w-[36%]']}
            rows={[
              ['2:00 pm', 'Home from school, rest or nap', 'Keep a nap to about 30 minutes so night sleep is not affected.'],
              ['4:00 pm', 'Light task, 30 minutes', 'Sort notes and pick the questions for tonight.'],
              ['6:20 pm', 'Iftar, prayer, rest', 'Water and a balanced meal. A very heavy meal makes the next hour sleepy.'],
              ['7:30 pm', 'Study block 1, 40 minutes', 'The hardest subject: a new topic or timed questions.'],
              ['8:15 pm', 'Break, 10 to 15 minutes', 'Water, a short walk around the house, no phone scrolling.'],
              ['8:30 pm', 'Study block 2, 40 minutes', 'Mark the questions against the mark scheme and fix the errors.'],
              ['Before bed', 'Recall, 10 minutes', 'Write three things learned tonight from memory.'],
            ]}
          />
          <BlogFigure
            src="/images/blogs/ramadan-revision-timetable-planner.webp"
            alt="Weekly Ramadan revision planner on a desk in a UAE home, with study blocks shaded for the evening, a glass of water and dates beside it and a phone face down at the edge"
            caption="Planning the week before Ramadan starts: the evening blocks carry the hardest work."
          />
          <div className={proseCls}>
            <p>
              Weekends give more room. Many students do well with one block late in the morning, when they are still fresh from suhoor and sleep, and two blocks after iftar. That is enough to move through a full past paper over the weekend, in sections, without trying to sit it in one go while fasting. If timed practice under exam conditions matters, as it does before mocks, schedule it after iftar.
            </p>
          </div>

          {/* 05 */}
          <SectionHeading num="05" id="mocks-coursework-ramadan">Mocks, coursework and the IA in Ramadan</SectionHeading>
          <div className={proseCls}>
            <p>
              The single most effective Ramadan strategy happens before Ramadan. The weeks of January are the time to finish coursework drafts, get through the topics that need heavy memorisation, and complete an IA draft, so that February and March are about practising and polishing rather than learning from scratch.
            </p>
            <CheckList
              items={[
                <>Ask the school early how mocks and assessment deadlines will fall around Ramadan. Some schools move internal exams so that they finish before the month begins.</>,
                <>Use the winter break to build the base. Our <a href="/blogs/winter-break-revision-plan-uae-students" className={linkCls}>winter break revision plan</a> shows how to use December without burning out.</>,
                'Move memorisation-heavy topics, such as definitions, quotations and formulas, into January where possible.',
                <>Expect careless errors when tired. If marks are being lost to slips rather than gaps, our guide to <a href="/blogs/silly-mistakes-maths-exams" className={linkCls}>silly mistakes in maths exams</a> has a checking routine that helps.</>,
              ]}
            />
          </div>
          <BlogFigure
            src="/images/blogs/ramadan-timed-past-paper-after-iftar.webp"
            alt="Teenage student in a hijab working through a timed past paper at a desk in the evening, with a desk timer, a glass of water and a highlighted mark scheme beside her"
            caption="Timed past-paper practice before mocks works best in the evening block after iftar."
          />
          <NarrativeBox label="STUDENT TAKEAWAY">
            Do not try to keep your normal timetable and add fasting on top. Keep the same total goal for the week, and move the hard work to the evening.
          </NarrativeBox>

          {/* 06 */}
          <SectionHeading num="06" id="for-parents">For parents: what helps at home</SectionHeading>
          <div className={proseCls}>
            <p>
              Ramadan evenings are busy, with family iftars, guests and prayers. A few small changes make the study window easier to protect:
            </p>
            <CheckList
              items={[
                'Agree the evening study blocks with your child before Ramadan, so they are part of the family routine rather than a nightly negotiation.',
                'Keep one quiet room or corner free after iftar, even when guests are visiting.',
                'Keep water within reach on the desk through the evening.',
                'Praise steady effort rather than long hours. Two good blocks matter more than a late night.',
              ]}
            />
          </div>
          <BlogFigure
            src="/images/blogs/ramadan-parent-teen-study-plan-after-iftar.webp"
            alt="Father and teenage son at a cleared dining table after iftar, agreeing evening study times on a paper weekly planner, with dates, water and a Ramadan lantern nearby"
            caption="A shared plan on the table: each evening block has a subject and a time."
          />
          <div className={proseCls}>
            <p>
              Watch for signs that the routine is not working: brain fog, trouble concentrating in lessons, more careless mistakes than usual, or irritability that lasts. These usually mean too little sleep or too much study in the wrong window, and the fix is to adjust the timetable rather than add more hours.
            </p>
            <p className="text-xs text-slate-500 italic">
              Families with a child who has a medical condition, or who is unsure about fasting during exams, should follow their doctor&apos;s advice. This guide is educational and does not replace medical or religious guidance.
            </p>
          </div>

          {/* FAQs */}
          <SectionHeading num="07" id="faqs">Frequently asked questions</SectionHeading>
          <div className="space-y-3 my-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="border border-slate-200 rounded-2xl overflow-hidden transition-all bg-white">
                  <h3 className="m-0">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full text-start p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-[#0a1f3d] text-sm sm:text-base hover:bg-slate-50 transition cursor-pointer"
                      aria-expanded={isOpen}
                      aria-controls={`rm-faq-${index}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[#0f4a9b] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  {/* Always in the HTML (indexable); shown when open */}
                  <div id={`rm-faq-${index}`} hidden={!isOpen} className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sources */}
          <SectionHeading num="08" id="sources">Sources and further reading</SectionHeading>
          <div className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed my-4 bg-[#f8fafd] p-5 rounded-2xl border border-slate-200">
            <p>
              <strong>Khaleej Times:</strong>{' '}
              <a href="https://www.khaleejtimes.com/uae/education/uae-schools-adjust-exam-schedules-ahead-of-ramadan-to-reduce-student-stress" target="_blank" rel="noopener noreferrer" className={linkCls}>UAE schools adjust exam schedules ahead of Ramadan to reduce student stress</a>.
            </p>
            <p>
              <strong>Khaleej Times:</strong>{' '}
              <a href="https://www.khaleejtimes.com/uae/education/ramadan-2026-schools-timings-fasting-students" target="_blank" rel="noopener noreferrer" className={linkCls}>How UAE schools adjust timetables to support fasting students</a>.
            </p>
            <p>
              <strong>Gulf News:</strong>{' '}
              <a href="https://gulfnews.com/uae/ramadan/cbse-exams-in-ramadan-how-fasting-students-in-uae-can-stay-sharp-avoid-brain-fog-1.500451458" target="_blank" rel="noopener noreferrer" className={linkCls}>How fasting students in the UAE can stay sharp and avoid brain fog</a>.
            </p>
            <p>
              <strong>The National:</strong>{' '}
              <a href="https://www.thenationalnews.com/uae/2024/03/15/uae-pupils-fasting-during-ramadan-say-rest-and-nutrition-key-to-exam-success" target="_blank" rel="noopener noreferrer" className={linkCls}>UAE pupils fasting during Ramadan say rest and nutrition are key to exam success</a>.
            </p>
            <p>Ramadan dates are expected dates and depend on the moon sighting. Check your school&apos;s published Ramadan timings for the times that apply to your child.</p>
          </div>

          {/* CTA */}
          <div className="my-10 rounded-2xl p-6 sm:p-8 border border-white/10 text-white text-center relative overflow-hidden shadow-xl"
            style={{ background: 'linear-gradient(135deg, #0a1f3d 0%, #0f3a7a 60%, #1e5ba8 100%)' }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C7A24A]/20 border border-[#C7A24A]/30 text-[#f0c96a] rounded-full mb-3 text-[10px] font-extrabold tracking-wider uppercase">
              LESSONS AFTER IFTAR
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white mb-2 leading-snug max-w-xl mx-auto">
              Mocks in Ramadan? Use the best hours of the evening.
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 max-w-lg mx-auto">
              Ustaad lessons are online and 1-to-1, so they can move to the late evening after iftar (9 pm to 11 pm is the usual slot) or to before suhoor if that suits your family better. Your child keeps the same subject specialist, and every first 1-hour lesson includes a free 15-minute orientation.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
              <a href={BOOKING_URL}
                className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[210px] h-11 px-6 rounded-full font-bold text-white hover:brightness-110 transition text-sm shadow-md whitespace-nowrap"
                style={{ background: 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)' }}>
                Book First Session
              </a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Ustaad about lessons during Ramadan"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[210px] h-11 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-bold text-sm transition shadow-md whitespace-nowrap">
                <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp Us
              </a>
            </div>
            <p className="mt-4 text-[11px] text-white/70">
              Support by curriculum: <a href="/igcse" className="underline hover:text-white">IGCSE tutoring</a> · <a href="/gcse" className="underline hover:text-white">GCSE tutoring</a> · <a href="/a-level" className="underline hover:text-white">A-Level tutoring</a> · <a href="/ib-curriculum" className="underline hover:text-white">IB tutoring</a> · <a href="/how-it-works" className="underline hover:text-white">How Ustaad works</a>
            </p>
          </div>

          {/* Author & Reviewer */}
          <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-[#f8fafd]">
              <div className="flex items-center gap-1.5 mb-2">
                <User className="h-3.5 w-3.5 text-[#0f4a9b]" />
                <span className="text-[11px] font-bold text-[#0f4a9b] uppercase tracking-wider">About the Author</span>
              </div>
              <a href={BLOG.authorUrl} className="font-bold text-xs text-[#0a1f3d] hover:text-[#0f4a9b] block mb-1">{BLOG.author}</a>
              <p className="text-xs text-gray-500 leading-relaxed">
                Nimra writes Ustaad&apos;s guides on how students learn, remember and revise, turning research on memory and attention into practical steps for UAE families.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 bg-[#f8fafd]">
              <div className="flex items-center gap-1.5 mb-2">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0f4a9b]" />
                <span className="text-[11px] font-bold text-[#0f4a9b] uppercase tracking-wider">Reviewed By</span>
              </div>
              <a href={BLOG.reviewerUrl} className="font-bold text-xs text-[#0a1f3d] hover:text-[#0f4a9b] block mb-1">{BLOG.reviewer}</a>
              <p className="text-xs text-gray-500 leading-relaxed">Ustaad Editorial Team. Every guide is checked for accuracy and parent clarity before it is published.</p>
            </div>
          </div>

          {/* Related */}
          <div className="my-8 p-5 rounded-2xl border border-slate-200 bg-white">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0f4a9b] mb-3">Related Guides on Psychology of Learning</h3>
            <div className="space-y-2 text-xs">
              {RELATED_GUIDES.map((guide) => (
                <a key={guide.slug} href={`/blogs/${guide.slug}`}
                  className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-gray-700 hover:text-[#0f4a9b] transition group">
                  <span className="font-semibold">{guide.title}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="my-8 pt-6 border-t border-slate-100">
            <span className="text-xs font-bold text-gray-400 block mb-2 uppercase tracking-wider">Tags</span>
            <div className="flex flex-wrap gap-1.5">
              {BLOG.tags.map((tag) => (
                <span key={tag} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-gray-600">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}
