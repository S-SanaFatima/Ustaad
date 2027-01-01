import { BookOpen, Brain, ShieldAlert, Sparkles, FileText } from 'lucide-react';
import { Layout, FinalCTA, GradientHeadingText } from './shared';
import SEOHead from './shared/SEOHead';
import { localBusinessSchema, breadcrumbSchema } from './shared/schemas';

export interface BlogPost {
  slug: string;
  image: string;
  alt: string;
  category: 'Academic' | 'Psychology of Learning' | 'Parent Guidance';
  title: string;
  description: string;
  date: string;
  readTime: string;
  author: string;
  featured?: boolean;
}

export const CATEGORY_META = {
  'Academic': {
    title: 'Academic & Exam Skills',
    slug: '/blogs/academic-exam-skills',
    accentGradient: 'from-[#0f4a9b] to-cyan-500',
    badgeStyle: 'bg-blue-50 text-blue-700 border-blue-200',
    dotColor: 'bg-[#0f4a9b]',
    icon: BookOpen,
    description:
      'Practical exam techniques, command-word mastery, and study habits that turn revision into top marks at IGCSE and A-Level. Written by active examiners.',
  },
  'Psychology of Learning': {
    title: 'Psychology of Learning',
    slug: '/blogs/psychology-of-learning',
    accentGradient: 'from-purple-600 to-indigo-500',
    badgeStyle: 'bg-purple-50 text-purple-700 border-purple-200',
    dotColor: 'bg-purple-600',
    icon: Brain,
    description:
      'Understand how memory works, why students freeze under pressure, and how to manage exam anxiety to perform with confidence during tough papers.',
  },
  'Parent Guidance': {
    title: 'Parent Guidance',
    slug: '/blogs/parent-guidance',
    accentGradient: 'from-emerald-500 to-teal-400',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotColor: 'bg-emerald-500',
    icon: ShieldAlert,
    description: 'Identify subtle learning gaps early, interpret report cards accurately, and support your child with proven academic guidance at home.',
  },
};

export const BLOGS: BlogPost[] = [
  {
    slug: 'igcse-maths-formula-sheet',
    image: '/images/blogs/igcse-maths-formula-sheet-hero.webp',
    alt: 'Teenage girl in a navy polo shirt sorting revision cards into two piles beside an open maths notebook and a calculator, at a desk overlooking the Dubai skyline',
    category: 'Academic',
    title: 'IGCSE Maths Formula Sheet 2027: What You Must Memorise',
    description: 'Which formulas the exam prints for you and which you must know by heart, for Cambridge 0580 Core and Extended and Edexcel 4MA1, with a free PDF.',
    date: '1 Jan 2027',
    readTime: '8 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'igcse-results-january-2027',
    image: '/images/blogs/igcse-results-january-2027-hero.webp',
    alt: 'Mother with her hand on her teenage son’s shoulder as they look at exam results on a laptop together on a sofa in a bright Dubai apartment',
    category: 'Parent Guidance',
    title: 'January 2027 IGCSE Results: Re-mark, Resit or Move On?',
    description: 'Results dates for Cambridge and Pearson Edexcel, how to read the grade, when a re-mark is worth it, May/June 2027 resit deadlines in the UAE and how to decide.',
    date: '28 Dec 2026',
    readTime: '11 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'how-to-calculate-moles-chemistry',
    image: '/images/blogs/how-to-calculate-moles-chemistry-hero.webp',
    alt: 'Secondary school student in the UAE writing the moles formula n = m ÷ M in a notebook, with a calculator, a periodic table and a digital balance on the desk',
    category: 'Academic',
    title: 'How to Calculate Moles in Chemistry: The Formula, Worked Examples and the Traps That Cost Marks',
    description: 'Moles from mass, solutions and gases, mole ratios from a balanced equation, and the six slips that cost marks, worked through for IGCSE, A-Level and IB.',
    date: '25 Dec 2026',
    readTime: '10 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'a-level-vs-ib-uae',
    image: '/images/blogs/a-level-vs-ib-uae-hero.webp',
    alt: 'Mother and teenage son comparing two sixth-form course booklets at a dining table in a Dubai apartment',
    category: 'Parent Guidance',
    title: 'A-Level vs IB in the UAE: Which Pathway Suits Your Child After IGCSE?',
    description: 'Subjects, workload, assessment and university entry compared, with the kind of student each pathway suits and questions to ask at an open evening.',
    date: '21 Dec 2026',
    readTime: '9 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'does-music-help-you-study',
    image: '/images/blogs/does-music-help-you-study-hero.webp',
    alt: 'Teenage student wearing over-ear headphones while reading a chemistry textbook and writing notes at a desk in a bright Dubai apartment',
    category: 'Psychology of Learning',
    title: 'Does Music Help You Study? What the Research Says About Lyrics, Focus and Memory',
    description: 'Lyrics vs instrumental, songs you like, the Mozart effect myth, which tasks music suits, and a simple music rule for revision at home.',
    date: '18 Dec 2026',
    readTime: '8 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'ib-biology-ia-research-question',
    image: '/images/blogs/ib-biology-ia-research-question-student-lab.webp',
    alt: 'IB Biology student planning an Internal Assessment research question beside test tubes in a water bath',
    category: 'Academic',
    title: 'IB Biology IA Research Question: How to Choose a Strong, Testable One',
    description: 'Variables, feasibility, a pilot test and weak vs improved examples from enzymes, osmosis, photosynthesis and ecology, for IB Biology SL and HL.',
    date: '14 Dec 2026',
    readTime: '9 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'how-to-calculate-percentage-uncertainty-physics',
    image: '/images/blogs/how-to-calculate-percentage-uncertainty-physics-hero.webp',
    alt: 'Student in a Dubai school physics lab measuring the diameter of a thin copper wire with a micrometer screw gauge, with a results table, calculator and metre rule on the bench',
    category: 'Academic',
    title: 'How to Calculate Percentage Uncertainty in Physics: Readings, Combined Answers and Graphs',
    description: 'One reading, repeated readings, combining uncertainties and the worst acceptable line, worked through with real numbers for A-Level and IB physics.',
    date: '7 Dec 2026',
    readTime: '9 min read',
    author: 'Tabraiz Khan',
    featured: true,
  },
  {
    slug: 'how-to-study-during-ramadan-uae',
    image: '/images/blogs/how-to-study-during-ramadan-uae-hero.webp',
    alt: 'Teenage student revising a maths past paper at a desk in a Dubai apartment after iftar, with water, dates and a timer on the desk and a Ramadan lantern behind',
    category: 'Psychology of Learning',
    title: 'How to Study During Ramadan: A Revision Routine That Works With Fasting, for UAE Students',
    description: 'When focus peaks while fasting, a revision timetable around suhoor and iftar, and how to plan mocks and coursework for Ramadan 2027.',
    date: '4 Dec 2026',
    readTime: '8 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'how-to-draw-line-of-best-fit',
    image: '/images/blogs/how-to-draw-line-of-best-fit-hero.webp',
    alt: 'Student drawing a straight line of best fit with a ruler and pencil through plotted points on graph paper, with a results table and calculator beside it',
    category: 'Academic',
    title: 'How to Draw a Line of Best Fit: The Graph Marks Science Students Lose, and How to Keep Them',
    description: 'Straight or curved, what to do with anomalies, scales, plotting accuracy and the gradient triangle, for IGCSE and A-Level science.',
    date: '30 Nov 2026',
    readTime: '8 min read',
    author: 'Tabraiz Khan',
    featured: true,
  },
  {
    slug: 'cat4-test-results-explained-uae',
    image: '/images/blogs/cat4-test-results-explained-uae-parents.webp',
    alt: 'Parent and child in Dubai reading a CAT4 test report showing four reasoning scores',
    category: 'Parent Guidance',
    title: 'CAT4 Test Results Explained: A Plain-English Guide for UAE Parents',
    description: 'What SAS scores, stanines, percentiles and learning bias mean on a CAT4 report, and what to do with the results.',
    date: '11 Dec 2026',
    readTime: '8 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'american-to-british-curriculum-uae',
    image: '/images/blogs/american-to-british-curriculum-uae-parent-hero.webp',
    alt: 'Mother and teenage son seen from behind at a dining table in Dubai, reading an American high school schedule beside a British school Year 10 timetable and IGCSE subject list',
    category: 'Parent Guidance',
    title: 'Switching From an American to a British School in the UAE: Year Groups, Gaps and How to Catch Up',
    description: 'How American grades map to British year groups, when to switch before IGCSE, the usual subject gaps and a 6-week catch-up plan.',
    date: '27 Nov 2026',
    readTime: '8 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'how-to-choose-a-level-subjects-uae',
    image: '/images/blogs/choose-a-level-subjects-uae-parent-hero.webp',
    alt: 'Year 11 student and her mother at a kitchen table in Dubai reviewing a sixth form options booklet and an A-Level subject choice form',
    category: 'Parent Guidance',
    title: 'How to Choose A-Level Subjects: A UAE Parent Guide to Year 11 Options',
    description: 'How many A-Levels to take, which subjects medicine, engineering and economics ask for, UAE university checks and the mistakes to avoid.',
    date: '23 Nov 2026',
    readTime: '8 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'phone-distraction-while-studying-uae',
    image: '/images/blogs/phone-distraction-while-studying-uae-hero.webp',
    alt: 'Teenage student in a Dubai apartment writing maths working at a study desk while a smartphone sits face down in a basket by the door, away from the desk',
    category: 'Psychology of Learning',
    title: 'Phone Distraction While Studying: Why Teenagers Lose Focus, and What Actually Works for UAE Students',
    description: 'Why a phone breaks focus even on silent, what the UAE school phone ban means for study at home, and a five-step plan for phone-free revision.',
    date: '20 Nov 2026',
    readTime: '8 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'ib-exams-grade-boundaries-uae',
    image: '/images/blogs/ib-exams-grade-boundaries-uae-hero.webp',
    alt: 'IB Diploma points explained: six subjects graded 1 to 7, plus 3 core points for TOK and the Extended Essay, for a maximum of 45 and 24 to pass',
    category: 'Academic',
    title: 'IB Exams and Grade Boundaries Explained: How 1–7 Grades, 45 Points and Predicted Grades Work for UAE Students',
    description: 'How IB papers become a 1–7 grade and a score out of 45, why grade boundaries move every session, predicted grades, results day and remarks.',
    date: '16 Nov 2026',
    readTime: '8 min read',
    author: 'Ustaad Subject Specialists',
    featured: true,
  },
  {
    slug: 'what-is-igcse-full-form-meaning-uae',
    image: '/images/blogs/what-is-igcse-full-form-meaning-uae-hero.webp',
    alt: 'IGCSE full form spelled out letter by letter: International General Certificate of Secondary Education',
    category: 'Parent Guidance',
    title: 'What Is IGCSE? Full Form, Meaning, Subjects and Grades Explained for UAE Parents',
    description: 'What IGCSE stands for, who sets the exams, subjects, Core and Extended tiers, A*–G and 9–1 grades, exam dates and what comes next.',
    date: '13 Nov 2026',
    readTime: '10 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'how-to-choose-igcse-subjects-uae',
    image: '/images/blogs/choose-igcse-subjects-student-options-desk-dubai.webp',
    alt: 'Year 9 student at a study desk in Dubai comparing two IGCSE subject option sheets with a highlighter',
    category: 'Parent Guidance',
    title: 'How to Help Your Child Choose IGCSE Subjects: A UAE Parent Guide to Year 9 Options',
    description: 'Core and option subjects, triple vs combined science, Maths tiers, and how to keep A-Level doors open when choosing IGCSE subjects.',
    date: '9 Nov 2026',
    readTime: '11 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'area-under-graph-meaning-physics-maths',
    image: '/images/blogs/area-under-graph-three-graphs-hero.webp',
    alt: 'Three graphs with the area under each line shaded: velocity-time gives distance, force-extension gives energy, and current-time gives charge',
    category: 'Academic',
    title: 'What Does the Area Under a Graph Mean? Velocity-Time, Force-Extension and More, Explained',
    description: 'What the area under a velocity-time, force-extension or current-time graph represents, how to calculate it, and how to estimate it under curves.',
    date: '6 Nov 2026',
    readTime: '9 min read',
    author: 'Tabraiz Khan',
    featured: true,
  },
  {
    slug: 'chatgpt-for-studying-does-ai-hurt-memory',
    image: '/images/blogs/chatgpt-for-studying-teenager-uae.webp',
    alt: 'Teenage student at a desk with a notebook and a laptop, deciding whether to try the problem first',
    category: 'Psychology of Learning',
    title: 'ChatGPT for Studying: Does AI Hurt Memory? How UAE Students Can Use It the Smart Way',
    description: "Does ChatGPT hurt students' memory? See what research shows, plus 6 rules to use AI for revision without losing what you learn. A guide for UAE families.",
    date: '2 Nov 2026',
    readTime: '11 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'winter-break-revision-plan-uae-students',
    image: '/images/blogs/winter-break-revision-plan-uae-family.webp',
    alt: 'Parent and teenager agreeing a winter break revision plan at a table with morning light',
    category: 'Parent Guidance',
    title: 'Winter Break Revision Plan for UAE Students: How to Rest, Reset and Be Ready for the New Term',
    description: 'UAE winter break runs 14 Dec to 3 Jan. A realistic three-week revision plan for IGCSE and A-Level students, with rest built in, before mocks.',
    date: '30 Oct 2026',
    readTime: '10 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'how-to-read-examiner-reports-igcse-a-level',
    image: '/images/blogs/how-to-read-examiner-reports-igcse-a-level-hero.webp',
    alt: 'Secondary school student in the UAE reviewing an official Cambridge examiner report alongside past paper questions',
    category: 'Academic',
    title: 'How to Read an Examiner Report for IGCSE, A-Level and IB',
    description: 'Mark schemes tell you what the answer is. Examiner reports tell you why students lost marks on it. Here is how Cambridge, Edexcel and IB students in the UAE can use them after every past paper.',
    date: '26 Oct 2026',
    readTime: '10 min read',
    author: 'Ustaad Subject Specialists',
    featured: true,
  },
  {
    slug: 'why-students-freeze-exam-questions-scaffolding-trap',
    image: '/images/blogs/why-students-freeze-exam-questions-scaffolding-trap.webp',
    alt: 'Year 11 student in Dubai pausing over a chemistry exam question at her desk',
    category: 'Psychology of Learning',
    title: 'The Scaffolding Trap: Why Students Freeze on Exam Questions',
    description: 'Your child follows every lesson but freezes on exam questions? Learn how the scaffolding trap works and how UAE parents can build exam independence.',
    date: '23 Oct 2026',
    readTime: '9 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'maths-anxiety-teenagers-signs-causes-help',
    image: '/images/blogs/maths-anxiety-teenager-uae.webp',
    alt: 'Teenage student looking uneasy at a maths worksheet at a home desk in the UAE',
    category: 'Psychology of Learning',
    title: 'Maths Anxiety in Teenagers: Why Your Child Says "I\'m Just Bad at Maths" (and How to Help)',
    description: "Does your child say they're bad at maths? Learn the signs of maths anxiety in teenagers, what causes it, and practical ways UAE parents can help.",
    date: '20 Oct 2026',
    readTime: '10 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'parent-teacher-meeting-questions-uae',
    image: '/images/blogs/parent-teacher-meeting-uae-secondary-school.jpg',
    alt: 'Parent and teacher talking at a table during a secondary-school parent-teacher meeting in the UAE',
    category: 'Parent Guidance',
    title: 'Parent-Teacher Meetings in the UAE: What to Ask When Your Child Is in IGCSE or A-Level',
    description: 'Preparing for a parent-teacher meeting? Questions to ask about predicted grades, mocks and progress for IGCSE and A-Level students in the UAE.',
    date: '16 Oct 2026',
    readTime: '10 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'silly-mistakes-maths-exams',
    image: '/images/blogs/student-learning-online-maths-silly-mistakes.webp',
    alt: 'Student in the UAE checking her maths working line by line during an online 1-to-1 lesson',
    category: 'Academic',
    title: 'Silly Mistakes in Maths Exams: Why They Happen and a 3-Minute Checking Routine',
    description: 'Why do silly mistakes in maths exams happen? A maths tutor shows how to find the first wrong step and use a 3-minute check to verify your answers.',
    date: '12 Oct 2026',
    readTime: '6 min read',
    author: 'Fahad Khan',
    featured: true,
  },
  {
    slug: 'why-teenagers-procrastinate-on-revision',
    image: '/images/blogs/parent-helping-teen-start-revision-uae.webp',
    alt: 'UAE father sitting beside teenage son at study desk helping him start IGCSE revision with clear goals and a timer',
    category: 'Psychology of Learning',
    title: "Why Teenagers Procrastinate on Revision (And Why It Isn't Laziness)",
    description: "Your teenager won't start revising? Procrastination is rarely laziness. Learn the psychology behind it and 7 evidence-based ways UAE parents can help.",
    date: '9 Oct 2026',
    readTime: '10 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'how-much-should-parents-help-with-homework',
    image: '/images/blogs/homework-help-balance-uae-parent-child.webp',
    alt: 'UAE parent sitting nearby while a child works through homework independently at a desk in Dubai',
    category: 'Parent Guidance',
    title: "How Much Should Parents Help With Homework? A UAE Parent's Guide to Getting the Balance Right",
    description: "How much homework help is too much? A practical UAE parent's guide to supporting your child without doing the work for them, by subject and age.",
    date: '5 Oct 2026',
    readTime: '9 min read',
    author: 'Ustaad UAE Editorial Team',
    featured: true,
  },
  {
    slug: 'what-does-y-intercept-mean-maths',
    image: '/images/blogs/what-does-y-intercept-mean-hero.webp',
    alt: 'Secondary student in Dubai attending an online one-to-one tutoring session for IGCSE and GCSE Maths graphs of functions',
    category: 'Academic',
    title: 'What Does the y-Intercept Actually Mean? (And When It Means Nothing at All)',
    description: 'What does the y-intercept mean in a real-life graph? A maths teacher explains how to read it in context, and when it means nothing at all.',
    date: '2 Oct 2026',
    readTime: '7 min read',
    author: 'Fahad Khan',
    featured: true,
  },
  {
    slug: 'sleep-and-memory-why-all-nighters-backfire',
    image: '/images/blogs/sleep-and-memory-students-uae-hero.webp',
    alt: 'UAE teenage student asleep at a tidy bedroom desk beside closed revision notes with a moon visible through the window',
    category: 'Psychology of Learning',
    title: 'Sleep and Memory: Why All-Nighters Backfire for UAE Students',
    description: "Does sleep matter more than extra revision? Learn how sleep builds memory, why all-nighters backfire, and how UAE students can plan revision around sleep.",
    date: '28 Sep 2026',
    readTime: '9 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'command-words-igcse-a-level-exams',
    image: '/images/blogs/command-words-hero.webp',
    alt: 'Secondary student in UAE reviewing Cambridge and Edexcel IGCSE exam paper mark scheme and command words',
    category: 'Academic',
    title: 'The One Word in Every Exam Question That Decides Your Marks',
    description: 'Your child knows the content but loses marks anyway. The reason is usually command words. Here is how to read them and answer exactly what the examiner wants.',
    date: '25 Sep 2026',
    readTime: '7 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'illusion-of-competence-revision-false-confidence',
    image: '/images/blogs/illusion-of-competence-hero.jpg',
    alt: 'High school student studying at a sunlit wooden desk in Dubai with highlighted revision notes and an open Cambridge exam paper',
    category: 'Psychology of Learning',
    title: 'The Illusion of Competence: Why Re-Reading Notes Gives UAE Students False Confidence',
    description: 'Why highlighting and re-reading notes tricks the brain into false exam confidence, and how UAE students can build real retrieval strength.',
    date: '21 Sep 2026',
    readTime: '8 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'what-does-gradient-mean-maths-physics',
    image: '/images/blogs/what-does-gradient-mean-hero.jpg',
    alt: 'Secondary student in Dubai attending an online one-to-one tutoring session with a specialist teacher explaining motion formulas on a digital board',
    category: 'Academic',
    title: 'What Does the Gradient Actually Mean? A Teacher Explains It from Maths to Physics',
    description: 'A Maths and Physics teacher explains what the gradient number actually tells you, not just how to calculate it, across straight-line graphs, distance-time and velocity-time graphs.',
    date: '18 Sep 2026',
    readTime: '7 min read',
    author: 'Tabraiz Khan',
    featured: true,
  },
  {
    slug: 'mock-exams-uae-not-what-they-were',
    image: '/images/blogs/mock-exam-uae-hero.jpg',
    alt: 'UAE student sitting a mock exam under timed conditions, Ustaad UAE',
    category: 'Parent Guidance',
    title: 'Mock Exams Are Not What They Were Last Year: What UAE Parents Need to Know',
    description: "Mock exam results now feed predicted grades and formal school records across many UAE curricula. Here's what changed since the exam-cancellation years, and how to read a mock report correctly.",
    date: '14 Sep 2026',
    readTime: '8 min read',
    author: 'Ustaad UAE Editorial Team',
    featured: true,
  },
  {
    slug: 'private-tutoring-uae-parent-guide',

    image: '/images/blogs/parent-child-tutoring-timetable-hero.jpg',
    alt: 'A UAE parent and their child compare a tutoring timetable at the kitchen table',
    category: 'Parent Guidance',
    title: 'Private Tutoring in the UAE: A Complete Parent Guide',
    description: 'Is private tutoring legal in the UAE? What does it cost, and how do you choose the right tutor? This complete parent guide covers KHDA and ADEK rules, 2026 pricing, and vetting.',
    date: '11 Sep 2026',
    readTime: '9 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'exam-stamina-uae-students',
    image: '/images/blogs/exam-stamina-uae-students-hero.jpg',
    alt: 'Focused British and IB curriculum high school student in an international school exam hall working through a timed past paper against a countdown timer',
    category: 'Psychology of Learning',
    title: "Exam Stamina: Why Your Child Can't Sit the Full Paper",
    description: 'Your child revises for hours but fades halfway through a paper. Exam stamina is the missing skill, and here is how to build it before exams start.',
    date: '7 Sep 2026',
    readTime: '10 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'uae-exams-return-students-never-sat-one',
    image: '/images/blogs/uae-exam-hall-return.webp',
    alt: 'UAE secondary students sitting timed papers under invigilation in an international school exam hall',
    category: 'Psychology of Learning',
    title: 'Exams Are Back in the UAE. What Changes for Your Child',
    description: 'UAE exams are returning after portfolio grading. What changes for students who have never sat a real paper, and how parents can help.',
    date: '3 Sep 2026',
    readTime: '11 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'gcse-revision-tips-uae-parents',
    image: '/images/blogs/gcse-revision-tips-hero.jpg',
    alt: 'A UAE teenager sitting at a home desk in the evening studying for GCSE exams with a parent standing in the doorway watching supportively',
    category: 'Parent Guidance',
    title: 'GCSE & IGCSE Revision Tips for UAE Parents',
    description: 'Practical GCSE and IGCSE revision tips for UAE parents: the study skills that actually raise grades, and how to support your child without taking over.',
    date: '31 Aug 2026',
    readTime: '8 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: '10-questions-hiring-private-tutor-abu-dhabi',
    image: '/images/blogs/section1.webp',
    alt: 'Parent and teenager discussing private tutoring options at home in Abu Dhabi',
    category: 'Parent Guidance',
    title: '10 Honest Questions to Ask Before You Hire a Private Tutor in Abu Dhabi',
    description: 'Ten practical questions UAE parents should ask before hiring a tutor, plus a free interview worksheet to compare tutors side by side.',
    date: '28 Aug 2026',
    readTime: '13 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'igcse-preparation-past-papers-final-step',
    image: '/images/blogs/igcse-preparation-past-papers-hero.jpg',
    alt: 'UAE parent and IGCSE student reviewing revision plans and past paper preparation at home',
    category: 'Academic',
    title: 'IGCSE Preparation: Why Past Papers Are the Final Step, Not the First',
    description: 'IGCSE preparation is like building a house. See why past papers are the roof, not the foundation, and how to prepare in the right order to lift grades.',
    date: '27 Aug 2026',
    readTime: '10 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'a-level-tutoring-uae-independent-thinking',
    image: '/images/blogs/hero-tutoring-session.webp',
    alt: 'A-Level tutoring session in the UAE supporting Cambridge, Pearson Edexcel and OxfordAQA students',
    category: 'Psychology of Learning',
    title: 'A-Level Tutoring in the UAE Starts With Independent Thinking',
    description: 'UAE A-Level exams move to portfolios and coursework in 2026, so more past papers are not enough. See how independent thinking lifts your teen\'s grades.',
    date: '24 Aug 2026',
    readTime: '8 min read',
    author: 'Nimra Shahzada',
    featured: true,
  },
  {
    slug: 'igcse-vs-gcse-curriculum-differences-uae',
    image: '/images/blogs/igcse-vs-gcse-father-son-subject-list.webp',
    alt: 'Father and son reviewing GCSE subject choices list and study plans on laptop at home',
    category: 'Parent Guidance',
    title: 'IGCSE vs GCSE: Curriculum Differences UAE Parents Should Know',
    description: 'IGCSE vs GCSE explained for UAE parents: the curriculum, assessment and recognition differences, and how to pick the right fit for your child.',
    date: '21 Aug 2026',
    readTime: '9 min read',
    author: 'UAE Educationist',
  },
  {
    slug: 'why-igcse-biology-students-lose-marks-on-6-mark-questions',
    image: '/images/blogs/uae-parent-igcse-biology-6-mark-review.webp',
    alt: 'UAE parent and IGCSE Biology student reviewing a 6-mark answer against the mark scheme at home, Ustaad UAE.',
    category: 'Academic',
    title: 'Why IGCSE Biology Students Lose Marks on 6-Mark Questions',
    description: 'IGCSE Biology 6-mark questions cost students marks every year. This board-specific guide explains what Cambridge and Pearson mark schemes reward.',
    date: '17 Aug 2026',
    readTime: '6 min read',
    author: 'Biology Specialist',
  },
  {
    slug: 'read-uae-school-report-card',
    image: '/images/blogs/uae-school-report-card-parent-guide.webp',
    alt: 'UAE parent sitting at a home desk reading a school report card carefully',
    category: 'Parent Guidance',
    title: 'How to Read a UAE School Report Card Like an Education Counsellor',
    description: 'How to read past the grades and comments on a UAE report card to spot early academic shift indicators.',
    date: '10 Aug 2026',
    readTime: '8 min read',
    author: 'Education Counsellor',
    featured: true,
  },
  {
    slug: 'early-signs-chemistry-help-uae',
    image: '/images/blogs/chemistry_tutor_session.jpg',
    alt: 'Ustaad chemistry tutor working one-to-one with an IGCSE student in the UAE',
    category: 'Parent Guidance',
    title: 'Early Signs Your Child Needs Help in Chemistry',
    description: 'Six signs a chemistry gap is forming long before the formal report card reflects it.',
    date: '28 Jul 2026',
    readTime: '8 min read',
    author: 'Education Counsellor',
  },
  {
    slug: 'why-chemistry-fades-from-memory',
    image: '/images/blogs/uae-igcse-chemistry-student-drawing-structures.webp',
    alt: 'UAE chemistry student revising molecular structures at a desk before an IGCSE exam',
    category: 'Academic',
    title: 'Why Students Forget Chemistry So Quickly',
    description: 'Why chemistry fades from memory, and the visual, spaced habits that make formulas and bonding stick.',
    date: '20 Jul 2026',
    readTime: '9 min read',
    author: 'Chemistry Specialist',
  },
  {
    slug: 'physics-understanding-vs-marks',
    image: '/images/blogs/uae-physics-student-understanding-vs-marks.webp',
    alt: 'UAE physics student at home who understands the material but still receives low exam marks',
    category: 'Psychology of Learning',
    title: 'Your Child Understands Physics. So Why Are the Marks Still Low?',
    description: 'Why a child who understands physics still loses marks: retrieval, working memory, units, method marks and a 4-week plan.',
    date: '7 Jul 2026',
    readTime: '11 min read',
    author: 'Nimra Shahzada',
  },
  {
    slug: 'igcse-physics-formulas-exam',
    image: '/images/blogs/igcse-physics-student-revision-uae.webp',
    alt: 'IGCSE Physics student in the UAE revising formulas and free body diagrams at a home study desk',
    category: 'Academic',
    title: 'Why IGCSE Physics Formulas Stop Working in Exams',
    description: 'Students memorise every formula and still freeze. The fix is reading command words and drawing first.',
    date: '30 Jun 2026',
    readTime: '8 min read',
    author: 'Physics Teacher',
  },
  {
    slug: 'exam-panic-before-exams-uae',
    image: '/images/blogs/uae-teenager-exam-stress-quiet.webp',
    alt: 'UAE teenager studying at home showing quiet signs of exam stress before exam season',
    category: 'Psychology of Learning',
    title: '\u2018My Child Only Panics Right Before Exams\u2019',
    description: 'Why last-minute exam panic usually traces back to unaddressed conceptual gaps earlier in term.',
    date: '23 Jun 2026',
    readTime: '10 min read',
    author: 'Education Counsellor',
  },
  {
    slug: 'igcse-maths-revision-low-marks',
    image: '/images/blogs/igcse-maths-student-revision-uae.webp',
    alt: 'IGCSE maths student in the UAE revising past papers at a home study desk',
    category: 'Academic',
    title: 'Hours of Revision, Still Low Marks',
    description: 'Why hours of IGCSE maths revision don\u2019t turn into marks, and how active past-paper drills change the outcome.',
    date: '16 Jun 2026',
    readTime: '8 min read',
    author: 'Maths Specialist',
  },
];

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  'name': 'The Ustaad Blog | Study Skills, Learning & Parent Guidance UAE',
  'description': 'Articles from Ustaad\u2019s UAE tutors, academic mentors and counsellors on study skills, the psychology of learning, and knowing when your child needs support.',
  'url': 'https://ustaad.ae/blogs',
  'mainEntity': {
    '@type': 'ItemList',
    'itemListElement': BLOGS.map((blog, idx) => ({
      '@type': 'ListItem',
      'position': idx + 1,
      'url': `https://ustaad.ae/blogs/${blog.slug}`,
      'name': blog.title,
    })),
  },
};

export default function BlogsPage() {
  return (
    <Layout>
      <SEOHead
        title="Ustaad Blog | Study Skills, Learning & Parent Guidance UAE"
        description="Articles from Ustaad's UAE tutors, academic mentors and counsellors on study skills, the psychology of learning, and knowing when your child needs support."
        canonical="/blogs"
        schema={[
          localBusinessSchema,
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blogs' },
          ]),
          collectionSchema,
        ]}
      />

      {/* ─── HERO & STREAMS ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-gray-50/50 to-white pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-12 lg:pb-14">
        
        {/* Subtle Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-100/40 to-transparent rounded-full blur-[100px] -z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-emerald-50/40 to-transparent rounded-full blur-[100px] -z-10 pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Typography */}
          <div className="flex justify-center mb-4 sm:mb-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0f4a9b] text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase border border-slate-100 shadow-sm">
              <FileText className="w-3.5 h-3.5" />
              Ustaad Publications
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.1] mb-3 sm:mb-4 font-serif">
            <GradientHeadingText text="The Ustaad Blog" />
          </h1>

          <div className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10 font-medium">
            <p className="mb-2">Calm, practical guidance for UAE families, written or reviewed by teachers, mentors and counsellors who work with students here.</p>
            <p>Choose a stream to begin.</p>
          </div>

          {/* 3 White Elegant Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-start mb-12 sm:mb-16">
            
            {/* Card 1: Academic */}
            <a 
              href="/blogs/academic-exam-skills"
              className="group relative bg-white rounded-3xl p-8 border border-slate-100/80 shadow-[0_4px_24px_rgba(15,74,155,0.03)] hover:shadow-[0_12px_40px_rgba(15,74,155,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden"
            >
              <div className="absolute top-8 right-8 bg-slate-50 text-slate-500 text-[11px] font-extrabold px-3 py-1 rounded-full border border-slate-100 uppercase tracking-wide">
                {BLOGS.filter(b => b.category === 'Academic').length} Articles
              </div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#0088cc] to-[#005580] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-[#0088cc] mb-8 group-hover:bg-[#0088cc] group-hover:text-white transition-colors duration-300 shadow-sm">
                <BookOpen className="h-7 w-7" />
              </div>
              <h3 className="text-[22px] font-extrabold text-[#0a1f3d] mb-4 group-hover:text-[#0f4a9b] transition-colors font-serif">Subject & Exam Skills</h3>
              <p className="text-slate-500 leading-relaxed mb-10 flex-grow text-[15px]">
                Practical ways to revise smarter and turn understanding into marks, subject by subject.
              </p>
              <div className="flex items-center justify-between text-slate-400 group-hover:text-[#0088cc] transition-colors pt-4 border-t border-slate-50">
                <span className="text-sm font-semibold tracking-wide uppercase">Explore stream</span>
              </div>
            </a>

            {/* Card 2: Psychology */}
            <a 
              href="/blogs/psychology-of-learning"
              className="group relative bg-white rounded-3xl p-8 border border-slate-100/80 shadow-[0_4px_24px_rgba(139,92,246,0.03)] hover:shadow-[0_12px_40px_rgba(139,92,246,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden"
            >
              <div className="absolute top-8 right-8 bg-slate-50 text-slate-500 text-[11px] font-extrabold px-3 py-1 rounded-full border border-slate-100 uppercase tracking-wide">
                {BLOGS.filter(b => b.category === 'Psychology of Learning').length} Articles
              </div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#8b5cf6] to-[#5b21b6] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-[#8b5cf6] mb-8 group-hover:bg-[#8b5cf6] group-hover:text-white transition-colors duration-300 shadow-sm">
                <Brain className="h-7 w-7" />
              </div>
              <h3 className="text-[22px] font-extrabold text-[#0a1f3d] mb-4 group-hover:text-[#0f4a9b] transition-colors font-serif">The Psychology of Learning</h3>
              <p className="text-slate-500 leading-relaxed mb-10 flex-grow text-[15px]">
                Why capable students still underperform, and how memory, focus and nerves shape results.
              </p>
              <div className="flex items-center justify-between text-slate-400 group-hover:text-[#8b5cf6] transition-colors pt-4 border-t border-slate-50">
                <span className="text-sm font-semibold tracking-wide uppercase">Explore stream</span>
              </div>
            </a>

            {/* Card 3: Parent Guidance */}
            <a 
              href="/blogs/parent-guidance"
              className="group relative bg-white rounded-3xl p-8 border border-slate-100/80 shadow-[0_4px_24px_rgba(16,185,129,0.03)] hover:shadow-[0_12px_40px_rgba(16,185,129,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden"
            >
              <div className="absolute top-8 right-8 bg-slate-50 text-slate-500 text-[11px] font-extrabold px-3 py-1 rounded-full border border-slate-100 uppercase tracking-wide">
                {BLOGS.filter(b => b.category === 'Parent Guidance').length} Articles
              </div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#10b981] to-[#047857] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-[#10b981] mb-8 group-hover:bg-[#10b981] group-hover:text-white transition-colors duration-300 shadow-sm">
                <ShieldAlert className="h-7 w-7" />
              </div>
              <h3 className="text-[22px] font-extrabold text-[#0a1f3d] mb-4 group-hover:text-[#0f4a9b] transition-colors font-serif">Parent Guidance</h3>
              <p className="text-slate-500 leading-relaxed mb-10 flex-grow text-[15px]">
                Calm, clear help for spotting struggles early and knowing when to step in.
              </p>
              <div className="flex items-center justify-between text-slate-400 group-hover:text-[#10b981] transition-colors pt-4 border-t border-slate-50">
                <span className="text-sm font-semibold tracking-wide uppercase">Explore stream</span>
              </div>
            </a>

          </div>

          {/* Revision Companion Section */}
          <div className="relative bg-white rounded-3xl p-8 lg:p-12 border border-slate-100 shadow-[0_8px_30px_rgba(15,74,155,0.06)] text-start flex flex-col gap-8 overflow-hidden group">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#0f4a9b] rounded-full blur-[100px] opacity-[0.07] -z-0"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#d97706] rounded-full blur-[100px] opacity-[0.07] -z-0"></div>
            
            <div className="relative z-10">
              <h3 className="font-extrabold text-[#0a1f3d] text-2xl lg:text-3xl mb-4 flex items-center gap-3 font-serif">
                <Sparkles className="h-7 w-7 text-[#d97706]" /> How to use these articles as a revision companion
              </h3>
              <p className="text-slate-600 text-[17px] max-w-3xl leading-relaxed mb-10">
                Our writing is not meant to be read once and forgotten. Used well, each article becomes a simple tool you and your child can return to across the term.
              </p>
              
              <div className="grid md:grid-cols-3 gap-10 md:gap-8">
                <div className="flex flex-col gap-2 relative">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#0f4a9b] font-bold text-lg mb-3 shadow-sm border border-blue-100/50">1</div>
                  <h4 className="font-extrabold text-[#0a1f3d] text-lg font-serif">Read together, calmly</h4>
                  <p className="text-slate-600 text-[15px] leading-relaxed">Pick the stream that matches what you are seeing at home, and read it side by side.</p>
                </div>
                
                <div className="flex flex-col gap-2 relative">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-[#10b981] font-bold text-lg mb-3 shadow-sm border border-emerald-100/50">2</div>
                  <h4 className="font-extrabold text-[#0a1f3d] text-lg font-serif">Try one habit</h4>
                  <p className="text-slate-600 text-[15px] leading-relaxed">Each piece ends with a small, doable change. Choose one and give it a week.</p>
                </div>
                
                <div className="flex flex-col gap-2 relative">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-[#8b5cf6] font-bold text-lg mb-3 shadow-sm border border-purple-100/50">3</div>
                  <h4 className="font-extrabold text-[#0a1f3d] text-lg font-serif">Talk to a tutor if it persists</h4>
                  <p className="text-slate-600 text-[15px] leading-relaxed">If the same signs keep returning, a short conversation can turn guidance into a plan.</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>



      <FinalCTA
        title="Find the gaps holding your child back"
        subtitle="Every first lesson starts with 15 free minutes to pinpoint the gaps and agree where to focus next."
        button1Text="Book First Session"
        button2Text="Chat on WhatsApp"
        button2Href="https://wa.me/971561249005?text=Hi%20Ustaad%2C%20I%27d%20like%20to%20book%20a%20session%20to%20discuss%20my%20child%27s%20learning%20gaps."
      />
    </Layout>
  );
}
