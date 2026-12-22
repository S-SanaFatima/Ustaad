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
 * Target keywords: does music help you study (primary), is listening to music while studying good or bad,
 * music while studying research, best music to study to, lyrics vs instrumental music for studying,
 * does music help you focus, studying with music for exams.
 * Owner page for music and background sound while studying. /blogs/phone-distraction-while-studying-uae
 * covers the phone itself; /blogs/exam-stamina-uae-students covers sitting a full paper in silence.
 */

const BOOKING_URL = '/contact#form';
const WA_URL =
  'https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%20read%20your%20guide%20on%20music%20while%20studying%20and%20would%20like%20to%20ask%20about%20lessons.';

const THEME_GRADIENT = 'linear-gradient(90deg, #0f4a9b 0%, #1e5ba8 100%)';

const BLOG = {
  title: 'Does Music Help You Study? What Research Says | Ustaad',
  h1: 'Does Music Help You Study? What the Research Says About Lyrics, Focus and Memory',
  titleLine1: 'Does Music Help You Study?',
  titleLine2: 'What the Research Says About Lyrics, Focus and Memory',
  categoryBadge: 'USTAAD UAE | PSYCHOLOGY OF LEARNING',
  slug: 'does-music-help-you-study',
  description:
    'Does music help you study? What studies show about lyrics, instrumental music and songs you like, which tasks music suits, and a simple rule for exam revision.',
  subtitle:
    'Most teenagers revise with headphones on, and most parents suspect it is not helping. Both are partly right. The research gives a clearer answer than either side expects: it depends on whether the music has words, and on what kind of work your child is doing.',
  heroImage: '/images/blogs/does-music-help-you-study-hero.webp',
  heroAlt:
    'Teenage student wearing over-ear headphones while reading a chemistry textbook and writing notes at a desk in a bright Dubai apartment, with a phone face down beside a glass of water',
  heroCaption: 'Headphones on, textbook open: whether this helps depends on what is playing and what the task is.',
  datePublished: '2026-12-18',
  dateModified: '2026-12-18',
  publishedText: '18 December 2026',
  author: 'Nimra Shahzada',
  authorRole: 'Writer on learning and the psychology of studying',
  authorUrl: '/authors/nimra-shahzada',
  reviewer: 'Ustaad Editorial Team',
  reviewerRole: 'Every guide is checked for accuracy and parent clarity',
  reviewerUrl: '/editorial',
  readTime: '8 min read',
  tags: [
    'Music While Studying',
    'Focus',
    'Working Memory',
    'Revision Habits',
    'Exam Preparation',
    'Parent Guidance',
  ],
};

const FAQS = [
  {
    q: 'Is it bad to listen to music while studying?',
    a: 'Not always. Music with lyrics tends to lower performance on reading and memorising, because the words compete with the words your child is trying to process. Instrumental music at a low volume costs much less, and for routine tasks such as copying up notes or drawing diagrams it may cost nothing. For reading, learning new material and timed past papers, quiet is the safest choice.',
  },
  {
    q: 'Does music with lyrics affect studying more than instrumental music?',
    a: 'Yes. Across several studies, music with words disrupts reading comprehension and memory for lists more than instrumental music does. The brain processes heard words automatically, even when a student is trying to ignore them, so lyrics compete directly with reading and with the inner voice used for rehearsing facts.',
  },
  {
    q: 'Does listening to music you like help you concentrate?',
    a: 'It can make studying feel easier and lift mood, but in the lab it did not make performance better. In one study, reading comprehension was lower with lyrical music whether students liked it or not, and in another, liked music was no less distracting than disliked music. Enjoying the music is not the same as learning more with it.',
  },
  {
    q: 'What is the best music to study to?',
    a: 'If your child wants sound, the least disruptive choice is familiar instrumental music without sudden changes, played quietly: calm piano, ambient or low-key instrumental playlists. Avoid songs with lyrics in a language they understand, radio with talking, and anything that makes them want to sing along or skip tracks.',
  },
  {
    q: 'Does classical music make you smarter (the Mozart effect)?',
    a: 'No. The original 1993 finding was a short-lived boost on one type of spatial puzzle, not a rise in intelligence. Later work showed the effect comes from being more alert and in a better mood, and that upbeat music the listener enjoys produces a similar short boost. Mozart has no special power.',
  },
  {
    q: 'Can music help students with ADHD to study?',
    a: 'Some students with attention difficulties say that steady background sound helps them settle, and a small number of studies have found that white noise helped some inattentive children on memory tasks while it slightly hurt their classmates. The evidence is limited, so treat it as something to test with your child, and follow the advice of their doctor or school support team.',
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
  { label: 'What the studies actually found', id: 'what-studies-found' },
  { label: 'Why lyrics get in the way', id: 'why-lyrics-distract' },
  { label: 'Which tasks music suits, and which it does not', id: 'music-by-task' },
  { label: 'The Mozart effect, and why music feels helpful', id: 'mozart-effect' },
  { label: 'Practise in the silence you will be tested in', id: 'exam-silence' },
  { label: 'ADHD, background noise and personality', id: 'adhd-noise-personality' },
  { label: 'For parents: a music rule that works', id: 'for-parents' },
  { label: 'Frequently asked questions', id: 'faqs' },
  { label: 'Sources and further reading', id: 'sources' },
];

const RELATED_GUIDES = [
  {
    slug: 'phone-distraction-while-studying-uae',
    title: 'Phone Distraction While Studying: Why Teenagers Lose Focus, and What Actually Works',
  },
  {
    slug: 'illusion-of-competence-revision-false-confidence',
    title: 'The Illusion of Competence: Why Re-Reading Notes Gives UAE Students False Confidence',
  },
  {
    slug: 'exam-stamina-uae-students',
    title: "Exam Stamina: Why Your Child Can't Sit the Full Paper",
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

/* Coded graphic: how much each kind of sound costs each kind of study task */
function SoundTaskGrid() {
  const cols = ['Silence', 'Quiet instrumental', 'Songs with lyrics'];
  const rows: { task: string; cells: number[] }[] = [
    { task: 'Reading and understanding new material', cells: [0, 1, 2] },
    { task: 'Memorising facts, formulas or quotations', cells: [0, 1, 2] },
    { task: 'Timed past-paper practice', cells: [0, 1, 2] },
    { task: 'Routine practice of a method already learned', cells: [0, 0, 1] },
    { task: 'Copying up notes, colouring diagrams, tidying files', cells: [0, 0, 1] },
  ];
  const levels = [
    { label: 'Low cost', bg: '#e6f0fb', fg: '#0a1f3d', dot: '#0f4a9b' },
    { label: 'Some cost', bg: '#fbf3df', fg: '#5c4510', dot: '#C7A24A' },
    { label: 'High cost', bg: '#f1f3f6', fg: '#475569', dot: '#94a3b8' },
  ];
  return (
    <figure className="my-7 rounded-2xl border border-[#0f4a9b]/15 bg-white p-4 sm:p-5 shadow-sm">
      <span className="block text-xs font-extrabold text-[#0a1f3d] uppercase tracking-wider mb-1">What background sound costs each kind of task</span>
      <p className="text-[12px] text-gray-500 mb-4">A rule of thumb drawn from the studies in this guide, not a measurement of any one student.</p>
      <div className="hidden sm:grid grid-cols-[1.6fr_1fr_1fr_1fr] gap-1.5 text-[12px]">
        <span />
        {cols.map((c) => (
          <span key={c} className="px-2 py-1.5 font-extrabold text-[#0a1f3d] text-center">{c}</span>
        ))}
        {rows.map((r) => (
          <div key={r.task} className="contents">
            <span className="px-2 py-2 font-semibold text-gray-700 leading-snug">{r.task}</span>
            {r.cells.map((lv, ci) => (
              <span key={ci} className="rounded-md px-2 py-2 text-center font-bold" style={{ background: levels[lv].bg, color: levels[lv].fg }}>
                {levels[lv].label}
              </span>
            ))}
          </div>
        ))}
      </div>
      <ul className="sm:hidden space-y-3 text-[12.5px]">
        {rows.map((r) => (
          <li key={r.task} className="rounded-xl border border-slate-100 p-3">
            <strong className="block text-[#0a1f3d] mb-1.5 leading-snug">{r.task}</strong>
            <div className="grid grid-cols-3 gap-1.5">
              {r.cells.map((lv, ci) => (
                <span key={ci} className="rounded-md px-1.5 py-1.5 text-center leading-tight" style={{ background: levels[lv].bg, color: levels[lv].fg }}>
                  <span className="block text-[10px] font-semibold opacity-80">{cols[ci]}</span>
                  <span className="block font-bold">{levels[lv].label}</span>
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export default function DoesMusicHelpYouStudyBlog() {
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
            keywords: 'does music help you study, is listening to music while studying good or bad, music while studying research, best music to study to, lyrics vs instrumental music for studying, does music help you focus, Mozart effect',
          },
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blogs' },
            { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' },
            { name: 'Does Music Help You Study?', url: canonical },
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
          <span className="text-[#0f4a9b] font-semibold truncate max-w-[180px]">Music While Studying</span>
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
              A Year 10 student in Abu Dhabi has a biology test on Thursday. She opens her notes on the cell cycle, puts in her earbuds and starts her favourite playlist. Forty minutes later she has highlighted three pages and feels productive. Ask her to explain the stages of mitosis with the notes closed, and she gets stuck after the first one.
            </p>
            <p>
              The music is not the only reason, but it is part of it. Whether music helps you study is one of the most searched questions about revision, and the honest answer is not a simple yes or no. Psychologists have been testing it for more than thirty years, and the results are consistent enough to give students and parents a practical rule.
            </p>
          </div>

          {/* Quick answer */}
          <div className="my-6 p-4 sm:p-5 rounded-2xl text-white shadow-md" style={{ background: THEME_GRADIENT }}>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-[#F5D77F] font-extrabold mb-1.5">Quick answer</span>
            <p className="text-[13.5px] leading-relaxed text-white/95">
              Music with lyrics usually makes reading and memorising harder, even when the student likes the song. Quiet instrumental music costs much less, and for routine tasks such as copying up notes it may cost nothing. Music can lift mood before a session, but it does not make anyone cleverer. For learning new material, memorising and timed past papers, silence works best, because the exam hall will be silent too.
            </p>
          </div>

          {/* 01 */}
          <SectionHeading num="01" id="what-studies-found">What the studies actually found</SectionHeading>
          <div className={proseCls}>
            <p>
              Researchers usually test this in a simple way: students read a passage or memorise a list while hearing different kinds of sound, then answer questions. Four findings come up again and again.
            </p>
            <CheckList
              items={[
                <><strong>Lyrics hurt reading.</strong> In a 2014 study by Nick Perham and Harriet Currie at Cardiff Metropolitan University, students answered reading comprehension questions in silence, with instrumental music, with lyrical music they liked and with lyrical music they disliked. They scored best in quiet, and lower with lyrical music whether they liked it or not.</>,
                <><strong>Liking the music does not protect you.</strong> In memory tests where students recalled lists in order, music they liked was just as disruptive as music they disliked, and in one study it was worse. Enjoying a song does not switch off the brain&apos;s response to it.</>,
                <><strong>Instrumental music costs less.</strong> In a classic 1989 experiment, Pierre Salamé and Alan Baddeley found that vocal music disrupted memory for digits far more than instrumental music, which caused only a small dip.</>,
                <><strong>The overall effects are small, but real for reading and memory.</strong> Two reviews that combined dozens of studies, published in 2011 and 2018, found that background music has little effect on many tasks, but a small negative effect on reading comprehension and memory, the two things revision depends on most.</>,
              ]}
            />
            <p>
              Small effects matter in revision because they repeat. A slightly weaker session, every evening for six weeks before mocks, adds up to a noticeable difference in what a student actually remembers.
            </p>
          </div>

          {/* 02 */}
          <SectionHeading num="02" id="why-lyrics-distract">Why lyrics get in the way</SectionHeading>
          <div className={proseCls}>
            <p>
              The explanation lies in <strong>working memory</strong>, the small mental workspace a student uses to hold a sentence while reading it, or to repeat a formula under their breath until it sticks. Part of that workspace handles words and sounds, and heard speech gets into it automatically. A student cannot choose to ignore words the way they can ignore the colour of the wall.
            </p>
            <p>
              Psychologists call this the <strong>irrelevant sound effect</strong>. It is strongest when the sound keeps changing, as a voice singing different words does, and weaker for steady sound such as rain or an air conditioner. That is why a song in a language your child understands is more distracting than one in a language they do not, and why talking radio or a podcast is the worst background of all for reading.
            </p>
            <p>
              Music also competes for attention in a less obvious way. Skipping tracks, checking what is playing next or singing along each pull a student out of the task for a few seconds. These small breaks feel harmless, but as our guide to <a href="/blogs/phone-distraction-while-studying-uae" className={linkCls}>phone distraction while studying</a> explains, it takes time to get back into deep focus after each one. A playlist on the phone also keeps the phone in your child&apos;s hand.
            </p>
          </div>
          <BlogFigure
            src="/images/blogs/music-studying-headphones-off-past-paper.webp"
            alt="Teenage girl working silently on a past exam paper at a desk in the evening, with headphones resting around her neck, a desk timer and a highlighted mark scheme beside her"
            caption="Headphones around the neck, not on the ears, for the part of the evening that needs full attention."
          />

          {/* 03 */}
          <SectionHeading num="03" id="music-by-task">Which tasks music suits, and which it does not</SectionHeading>
          <div className={proseCls}>
            <p>
              Not every study task uses the same part of the mind. Reading a chemistry explanation or memorising French vocabulary leans heavily on the verbal part of working memory, so lyrics clash with it directly. Practising a maths method your child already knows, colouring a biology diagram or rewriting notes neatly use much less of it, so quiet music matters less there.
            </p>
          </div>
          <SoundTaskGrid />
          <ResponsiveTable
            headers={['Task', 'Best sound', 'Why']}
            widths={['w-[28%]', 'w-[24%]', 'w-[48%]']}
            rows={[
              ['Learning a new topic', 'Silence', 'Understanding new material needs the most working memory, and words in the background compete with it.'],
              ['Flashcards and recall', 'Silence or steady sound', 'Saying answers in your head uses the same inner voice that lyrics interrupt.'],
              ['Essay planning and writing', 'Silence', 'Building sentences is verbal work. Lyrics tend to slip into what students write.'],
              ['Routine maths practice', 'Quiet instrumental is fine', 'Once a method is learned, practising it uses less verbal memory. Switch the music off for new question types.'],
              ['Neat notes, diagrams, admin', 'Any music the student likes', 'Low-demand tasks barely compete with music, and a good mood helps a student keep going.'],
            ]}
          />

          {/* 04 */}
          <SectionHeading num="04" id="mozart-effect">The Mozart effect, and why music feels helpful</SectionHeading>
          <div className={proseCls}>
            <p>
              In 1993, a short paper reported that students who listened to ten minutes of a Mozart sonata did slightly better on a spatial reasoning task straight afterwards. The press turned this into &ldquo;Mozart makes you smarter&rdquo;, and parents began buying classical CDs for babies.
            </p>
            <p>
              The effect was much smaller than the headlines. In 2001, William Forde Thompson, Glenn Schellenberg and Gabriela Husain at the University of Toronto showed that the boost disappeared once they accounted for how alert and cheerful the music made people feel. Upbeat music the listener enjoyed did the same job, and slow, sad music did not. Music changes <strong>mood and arousal</strong>, and a student who feels awake and positive works a little better for a short time.
            </p>
            <p>
              That explains why so many teenagers are sure music helps: it does make studying feel less boring, and that is not nothing. The useful lesson is about timing. Playing an energising song <em>before</em> a session, or during a break, gives the mood boost without the cost of lyrics during the reading itself.
            </p>
          </div>
          <NarrativeBox label="STUDENT TAKEAWAY">
            Use music to start, not to study. Play one or two songs you love while you set up your desk, then switch to silence or quiet instrumental music for the hard part, and save the playlist for your break.
          </NarrativeBox>

          {/* 05 */}
          <SectionHeading num="05" id="exam-silence">Practise in the silence you will be tested in</SectionHeading>
          <div className={proseCls}>
            <p>
              There is one more reason to revise some of the time in silence. Memory works best when the conditions at recall are similar to the conditions during learning. In a famous 1975 experiment, divers who learned words underwater recalled more of them underwater than on land, and the other way round.
            </p>
            <p>
              The effect in everyday study is modest, so this is not a reason to fear a song. But every IGCSE, GCSE, A-Level and IB exam in the UAE is sat in a silent hall, with no headphones. A student who has only ever practised with music has never rehearsed concentrating in that silence, and some find it unsettling on the day. Timed past papers, at least, should be done in quiet, under the same conditions as the real paper. Our guide to <a href="/blogs/exam-stamina-uae-students" className={linkCls}>exam stamina</a> shows how to build up to a full paper in one sitting.
            </p>
          </div>

          {/* 06 */}
          <SectionHeading num="06" id="adhd-noise-personality">ADHD, background noise and personality</SectionHeading>
          <div className={proseCls}>
            <p>
              Not every student reacts to sound in the same way, and the research has some interesting exceptions.
            </p>
            <CheckList
              items={[
                <><strong>Attention difficulties.</strong> A small Swedish study in 2007 found that steady white noise improved memory performance for inattentive children while slightly lowering it for their more attentive classmates. Some students with ADHD say a constant, predictable sound helps them settle. The evidence is limited, and it concerns steady noise, not songs with lyrics.</>,
                <><strong>Introverts and extraverts.</strong> A 1997 study found that pop music in the background lowered memory and reading scores more for introverted students than for extraverted ones. Some students genuinely tolerate background sound better than others.</>,
                <><strong>Habit.</strong> Students who always study with music may feel uncomfortable in silence at first. For many students, that feeling fades once quiet sessions become routine.</>,
              ]}
            />
            <p>
              The fair conclusion is that a small number of students may do better with steady, wordless sound, but very few do better with lyrics. If your child believes music helps them, the quickest way to find out is to test it: one week of the reading and recall tasks with their usual music, one week in silence, and compare what they can remember at the end of each.
            </p>
          </div>

          {/* 07 */}
          <SectionHeading num="07" id="for-parents">For parents: a music rule that works</SectionHeading>
          <div className={proseCls}>
            <p>
              Banning headphones outright tends to start an argument and rarely sticks. A rule built on the task is easier for a teenager to accept, because it treats them as someone who can manage their own focus.
            </p>
            <CheckList
              items={[
                'New topics, memorising and past papers: silence, or steady sound such as rain or white noise if they really need something.',
                'Routine practice and neat notes: quiet instrumental music is fine.',
                'Breaks and the five minutes before a session: any music they like.',
                'Play music from a speaker or a laptop rather than the phone, so the phone can stay in another room.',
                <>Judge the session by what your child can recall with the notes closed, not by how long they sat there. Our guide to <a href="/blogs/illusion-of-competence-revision-false-confidence" className={linkCls}>the illusion of competence</a> explains why that test is the one that counts.</>,
              ]}
            />
          </div>
          <BlogFigure
            src="/images/blogs/music-studying-parent-teen-playlist-talk.webp"
            alt="Mother and teenage son at a kitchen table in a Dubai villa talking calmly about a study playlist on a phone, with an open maths workbook and earbuds on the table"
            caption="Agreeing when music is on and when it is off works better than a ban."
          />
          <NarrativeBox>
            The question is not whether your child likes studying with music. It is whether they remember more without it. A two-week test at home answers that better than any argument.
          </NarrativeBox>

          {/* FAQs */}
          <SectionHeading num="08" id="faqs">Frequently asked questions</SectionHeading>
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
                      aria-controls={`ms-faq-${index}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[#0f4a9b] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  {/* Always in the HTML (indexable); shown when open */}
                  <div id={`ms-faq-${index}`} hidden={!isOpen} className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sources */}
          <SectionHeading num="09" id="sources">Sources and further reading</SectionHeading>
          <div className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed my-4 bg-[#f8fafd] p-5 rounded-2xl border border-slate-200">
            <p>
              <strong>Perham, N. and Currie, H. (2014).</strong>{' '}
              <a href="https://pure.cardiffmet.ac.uk/en/publications/does-listening-to-preferred-music-improve-reading-comprehension-p/" target="_blank" rel="noopener noreferrer" className={linkCls}>Does listening to preferred music improve reading comprehension performance?</a> Applied Cognitive Psychology, 28(2), 279–284.
            </p>
            <p>
              <strong>Perham, N. and Vizard, J. (2011).</strong>{' '}
              <a href="https://pure.cardiffmet.ac.uk/en/publications/can-preference-for-background-music-mediate-the-irrelevant-sound-/" target="_blank" rel="noopener noreferrer" className={linkCls}>Can preference for background music mediate the irrelevant sound effect?</a> Applied Cognitive Psychology, 25(4), 625–631.
            </p>
            <p>
              <strong>Perham, N. and Sykora, M. (2012).</strong>{' '}
              <a href="https://pure.cardiffmet.ac.uk/en/publications/disliked-music-can-be-better-for-performance-than-liked-music/" target="_blank" rel="noopener noreferrer" className={linkCls}>Disliked music can be better for performance than liked music</a>. Applied Cognitive Psychology, 26(4), 550–555. Summary from the British Psychological Society:{' '}
              <a href="https://www.bps.org.uk/research-digest/music-we-can-be-more-distracting-music-we-dont" target="_blank" rel="noopener noreferrer" className={linkCls}>music we like can be more distracting than music we don&apos;t</a>.
            </p>
            <p>
              <strong>Salamé, P. and Baddeley, A. (1989).</strong> Effects of background music on phonological short-term memory. Quarterly Journal of Experimental Psychology, 41A(1), 107–122.
            </p>
            <p>
              <strong>Kämpfe, J., Sedlmeier, P. and Renkewitz, F. (2011).</strong> The impact of background music on adult listeners: a meta-analysis. Psychology of Music, 39(4), 424–448.
            </p>
            <p>
              <strong>Vasilev, M. R., Kirkby, J. A. and Angele, B. (2018).</strong> Auditory distraction during reading: a Bayesian meta-analysis of a continuing controversy. Perspectives on Psychological Science, 13(5), 567–597.
            </p>
            <p>
              <strong>Thompson, W. F., Schellenberg, E. G. and Husain, G. (2001).</strong>{' '}
              <a href="https://sites.utm.utoronto.ca/sites/sites.utm.utoronto.ca.glenn_website/files/download/Thompson2001.pdf" target="_blank" rel="noopener noreferrer" className={linkCls}>Arousal, mood, and the Mozart effect</a>. Psychological Science, 12(3), 248–251. See also York University&apos;s{' '}
              <a href="https://news.yorku.ca/2001/06/28/new-research-on-mozart-effect-shows-no-direct-link-with-spatial-ability" target="_blank" rel="noopener noreferrer" className={linkCls}>news release on the study</a>.
            </p>
            <p>
              <strong>Godden, D. R. and Baddeley, A. D. (1975).</strong> Context-dependent memory in two natural environments: on land and underwater. British Journal of Psychology, 66(3), 325–331.
            </p>
            <p>
              <strong>Söderlund, G., Sikström, S. and Smart, A. (2007).</strong> Listen to the noise: noise is beneficial for cognitive performance in ADHD. Journal of Child Psychology and Psychiatry, 48(8), 840–847.
            </p>
            <p>
              <strong>Furnham, A. and Bradley, A. (1997).</strong> Music while you work: the differential distraction of background music on the cognitive test performance of introverts and extraverts. Applied Cognitive Psychology, 11(5), 445–455.
            </p>
            <p>This guide is educational. Families with questions about attention difficulties should speak to their child&apos;s doctor or school support team.</p>
          </div>

          {/* CTA */}
          <div className="my-10 rounded-2xl p-6 sm:p-8 border border-white/10 text-white text-center relative overflow-hidden shadow-xl"
            style={{ background: 'linear-gradient(135deg, #0a1f3d 0%, #0f3a7a 60%, #1e5ba8 100%)' }}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C7A24A]/20 border border-[#C7A24A]/30 text-[#f0c96a] rounded-full mb-3 text-[10px] font-extrabold tracking-wider uppercase">
              FOCUSED 1-TO-1 LESSONS
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white mb-2 leading-snug max-w-xl mx-auto">
              Revision that sticks, not revision that feels busy.
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 max-w-lg mx-auto">
              Ustaad lessons are online and 1-to-1 with a subject specialist, who checks what your child can recall and explain, not just what they have highlighted. Enjoy a free 15-minute orientation with a paid lesson.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
              <a href={BOOKING_URL}
                className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[210px] h-11 px-6 rounded-full font-bold text-white hover:brightness-110 transition text-sm shadow-md whitespace-nowrap"
                style={{ background: 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)' }}>
                Book First Session
              </a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Ustaad about lessons"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[210px] h-11 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-bold text-sm transition shadow-md whitespace-nowrap">
                <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp Us
              </a>
            </div>
            <p className="mt-4 text-[11px] text-white/70">
              Support by curriculum: <a href="/igcse" className="underline hover:text-white">IGCSE tutoring</a> · <a href="/gcse" className="underline hover:text-white">GCSE tutoring</a> · <a href="/a-level" className="underline hover:text-white">A-Level tutoring</a> · <a href="/ib-curriculum" className="underline hover:text-white">IB tutoring</a> · <a href="/exam-preparation" className="underline hover:text-white">Exam preparation</a>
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
