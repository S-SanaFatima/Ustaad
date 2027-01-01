// Central Route Registry & SEO Configuration
// This is the single source of truth for all routes.
// Build tools auto-generate entry-server.tsx, prerender.mjs, and sitemap.xml from this file.

export interface RouteConfig {
  path: string;
  component: string; // Component import name
  seo: {
    title: string;
    description: string;
    priority?: number; // Sitemap priority (0.0 - 1.0)
    changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
    lastmod?: string;
    noindex?: boolean;
  };
  breadcrumbs?: Array<{ name: string; url: string }>;
}

export const ROUTES: RouteConfig[] = [
  // Core Pages
  {
    path: '/',
    component: 'App',
    seo: {
      title: 'Ustaad | Private Online Tutors in UAE | IGCSE, A-Level, IB',
      description: 'Online tuition in the UAE with private 1-to-1 tutors for IGCSE, GCSE, A-Level, IB and AP, matched to your exam board. Free 15-min orientation.',
      priority: 1.0,
      changefreq: 'weekly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }]
  },
  {
    path: '/about',
    component: 'AboutPage',
    seo: {
      title: 'About Ustaad | Private Tutoring UAE Since 2015',
      description: "Learn about Ustaad — UAE's trusted private tutoring service since 2015. Over 2,500 students supported across Dubai, Abu Dhabi, Sharjah and all Emirates. Expert 1-to-1 tutors.",
      priority: 0.8,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'About', url: '/about' }]
  },
  {
    path: '/contact',
    component: 'ContactPage',
    seo: {
      title: 'Contact Ustaad | Book First Session UAE | Ustaad',
      description: 'Get in touch with Ustaad to book your first tutoring session. Reach us by phone or WhatsApp across Dubai, Abu Dhabi & all UAE emirates.',
      priority: 0.8,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact' }]
  },
  {
    path: '/tutors',
    component: 'TutorsPage',
    seo: {
      title: 'Our Tutors | Expert Private Tutors UAE — Ustaad',
      description: "Meet Ustaad's expert private tutors in UAE. Curriculum-specialist educators for IGCSE, A-Level, IB, and American curriculum. Trusted by 2,500+ families across Dubai & Abu Dhabi.",
      priority: 0.8,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Tutors', url: '/tutors' }]
  },
  {
    path: '/tutors/tabraiz-khan',
    component: 'TutorProfilePage',
    seo: {
      title: 'Tabraiz Khan: Maths, Physics & Stats Tutor Dubai | Ustaad',
      description: 'Tabraiz Khan teaches Maths, Physics and Statistics at Ustaad: Cambridge certified, 9 years across IGCSE, GCSE, A-Level and IB. Book a first session.',
      priority: 0.8,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Tutors', url: '/tutors' }, { name: 'Tabraiz Khan', url: '/tutors/tabraiz-khan' }]
  },
  {
    path: '/tutors/fahad-khan',
    component: 'TutorProfilePage',
    seo: {
      title: 'Fahad Khan · Maths Tutor Dubai & UAE | Ustaad',
      description: 'Fahad Khan is a specialized Maths tutor at Ustaad with 10+ years experience teaching IGCSE, GCSE and A-Level. Book your first lesson today.',
      priority: 0.8,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Tutors', url: '/tutors' }, { name: 'Fahad Khan', url: '/tutors/fahad-khan' }]
  },
  {
    path: '/subjects',
    component: 'SubjectsPage',
    seo: {
      title: 'Subjects | Private Tutoring for All Subjects UAE — Ustaad',
      description: 'Private 1-to-1 subject tutors in the UAE for IGCSE, A-Level, IB and AP: Maths, Sciences, English and Commerce. Free 15-min orientation.',
      priority: 0.8,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }]
  },
  {
    path: '/how-it-works',
    component: 'HowItWorksPage',
    seo: {
      title: 'How It Works | Ustaad Private Tutoring Process UAE',
      description: "Discover how Ustaad's 1-to-1 private tutoring works. Diagnostic assessment, personalised plan, curriculum-aligned sessions, and tracked progress. Book your first session today.",
      priority: 0.7,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'How It Works', url: '/how-it-works' }]
  },

  // Curriculum Overview
  {
    path: '/curriculum',
    component: 'CurriculumPage',
    seo: {
      title: 'Curriculum Tutoring UAE | British, IB & American | Ustaad',
      description: 'How Ustaad works: a short diagnostic, a tutor matched to your child\'s board, and progress shared as lessons go. It begins with a 15-minute orientation.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Curriculum', url: '/curriculum' }]
  },

  // British Curriculum
  {
    path: '/british-curriculum',
    component: 'BritishCurriculumPage',
    seo: {
      title: 'British Curriculum Tutors UAE | IGCSE & A-Level | Ustaad',
      description: 'Expert private tutoring for the British curriculum in Dubai & UAE. IGCSE, GCSE, A-Level across all subjects. Cambridge, Edexcel, AQA aligned. Book your first session.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-10-12'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Curriculum', url: '/curriculum' }, { name: 'British Curriculum', url: '/british-curriculum' }]
  },
  {
    path: '/igcse',
    component: 'IGCSEPage',
    seo: {
      title: 'IGCSE Tutors & Tuition UAE | Cambridge & Edexcel | Ustaad',
      description: 'Years 9 to 11 decide the IGCSE grades that shape sixth form. Cambridge and Edexcel tuition in maths, sciences, English and business, taught online.',
      priority: 0.95,
      changefreq: 'monthly',
      lastmod: '2026-11-11'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Curriculum', url: '/curriculum' }, { name: 'IGCSE', url: '/igcse' }]
  },
  {
    path: '/gcse',
    component: 'GCSEPage',
    seo: {
      title: 'GCSE Tutors UAE | AQA, OCR & Pearson Edexcel | Ustaad',
      description: 'Expert private GCSE tutoring in Dubai, Abu Dhabi & UAE. All GCSE subjects covered. 1-to-1 sessions aligned to AQA, Edexcel, Cambridge. Book your first session today.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Curriculum', url: '/curriculum' }, { name: 'GCSE', url: '/gcse' }]
  },
  {
    path: '/a-level',
    component: 'ALevelPage',
    seo: {
      title: 'A-Level Tutors UAE | Cambridge, Edexcel, AQA & OCR | Ustaad',
      description: 'A-Level is where predicted grades start shaping UCAS offers. One-to-one AS and A-Level support in every emirate, on Cambridge, Edexcel, AQA or OCR.',
      priority: 0.95,
      changefreq: 'monthly',
      lastmod: '2026-12-28'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Curriculum', url: '/curriculum' }, { name: 'A-Level', url: '/a-level' }]
  },

  // IB Curriculum
  {
    path: '/ib-curriculum',
    component: 'IBCurriculumPage',
    seo: {
      title: 'IB Curriculum Tutors UAE | IB MYP & Diploma | Ustaad',
      description: 'Expert private IB tutoring in Dubai & Abu Dhabi. IB MYP and DP SL/HL subjects with IB-specialist tutors. Proven grade results. Book your first session.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Curriculum', url: '/curriculum' }, { name: 'IB Curriculum', url: '/ib-curriculum' }]
  },
  {
    path: '/myp',
    component: 'MYPPage',
    seo: {
      title: 'MYP Tutors UAE | IB Middle Years Programme | Ustaad',
      description: 'IB MYP tutoring for Years 1 to 5 in the UAE. We decode criteria A to D, so your child knows what each task is marked on before it is handed in.',
      priority: 0.85,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Curriculum', url: '/curriculum' }, { name: 'IB', url: '/ib-curriculum' }, { name: 'MYP', url: '/myp' }]
  },
  {
    path: '/dp-sl',
    component: 'DPSLPage',
    seo: {
      title: 'DP Standard Level Tutors UAE | IB SL Tutoring | Ustaad',
      description: 'Expert private IB DP SL tutoring in Dubai & Abu Dhabi. All IB Diploma Standard Level subjects with specialist 1-to-1 tutors. Book your first session.',
      priority: 0.85,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'IB', url: '/ib-curriculum' }, { name: 'DP SL', url: '/dp-sl' }]
  },
  {
    path: '/dp-hl',
    component: 'DPHLPage',
    seo: {
      title: 'DP Higher Level Tutors UAE | IB HL Tutoring | Ustaad',
      description: 'Expert private IB DP HL tutoring in Dubai & Abu Dhabi. Depth, rigor, and top scores for all IB Diploma Higher Level subjects. Book your first session.',
      priority: 0.85,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'IB', url: '/ib-curriculum' }, { name: 'DP HL', url: '/dp-hl' }]
  },

  // American Curriculum
  {
    path: '/american-curriculum',
    component: 'AmericanCurriculumPage',
    seo: {
      title: 'American Curriculum Tutors UAE | K-12 & AP | Ustaad',
      description: 'American Curriculum tutoring in the UAE from Grade 6 to AP, planned around course standards, GPA goals and the rhythm of your child\'s school year.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Curriculum', url: '/curriculum' }, { name: 'American Curriculum', url: '/american-curriculum' }]
  },
  {
    path: '/ap',
    component: 'APPage',
    seo: {
      title: 'AP Tutoring in Dubai & Abu Dhabi | AP Exam Prep | Ustaad',
      description: 'AP exams arrive in May, but the groundwork starts in autumn. Tutors for AP Statistics, Physics, Chemistry, Biology and Economics, online in the UAE.',
      priority: 0.85,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Curriculum', url: '/curriculum' }, { name: 'AP', url: '/ap' }]
  },
  {
    path: '/middle-school',
    component: 'MiddleSchoolPage',
    seo: {
      title: 'Middle School Tutors UAE | Grades 6–8 Tutoring | Ustaad',
      description: 'Expert private middle school tutoring in Dubai & Abu Dhabi. Grades 6–8 all subjects. Build strong foundations before IGCSE & High School.',
      priority: 0.8,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Middle School', url: '/middle-school' }]
  },
  {
    path: '/high-school',
    component: 'HighSchoolPage',
    seo: {
      title: 'High School Tutors UAE | Grades 9–12 Tutoring | Ustaad',
      description: 'Expert private high school tutoring in Dubai & Abu Dhabi. Grades 9–12, AP & SAT prep. Build exam confidence and achieve top grades.',
      priority: 0.8,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'High School', url: '/high-school' }]
  },

  // Subject Pages
  {
    path: '/maths',
    component: 'MathsPage',
    seo: {
      title: 'Online Math Tutor UAE | 1-to-1 IGCSE, A-Level, IB & AP Maths',
      description: 'Hire an online maths tutor for IGCSE, GCSE, A-Level, IB or AP. 1-to-1 lessons matched to your exam board. Book a free 15-min orientation today.',
      priority: 0.95,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }, { name: 'Mathematics', url: '/maths' }]
  },
  {
    path: '/physics',
    component: 'PhysicsPage',
    seo: {
      title: 'Physics Tutor UAE | Online IGCSE, A-Level, IB & AP | Ustaad',
      description: 'Physics marks slip on units, graphs and six-mark explanations. Live help for UAE students sitting GCSE, IGCSE, AP, IB or A-Level papers.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }, { name: 'Physics', url: '/physics' }]
  },
  {
    path: '/chemistry',
    component: 'ChemistryPage',
    seo: {
      title: 'Chemistry Tuition UAE | IGCSE, A-Level, IB & AP | Ustaad',
      description: 'Moles, bonding and organic mechanisms, explained until they stick. Chemistry tutoring for IGCSE, AP, A-Level and IB SL/HL, wherever in the UAE you study.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }, { name: 'Chemistry', url: '/chemistry' }]
  },
  {
    path: '/biology',
    component: 'BiologyPage',
    seo: {
      title: 'Biology Tutors UAE | IGCSE, A-Level, IB Biology — Ustaad',
      description: 'Biology rewards exact wording. We help students across the Emirates, from IGCSE through to IB and AP, turn what they already know into full-mark answers.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }, { name: 'Biology', url: '/biology' }]
  },
  {
    path: '/english',
    component: 'EnglishPage',
    seo: {
      title: 'English Tutor UAE | British English, IGCSE & IB | Ustaad',
      description: 'Online 1-to-1 English tutor for British-curriculum IGCSE, GCSE and A-Level, plus IB and AP English, Language and Literature, across the UAE.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }, { name: 'English', url: '/english' }]
  },
  {
    path: '/economics',
    component: 'EconomicsPage',
    seo: {
      title: 'Economics Tutors UAE | IGCSE, A-Level, IB Economics — Ustaad',
      description: 'Economics marks come from diagrams and evaluation, not definitions. Essay and data-response coaching for IB SL/HL, A-Level and IGCSE students.',
      priority: 0.85,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }, { name: 'Economics', url: '/economics' }]
  },
  {
    path: '/business',
    component: 'BusinessPage',
    seo: {
      title: 'Business Studies Tutors UAE | IGCSE, A-Level & IB | Ustaad',
      description: 'Case studies, ratio calculations and evaluation for IB Business Management, A-Level and IGCSE, with feedback written against each board\'s levels.',
      priority: 0.85,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }, { name: 'Business', url: '/business' }]
  },
  {
    path: '/accounting',
    component: 'AccountingPage',
    seo: {
      title: 'Accounting Tutor Dubai & UAE | IGCSE & A-Level | Ustaad',
      description: 'Online accounting tutor for IGCSE and A-Level students in Dubai, Abu Dhabi and across the UAE: double-entry, final accounts and ratio analysis.',
      priority: 0.8,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }, { name: 'Accounting', url: '/accounting' }]
  },
  {
    path: '/finance',
    component: 'FinancePage',
    seo: {
      title: 'Finance Tutor UAE | A-Level, IB & University | Ustaad',
      description: 'Online 1-to-1 finance tutor for students in Dubai, Abu Dhabi and across the UAE: A-Level, IB and university finance. Free 15-min orientation.',
      priority: 0.8,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }, { name: 'Finance', url: '/finance' }]
  },
  {
    path: '/statistics',
    component: 'StatisticsPage',
    seo: {
      title: 'Statistics Tutors UAE | IGCSE, A-Level & IB | Ustaad',
      description: 'Hypothesis tests, distributions and calculator method for A-Level Maths, IB Maths AI and AP Statistics, worked through slowly until each step is clear.',
      priority: 0.8,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }, { name: 'Statistics', url: '/statistics' }]
  },
  {
    path: '/engineering',
    component: 'EngineeringPage',
    seo: {
      title: 'Engineering Tutor UAE | Online A-Level & BTEC | Ustaad',
      description: 'Online 1-to-1 engineering tutor for A-Level and BTEC students across the UAE: mechanical, electrical and electronic, civil, maths and CAD.',
      priority: 0.8,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }, { name: 'Engineering', url: '/engineering' }]
  },
  {
    path: '/sciences',
    component: 'SciencesPage',
    seo: {
      title: 'Sciences Tutors UAE | Physics, Chemistry & Biology — Ustaad',
      description: 'Expert private sciences tutoring in Dubai, Abu Dhabi & UAE. Physics, Chemistry, and Biology for IGCSE, GCSE, A-Level, and IB. Book your first session.',
      priority: 0.85,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Subjects', url: '/subjects' }, { name: 'Sciences', url: '/sciences' }]
  },

  // Other Pages
  {
    path: '/exam-preparation',
    component: 'ExamPreparationPage',
    seo: {
      title: 'Exam Preparation Tutors UAE | IGCSE, A-Level, IB | Ustaad',
      description: 'Intensive exam preparation tutoring in Dubai & Abu Dhabi. IGCSE, A-Level, IB & AP exam revision. Past papers, mark schemes & technique.',
      priority: 0.85,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Exam Preparation', url: '/exam-preparation' }]
  },

  // Blog
  {
    path: '/blogs',
    component: 'BlogsPage',
    seo: {
      title: 'Ustaad Blog | Study Skills, Learning & Parent Guidance UAE',
      description: 'Practical, honest advice for UAE parents and students. We cover IGCSE, A-Level, and IB study strategies, memory habits, and when to seek tutoring help.',
      priority: 0.9,
      changefreq: 'weekly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }]
  },
  {
    path: '/blogs/academic-exam-skills',
    component: 'AcademicBlogsPage',
    seo: {
      title: 'Academic & Exam Skills | Ustaad Blog',
      description: 'Understanding a topic at home and producing it under exam pressure are two different skills. The articles in this stream look at what happens in between.',
      priority: 0.9,
      changefreq: 'weekly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' }]
  },
  {
    path: '/blogs/psychology-of-learning',
    component: 'PsychologyBlogsPage',
    seo: {
      title: 'Psychology of Learning | Ustaad Blog',
      description: 'Why capable students still underperform, and how memory, focus and nerves shape results.',
      priority: 0.9,
      changefreq: 'weekly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' }]
  },
  {
    path: '/blogs/parent-guidance',
    component: 'ParentGuidanceBlogsPage',
    seo: {
      title: 'Parent Guidance | Ustaad Blog',
      description: 'Calm, clear help for spotting struggles early and knowing when to step in.',
      priority: 0.9,
      changefreq: 'weekly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Parent Guidance', url: '/blogs/parent-guidance' }]
  },
  {
    path: '/blogs/why-igcse-biology-students-lose-marks-on-6-mark-questions',
    component: 'IGCSEBiology6MarkBlog',
    seo: {
      title: 'Why IGCSE Biology Students Lose Marks on 6-Mark Questions',
      description: 'IGCSE Biology 6-mark questions cost students marks every year. This board-specific guide explains what Cambridge and Pearson mark schemes reward.',
      priority: 0.7,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'IGCSE Biology 6-Mark Questions', url: '/blogs/why-igcse-biology-students-lose-marks-on-6-mark-questions' }]
  },
  {
    path: '/blogs/igcse-maths-revision-low-marks',
    component: 'IGCSEMathsLowMarksBlog',
    seo: {
      title: 'Why IGCSE Maths Students Suffer Low Marks | Ustaad',
      description: 'Why do IGCSE students forget maths in exams despite studying hard? A closer look at what is really happening, and what actually helps.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'IGCSE Maths Revision', url: '/blogs/igcse-maths-revision-low-marks' }]
  },
  {
    path: '/blogs/silly-mistakes-maths-exams',
    component: 'SillyMistakesMathsExamsBlog',
    seo: {
      title: 'Silly Mistakes in Maths Exams: How to Catch Them | Ustaad',
      description: 'Why do silly mistakes in maths exams happen? A maths tutor shows how to find the first wrong step and use a 3-minute check to verify your answers.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' }, { name: 'Silly Mistakes in Maths Exams', url: '/blogs/silly-mistakes-maths-exams' }]
  },
  {
    path: '/blogs/exam-panic-before-exams-uae',
    component: 'ExamPanicBlog',
    seo: {
      title: '"My Child Only Panics Right Before Exams": What UAE Parents Often Notice Too Late | Ustaad',
      description: 'Exam panic builds quietly across the term. Discover early signs in homework and mocks long before parents notice them as exam stress.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Exam Panic UAE', url: '/blogs/exam-panic-before-exams-uae' }]
  },
  {
    path: '/blogs/exam-stamina-uae-students',
    component: 'ExamStaminaBlog',
    seo: {
      title: "Exam Stamina: Why Your Child Can't Sit a Full Paper | Ustaad",
      description: 'Your child revises for hours but fades halfway through a paper. Exam stamina is the missing skill, and here is how to build it before exams start.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-18'
    },
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blogs' },
      { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' },
      { name: 'Exam Stamina', url: '/blogs/exam-stamina-uae-students' },
    ]
  },
  {
    path: '/blogs/uae-exams-return-students-never-sat-one',
    component: 'UAEExamsReturnBlog',
    seo: {
      title: 'UAE Exams Are Back: What Changes for Your Child | Ustaad',
      description: 'UAE exams are returning after a year of portfolio grading. Here is what changes for students who have never sat a real paper, and how parents can help.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-09-03'
    },
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blogs' },
      { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' },
      { name: 'UAE Exams Return', url: '/blogs/uae-exams-return-students-never-sat-one' },
    ]
  },
  {
    path: '/blogs/igcse-vs-gcse-curriculum-differences-uae',
    component: 'IGCSEvsGCSEBlog',
    seo: {
      title: 'IGCSE vs GCSE: Key Differences for UAE Parents | Ustaad',
      description: 'IGCSE vs GCSE explained for UAE parents: the curriculum, assessment and recognition differences, and how to pick the right fit for your child.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-09'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'IGCSE vs GCSE', url: '/blogs/igcse-vs-gcse-curriculum-differences-uae' }]
  },
  {
    path: '/blogs/a-level-tutoring-uae-independent-thinking',
    component: 'ALevelIndependentThinkingBlog',
    seo: {
      title: 'A-Level Tutoring in the UAE & Independent Thinking | Ustaad',
      description: 'UAE A-Level exams move to portfolios and coursework in 2026, so more past papers are not enough. See how independent thinking lifts your teen\'s grades.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-07'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' }, { name: 'A-Level Independent Thinking', url: '/blogs/a-level-tutoring-uae-independent-thinking' }]
  },
  {
    path: '/blogs/igcse-preparation-past-papers-final-step',
    component: 'IGCSEPreparationPastPapersBlog',
    seo: {
      title: 'IGCSE Preparation: Past Papers Are the Final Step | Ustaad',
      description: 'IGCSE preparation is like building a house. See why past papers are the roof, not the foundation, and how to prepare in the right order to lift grades.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-08-27'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic', url: '/blogs/academic-exam-skills' }, { name: 'IGCSE Past Papers', url: '/blogs/igcse-preparation-past-papers-final-step' }]
  },
  {
    path: '/blogs/gcse-revision-tips-uae-parents',
    component: 'GCSERevisionTipsParentsBlog',
    seo: {
      title: 'GCSE & IGCSE Revision Tips for UAE Parents | Ustaad',
      description: 'Practical GCSE and IGCSE revision tips for UAE parents: the study skills that actually raise grades, and how to support your child without taking over.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-08-31'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Parent Guidance', url: '/blogs/parent-guidance' }, { name: 'GCSE Revision Tips', url: '/blogs/gcse-revision-tips-uae-parents' }]
  },
  {
    path: '/blogs/mock-exams-uae-not-what-they-were',
    component: 'MockExamsUAEBlog',
    seo: {
      title: 'Mock Exams UAE: Why They Count More Than Before | Ustaad',
      description: "UAE mock exams now shape predicted grades and school records, not just practice. Here's what changed and how parents should read the results.",
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-09-14'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic', url: '/blogs/academic-exam-skills' }, { name: 'Mock Exams UAE', url: '/blogs/mock-exams-uae-not-what-they-were' }]
  },
  {
    path: '/blogs/what-does-gradient-mean-maths-physics',
    component: 'WhatDoesGradientMeanBlog',
    seo: {
      title: "Gradient Meaning in Maths & Physics: Formula, Units, Graphs",
      description: "Gradient = change in y ÷ change in x. See what it means on distance-time (speed) and velocity-time (acceleration) graphs, plus the mistake that costs marks.",
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-03'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic', url: '/blogs/academic-exam-skills' }, { name: 'What Does the Gradient Mean', url: '/blogs/what-does-gradient-mean-maths-physics' }]
  },
  {
    path: '/blogs/command-words-igcse-a-level-exams',
    component: 'CommandWordsBlog',
    seo: {
      title: 'Command Words in IGCSE and A-Level Exams: A Guide | Ustaad',
      description: 'Your child knows the content but loses marks anyway. The reason is usually command words. Here is how to read them and answer exactly what the examiner wants.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-09-25'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' }, { name: 'Command Words in Exams', url: '/blogs/command-words-igcse-a-level-exams' }]
  },
  {
    path: '/blogs/sleep-and-memory-why-all-nighters-backfire',
    component: 'SleepAndMemoryBlog',
    seo: {
      title: 'Sleep and Memory: Why All-Nighters Fail Students | Ustaad',
      description: 'Does sleep matter more than extra revision? Learn how sleep builds memory, why all-nighters backfire, and how UAE students can plan revision around sleep.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-07'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' }, { name: 'Sleep and Memory', url: '/blogs/sleep-and-memory-why-all-nighters-backfire' }]
  },
  {
    path: '/blogs/parent-teacher-meeting-questions-uae',
    component: 'ParentTeacherMeetingBlog',
    seo: {
      title: 'Parent-Teacher Meeting Questions for UAE Parents | Ustaad',
      description: 'Preparing for a parent-teacher meeting? Questions to ask about predicted grades, mocks and progress for IGCSE and A-Level students in the UAE.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-10-16'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Parent Guidance', url: '/blogs/parent-guidance' }, { name: 'Parent-Teacher Meetings', url: '/blogs/parent-teacher-meeting-questions-uae' }]
  },
  {
    path: '/blog/parent-teacher-meeting-questions-uae',
    component: 'ParentTeacherMeetingBlog',
    seo: {
      title: 'Parent-Teacher Meeting Questions for UAE Parents | Ustaad',
      description: 'Preparing for a parent-teacher meeting? Questions to ask about predicted grades, mocks and progress for IGCSE and A-Level students in the UAE.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-10-16'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Parent Guidance', url: '/blogs/parent-guidance' }, { name: 'Parent-Teacher Meetings', url: '/blogs/parent-teacher-meeting-questions-uae' }]
  },


  // City landings
  {
    path: '/maths-tutor-abu-dhabi',
    component: 'MathematicsLanding',
    seo: {
      title: "Maths Tutor Abu Dhabi | Online 1-to-1 IGCSE, A-Level & IB",
      description: "Hire an online maths tutor in Abu Dhabi for IGCSE, A-Level, IB AA/AI or AP. 1-to-1 lessons that follow your child's exam board. Free 15-min orientation.",
      priority: 0.90,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Maths Tutor Abu Dhabi', url: '/maths-tutor-abu-dhabi' }]
  },
  {
    path: '/physics-tutor-abu-dhabi',
    component: 'PhysicsLanding',
    seo: {
      title: "Physics Tutor Abu Dhabi | Online IGCSE, A-Level & IB Physics",
      description: "Physics tutor in Abu Dhabi for Cambridge 0625, Edexcel 4PH1, A-Level 9702, IB and AP: online 1-to-1 lessons matched to your school. Free 15-min orientation.",
      priority: 0.90,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Physics', url: '/physics' }, { name: 'Physics Tutor Abu Dhabi', url: '/physics-tutor-abu-dhabi' }]
  },
  {
    path: '/chemistry-tutor-abu-dhabi',
    component: 'ChemistryLandingPage',
    seo: {
      title: "Chemistry Tutor Abu Dhabi | Online IGCSE, A-Level & IB",
      description: "Chemistry tutor in Abu Dhabi for IGCSE, A-Level, IB and AP: online 1-to-1 lessons for moles, organic mechanisms and past papers. Free 15-min orientation.",
      priority: 0.90,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Chemistry Tutor Abu Dhabi', url: '/chemistry-tutor-abu-dhabi' }]
  },
  {
    path: '/biology-tutor-abu-dhabi',
    component: 'BiologyTutorAbuDhabiPage',
    seo: {
      title: "Biology Tutor Abu Dhabi | Online IGCSE, A-Level & IB Biology",
      description: "Biology tutor in Abu Dhabi for IGCSE, A-Level and IB: online 1-to-1 biology lessons for genetics, six-mark answers and the IA. Free 15-min orientation.",
      priority: 0.90,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Biology Tutors in Abu Dhabi', url: '/biology-tutor-abu-dhabi' }]
  },
  {
    path: '/ib-tutor-abu-dhabi',
    component: 'IBTutorAbuDhabiPage',
    seo: {
      title: "IB Tutor Abu Dhabi | Online IBDP & MYP Tuition, SL & HL",
      description: "IB tutor in Abu Dhabi for MYP and DP SL and HL: online 1-to-1 IB tuition in Maths AA/AI, Physics and more, with IA support. Free 15-min orientation.",
      priority: 0.90,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'IB Curriculum', url: '/ib-curriculum' }, { name: 'IB Tutor Abu Dhabi', url: '/ib-tutor-abu-dhabi' }]
  },
  {
    path: '/igcse-tutor-abu-dhabi',
    component: 'IGCSETutorLanding',
    seo: {
      title: "IGCSE Tutor Abu Dhabi | Online Cambridge & Edexcel IGCSE",
      description: "IGCSE tutor in Abu Dhabi for Maths, Sciences and English: online 1-to-1 IGCSE tuition on Cambridge, Edexcel and OxfordAQA. Free 15-min orientation.",
      priority: 0.90,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'IGCSE Tutor Abu Dhabi', url: '/igcse-tutor-abu-dhabi' }]
  },
  {
    path: '/gcse-tutor-abu-dhabi',
    component: 'GCSETutorLanding',
    seo: {
      title: "GCSE Tutor Abu Dhabi | Online GCSE Tuition AQA, OCR, Edexcel",
      description: "GCSE tutor in Abu Dhabi for Maths, English and Science: online 1-to-1 GCSE tuition on AQA, OCR and Edexcel, Foundation or Higher. Free 15-min orientation.",
      priority: 0.90,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'GCSE Tutor Abu Dhabi', url: '/gcse-tutor-abu-dhabi' }]
  },
  {
    path: '/gcse-tutor-dubai',
    component: 'GCSETutorDubaiLanding',
    seo: {
      title: "GCSE Tutors in Dubai | Online 1-to-1 AQA, Edexcel & OCR",
      description: "GCSE tutors in Dubai for Maths, English and Science: online 1-to-1 GCSE tuition on AQA, Edexcel and OCR, with recorded lessons. Free 15-min orientation.",
      priority: 0.90,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'GCSE', url: '/gcse' }, { name: 'GCSE Tutor Dubai', url: '/gcse-tutor-dubai' }]
  },
  {
    path: '/igcse-tutor-dubai',
    component: 'IgcseTutorDubaiLanding',
    seo: {
      title: "IGCSE Tutors in Dubai | Online IGCSE Tuition 1-to-1 | Ustaad",
      description: "IGCSE tutors in Dubai for Maths, Sciences and English: online 1-to-1 IGCSE tuition on Cambridge and Edexcel, matched to your school. Free 15-min orientation.",
      priority: 0.90,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'IGCSE', url: '/igcse' }, { name: 'IGCSE Tutor Dubai', url: '/igcse-tutor-dubai' }]
  },
  {
    path: '/maths-tutor-dubai',
    component: 'MathsTutorDubaiLanding',
    seo: {
      title: "Math Tutor Dubai | Online 1-to-1 GCSE, IGCSE & A-Level Maths",
      description: "Book an online math tutor in Dubai for GCSE, IGCSE, A-Level or IB. 1-to-1 lessons on AQA, Edexcel, OCR or Cambridge papers. Free 15-min orientation.",
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-11-30'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Maths', url: '/maths' }, { name: 'Maths Tutor Dubai', url: '/maths-tutor-dubai' }]
  },
  {
    path: '/physics-tutor-dubai',
    component: 'PhysicsTutorDubaiPage',
    seo: {
      title: "Physics Tutor Dubai | Online IGCSE, A-Level & IB Physics",
      description: "Physics tutor in Dubai for IGCSE, GCSE, A-Level and IB: online 1-to-1 lessons, from calculations and practicals to the IA. Free 15-min orientation.",
      priority: 0.90,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Physics', url: '/physics' }, { name: 'Physics Tutor Dubai', url: '/physics-tutor-dubai' }]
  },
  {
    path: '/chemistry-tutor-dubai',
    component: 'ChemistryTutorDubaiPage',
    seo: {
      title: "Chemistry Tutor Dubai | Online IB, A-Level & IGCSE Chemistry",
      description: "Chemistry tutor in Dubai for IB, A-Level, IGCSE and GCSE: online 1-to-1 lessons that fix moles, calculations and practical questions. Free 15-min orientation.",
      keywords: 'chemistry tutor Dubai, IGCSE chemistry tutor Dubai, GCSE chemistry tutor Dubai, A-Level chemistry tutor Dubai, IB chemistry tutor Dubai, online chemistry tuition Dubai, private chemistry tutor UAE',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-11-30'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Chemistry', url: '/chemistry' }, { name: 'Chemistry Tutor Dubai', url: '/chemistry-tutor-dubai' }]
  },
  {
    path: '/biology-tutor-dubai',
    component: 'BiologyTutorDubaiPage',
    seo: {
      title: "Biology Tutor Dubai | Online IGCSE, A-Level & IB Biology",
      description: "Biology tutor in Dubai for IGCSE, A-Level and IB: online 1-to-1 biology tuition for six-mark answers, practicals and the IA. Free 15-min orientation.",
      keywords: 'biology tutor Dubai, IB Biology tutor Dubai, IGCSE Biology tutor Dubai, A-Level Biology tutor Dubai, private Biology tutor Dubai, online Biology tutor UAE, IB Biology HL tutor, Biology IA help Dubai, Biology tuition Dubai, best Biology tutor in Dubai',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-12-07'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Biology', url: '/biology' }, { name: 'Biology Tutor Dubai', url: '/biology-tutor-dubai' }]
  },
  {
    path: '/a-level-tutor-dubai',
    component: 'ALevelTutorDubaiPage',
    seo: {
      title: "A-Level Tutors in Dubai | Online A-Level Tuition | Ustaad",
      description: "A-Level tutors in Dubai for Maths, sciences and Economics: online 1-to-1 A-Level tuition on Cambridge, Edexcel or AQA. Free 15-min orientation.",
      keywords: 'A-Level tutor Dubai, A level tutoring Dubai, Cambridge A level tutor Dubai, Edexcel A level tutor Dubai, online A Level tuition Dubai, A Level maths physics chemistry tutor UAE',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-11-30'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'A-Level', url: '/a-level' }, { name: 'A-Level Tutor Dubai', url: '/a-level-tutor-dubai' }]
  },
  {
    path: '/ib-tutor-dubai',
    component: 'IBTutorDubaiPage',
    seo: {
      title: "IB Tutors in Dubai | Online IBDP & MYP Tutoring, SL & HL",
      description: "IB tutors in Dubai for DP SL and HL and the MYP: online 1-to-1 IB tutoring with help on the IA, Extended Essay and Paper 1 timing. Free 15-min orientation.",
      keywords: 'IB tutor Dubai, IB DP tutor Dubai, private IB tutor Dubai, online IB tutor UAE, IB Maths tutor Dubai, IB Physics tutor Dubai, IB Chemistry tutor Dubai, IB Biology tutor Dubai, IB Economics tutor Dubai, IB IA help Dubai, IB Extended Essay help, MYP tutor Dubai, IB HL / SL tutor',
      priority: 0.95,
      changefreq: 'weekly',
      lastmod: '2026-12-07'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'IB Curriculum', url: '/ib-curriculum' }, { name: 'IB Tutor Dubai', url: '/ib-tutor-dubai' }]
  },
  {
    path: '/a-level-tutor-abu-dhabi',
    component: 'ALevelTutorLanding',
    seo: {
      title: "Online A-Level Tutor Abu Dhabi: Cambridge & Edexcel | Ustaad",
      description: "A-Level tutor in Abu Dhabi for Years 12 and 13: live online 1-to-1 A-Level tuition on Cambridge, Edexcel, OxfordAQA and OCR. Free 15-min orientation.",
      priority: 0.90,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'A-Level Tutor Abu Dhabi', url: '/a-level-tutor-abu-dhabi' }]
  },
  {
    path: '/a-level-tutor-al-ain',
    component: 'ALevelTutorAlAinPage',
    seo: {
      title: "A-Level Tutor Al Ain | Online Year 12 & 13 Tuition | Ustaad",
      description: "A-Level tutor in Al Ain: online 1-to-1 tuition for Years 12 and 13 on Cambridge, Edexcel or OxfordAQA, with no drive to Abu Dhabi. Free 15-min orientation.",
      keywords: 'A-Level tutor Al Ain, A Level tutoring Al Ain, online A Level tuition Al Ain, Cambridge A Level tutor Al Ain, Edexcel A Level tutor Al Ain, A Level maths tutor Al Ain, A Level physics tutor Al Ain, A Level chemistry tutor Al Ain, private tutor Al Ain British curriculum, Al Ain sixth form tuition',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-11-30'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'A-Level', url: '/a-level' }, { name: 'A-Level Tutor Al Ain', url: '/a-level-tutor-al-ain' }]
  },
  {
    path: '/igcse-tutor-al-ain',
    component: 'IGCSETutorAlAinPage',
    seo: {
      title: "IGCSE Tutor Al Ain | Online 1-to-1 IGCSE Tuition | Ustaad",
      description: "IGCSE tutor in Al Ain for Years 9 to 11: online 1-to-1 IGCSE tuition in Maths, Sciences and English on Cambridge and Edexcel. Free 15-min orientation.",
      keywords: 'IGCSE tutor Al Ain, IGCSE tutors Al Ain, private IGCSE tutor Al Ain, online IGCSE tutor UAE, Cambridge IGCSE tutor Al Ain, Edexcel IGCSE tutor Al Ain, IGCSE Maths tutor Al Ain, IGCSE Physics tutor Al Ain, IGCSE Chemistry tutor Al Ain, IGCSE Biology tutor Al Ain, IGCSE English tutor Al Ain, IGCSE exam preparation Al Ain, Core vs Extended IGCSE, IGCSE Paper 6 help',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-11-30'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'IGCSE', url: '/igcse' }, { name: 'IGCSE Tutor Al Ain', url: '/igcse-tutor-al-ain' }]
  },
  {
    path: '/gcse-tutor-al-ain',
    component: 'GCSETutorAlAinPage',
    seo: {
      title: "GCSE Tutor Al Ain | Online GCSE Tuition, AQA, Edexcel & OCR",
      description: "GCSE tutor in Al Ain for Years 10 and 11: online 1-to-1 GCSE tuition in Maths, English and Science on AQA, Edexcel and OCR. Free 15-min orientation.",
      keywords: 'GCSE tutor Al Ain, GCSE tuition Al Ain, online GCSE tutor Al Ain, GCSE maths tutor Al Ain, GCSE English tutor Al Ain, GCSE science tutor Al Ain, AQA GCSE tutor, Edexcel GCSE tutor, OCR GCSE tutor, GCSE Foundation and Higher tier, GCSE resit Al Ain',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-11-30'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'GCSE', url: '/gcse' }, { name: 'GCSE Tutor Al Ain', url: '/gcse-tutor-al-ain' }]
  },
  {
    path: '/maths-tutor-al-ain',
    component: 'MathsTutorAlAinPage',
    seo: {
      title: "Maths Tutor Al Ain | Online 1-to-1 IGCSE, A-Level & IB Maths",
      description: "Book an online maths tutor in Al Ain for IGCSE, GCSE, A-Level, IB or American maths. 1-to-1 lessons matched to your exam board. Free 15-min orientation.",
      keywords: 'maths tutor Al Ain, math tutor Al Ain, maths tuition Al Ain, online maths tutor Al Ain, private maths tutor Al Ain, IGCSE maths tutor, GCSE maths tutor, A-Level maths tutor, Further Maths tutor, IB Maths AA tutor, IB Maths AI tutor, AP Calculus tutor, SAT Math tutor, non-calculator paper',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-12-02'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Maths', url: '/maths' }, { name: 'Maths Tutor Al Ain', url: '/maths-tutor-al-ain' }]
  },
  {
    path: '/maths-tutor-sharjah',
    component: 'MathsTutorSharjahPage',
    seo: {
      title: "Maths Tutor Sharjah | Online IGCSE, A-Level & IB Maths",
      description: "Private maths tutor for Sharjah students, taught online 1-to-1. IGCSE, GCSE, A-Level and IB maths on your child’s exam board. Free 15-min orientation.",
      keywords: 'maths tutor Sharjah, private maths tutor in Sharjah, online maths tuition Sharjah, IGCSE maths tutor Sharjah, GCSE maths tutor Sharjah, A-Level maths tutor Sharjah, IB maths tutor Sharjah',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-12-30'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Maths', url: '/maths' }, { name: 'Maths Tutor Sharjah', url: '/maths-tutor-sharjah' }]
  },
  {
    path: '/physics-tutor-al-ain',
    component: 'PhysicsTutorAlAinPage',
    seo: {
      title: "Physics Tutor in Al Ain | Online 1-to-1 Physics Tuition",
      description: "Physics tutor in Al Ain for IGCSE, A-Level, IB and AP: private 1-to-1 physics tuition online that fixes the maths, units and wording behind lost marks.",
      keywords: 'physics tutor Al Ain, physics tuition Al Ain, private physics tutor Al Ain, online physics tutor Al Ain, IGCSE physics tutor, A-Level physics tutor, IB physics tutor, AP Physics tutor, Grade 12 physics, maths and physics tutor',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-12-02'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Physics', url: '/physics' }, { name: 'Physics Tutor Al Ain', url: '/physics-tutor-al-ain' }]
  },
  {
    path: '/chemistry-tutor-al-ain',
    component: 'ChemistryTutorAlAinPage',
    seo: {
      title: "Chemistry Tutor Al Ain | Personalised Chemistry Tuition",
      description: "Chemistry tutor in Al Ain for IGCSE, GCSE, A-Level, IB and AP: personalised online 1-to-1 lessons on moles, bonding and organic. Free 15-min orientation.",
      keywords: 'chemistry tutor Al Ain, chemistry tuition Al Ain, private chemistry tutor Al Ain, online chemistry tutor Al Ain, chemistry home tuition Al Ain, chemistry classes Al Ain, IGCSE chemistry tutor Al Ain, A-Level chemistry tutor Al Ain, GCSE chemistry tutor Al Ain, IB chemistry tutor Al Ain',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-12-16'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Chemistry', url: '/chemistry' }, { name: 'Chemistry Tutor Al Ain', url: '/chemistry-tutor-al-ain' }]
  },
  {
    path: '/biology-tutor-al-ain',
    component: 'BiologyTutorAlAinPage',
    seo: {
      title: "Biology Tutor Al Ain | 1-to-1 Online Lessons, Every Board",
      description: "Biology tutor in Al Ain: online 1-to-1 lessons that make cells, genetics and physiology make sense, with diagrams, key terms and exam practice.",
      keywords: 'biology tutor Al Ain, biology tuition Al Ain, private biology tutor Al Ain, online biology tutor Al Ain, biology home tuition Al Ain, biology classes Al Ain, IGCSE biology tutor Al Ain, GCSE biology tutor Al Ain, A-Level biology tutor Al Ain, IB biology tutor Al Ain',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-12-28'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Biology', url: '/biology' }, { name: 'Biology Tutor Al Ain', url: '/biology-tutor-al-ain' }]
  },
  {
    path: '/gcse-english-tutor-dubai',
    component: 'GCSEEnglishTutorDubaiPage',
    seo: {
      title: "GCSE English Tutor in Dubai | AQA, Edexcel & OCR Online",
      description: "GCSE English tutor in Dubai: online 1-to-1 Language and Literature lessons on AQA, Edexcel or OCR papers, set texts and timed essays. Free 15-min orientation.",
      keywords: 'GCSE English tutor Dubai, GCSE English tutor, online GCSE English tutor, GCSE English Language tutor, GCSE English Literature tutor, GCSE English tuition Dubai, AQA GCSE English, Edexcel GCSE English, OCR GCSE English',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-12-09'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'GCSE', url: '/gcse' }, { name: 'GCSE Tutor Dubai', url: '/gcse-tutor-dubai' }, { name: 'GCSE English Tutor Dubai', url: '/gcse-english-tutor-dubai' }]
  },
  {
    path: '/ib-tutor-al-ain',
    component: 'IBTutorAlAinPage',
    seo: {
      title: "IB Tutor Al Ain | Online MYP & DP Tutors, SL & HL | Ustaad",
      description: "IB tutor in Al Ain: online 1-to-1 MYP and DP tuition in Maths AA/AI, sciences, Economics and English at SL or HL, plus IA, EE and TOK guidance.",
      keywords: 'IB tutor Al Ain, IB tutors Al Ain, IB tutoring Al Ain, online IB tutor UAE, MYP tutor Al Ain, IB Diploma tutor Al Ain, IB Maths AA tutor, IB Maths AI tutor, IB Physics tutor, IB Chemistry tutor, IB Biology tutor, IB Economics tutor, IA help, Extended Essay support, TOK essay help, IGCSE to IB',
      priority: 0.90,
      changefreq: 'monthly',
      lastmod: '2026-11-30'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'IB Curriculum', url: '/ib-curriculum' }, { name: 'IB Tutor Al Ain', url: '/ib-tutor-al-ain' }]
  },
  {
    path: '/editorial',
    component: 'EditorialPage',
    seo: {
      title: 'Ustaad Editorial Team | Real Writers, Real Review, UAE',
      description: 'Meet the Ustaad editorial team: real writers and a named reviewer behind every study guide, exam tip, and parent advice article for UAE schools.',
      priority: 0.85,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Editorial', url: '/editorial' }]
  },
  {
    path: '/authors/saira-s',
    component: 'AuthorPage',
    seo: {
      title: 'Saira S | Content Writer, Exam Strategies | Ustaad',
      description: 'Author profile for Saira S, Content Writer & Exam Specialist at Ustaad UAE.',
      priority: 0.7,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Editorial', url: '/editorial' }, { name: 'Saira S', url: '/authors/saira-s' }]
  },
  {
    path: '/authors/nimra-shahzada',
    component: 'AuthorPage',
    seo: {
      title: 'Nimra Shahzada | Education Counsellor | Ustaad',
      description: 'Nimra writes about the study problems UAE parents see at home: hours of revision that do not show in marks, unfinished homework and exam stress.',
      priority: 0.7,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Editorial', url: '/editorial' }, { name: 'Nimra Shahzada', url: '/authors/nimra-shahzada' }]
  },
  {
    path: '/authors/nida-iqbal',
    component: 'AuthorPage',
    seo: {
      title: 'Nida Iqbal | Education Leadership Reviewer | Ustaad',
      description: 'Author profile for Nida Iqbal, MPhil in Education Leadership and Management, editorial reviewer at Ustaad.',
      priority: 0.7,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Editorial', url: '/editorial' }, { name: 'Nida Iqbal', url: '/authors/nida-iqbal' }]
  },
  {
    path: '/authors/ustaad-subject-specialists',
    component: 'AuthorPage',
    seo: {
      title: 'Ustaad Subject Specialists | Contributing Teachers | Ustaad',
      description: 'Author profile for Ustaad Subject Specialists, a private group of contributing teachers reviewed by Nida Iqbal.',
      priority: 0.7,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Editorial', url: '/editorial' }, { name: 'Ustaad Subject Specialists', url: '/authors/ustaad-subject-specialists' }]
  },
  {
    path: '/blogs/physics-understanding-vs-marks',
    component: 'PhysicsUnderstandingMarksBlog',
    seo: {
      title: 'Understands Physics but Low Marks? How to Fix It | Ustaad',
      description: 'Your child understands physics but still gets low marks? See where physics marks are lost, from units to method marks, plus a 4-week plan for UAE students.',
      keywords: 'understands physics but low marks, why do I lose marks in physics, physics method marks, physics exam technique, IGCSE physics marks, A-Level physics marks',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-07'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' }, { name: 'Understands Physics but Low Marks', url: '/blogs/physics-understanding-vs-marks' }]
  },
  {
    path: '/blogs/igcse-physics-formulas-exam',
    component: 'IGCSEPhysicsFormulasBlog',
    seo: {
      title: 'IGCSE Physics Formulas Exam | Ustaad Blog',
      description: 'How IGCSE Physics students lose marks on formula questions, and the retrieval practice that fixes it.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'IGCSE Physics Formulas', url: '/blogs/igcse-physics-formulas-exam' }]
  },
  {
    path: '/blogs/why-chemistry-fades-from-memory',
    component: 'ChemistryFadesBlog',
    seo: {
      title: 'Why Chemistry Fades From Memory | Ustaad Blog',
      description: 'Chemistry facts stick in class and vanish before the paper. What lasting recall practice looks like for UAE students.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Why Chemistry Fades', url: '/blogs/why-chemistry-fades-from-memory' }]
  },
  {
    path: '/blogs/early-signs-chemistry-help-uae',
    component: 'EarlySignsChemistryBlog',
    seo: {
      title: 'Early Signs Your Child Needs Help in Chemistry | Ustaad',
      description: 'Six early signs your child is struggling in IGCSE or A-Level chemistry, well before the report card drops. Calm guidance from a UAE education counsellor.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Early Signs Chemistry Help', url: '/blogs/early-signs-chemistry-help-uae' }]
  },
  {
    path: '/blogs/read-uae-school-report-card',
    component: 'ReadSchoolReportCardBlog',
    seo: {
      title: 'Read a UAE School Report Card Like a Counsellor | Ustaad',
      description: 'Report card comments follow patterns most parents miss. A UAE education counsellor decodes the phrases teachers use, and what they actually mean.',
      priority: 0.9,
      changefreq: 'monthly'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Read UAE School Report Card', url: '/blogs/read-uae-school-report-card' }]
  },
  {
    path: '/blogs/10-questions-hiring-private-tutor-abu-dhabi',
    component: 'HirePrivateTutorAbuDhabiBlog',
    seo: {
      title: '10 Questions Before Hiring a Tutor in Abu Dhabi | Ustaad',
      description: 'Ten practical questions UAE parents should ask before hiring a private tutor in Abu Dhabi, plus a free interview worksheet to compare tutors side by side.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-11-23'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: '10 Questions Before Hiring a Tutor', url: '/blogs/10-questions-hiring-private-tutor-abu-dhabi' }]
  },
  {
    path: '/blogs/private-tutoring-uae-parent-guide',
    component: 'PrivateTutoringParentGuideBlog',
    seo: {
      title: 'Private Tutoring in the UAE: A Parent\'s Guide | Ustaad',
      description: 'Is private tutoring legal in the UAE? What does it cost, and how do you choose the right tutor? Complete parent guide covering KHDA and ADEK rules, 2026 pricing, and vetting checklist.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-09-11'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Parent Guidance', url: '/blogs/parent-guidance' }, { name: 'Private Tutoring in the UAE', url: '/blogs/private-tutoring-uae-parent-guide' }]
  },
  {
    path: '/blogs/illusion-of-competence-revision-false-confidence',
    component: 'IllusionOfCompetenceBlog',
    seo: {
      title: 'Illusion of Competence: Why Re-Reading Notes Fails | Ustaad',
      description: 'Why highlighting and re-reading notes tricks the brain into false exam confidence, and how UAE students can build real retrieval strength.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-18'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' }, { name: 'The Illusion of Competence', url: '/blogs/illusion-of-competence-revision-false-confidence' }]
  },
  {
    path: '/blogs/what-does-y-intercept-mean-maths',
    component: 'WhatDoesYInterceptMeanBlog',
    seo: {
      title: 'What Does the y-Intercept Actually Mean? | Ustaad',
      description: 'What does the y-intercept mean in a real-life graph? A maths teacher explains how to read it in context, and when it means nothing at all.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-10-02'
    },
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blogs' },
      { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' },
      { name: 'What Does the y-Intercept Mean?', url: '/blogs/what-does-y-intercept-mean-maths' }
    ]
  },
  {
    path: '/blogs/how-much-should-parents-help-with-homework',
    component: 'HomeworkHelpBalanceBlog',
    seo: {
      title: 'How Much Should Parents Help With Homework? | Ustaad UAE',
      description: "How much homework help is too much? A practical UAE parent's guide to supporting your child without doing the work for them, by subject and age.",
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-07'
    },
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blogs' },
      { name: 'Parent Guidance', url: '/blogs/parent-guidance' },
      { name: 'How Much Should Parents Help With Homework?', url: '/blogs/how-much-should-parents-help-with-homework' }
    ]
  },
  {
    path: '/blogs/why-teenagers-procrastinate-on-revision',
    component: 'WhyTeenagersProcrastinateBlog',
    seo: {
      title: 'Why Teenagers Procrastinate on Revision | Ustaad UAE',
      description: "Your teenager won't start revising? Procrastination is rarely laziness. Learn the psychology behind it and 7 evidence-based ways UAE parents can help.",
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-07'
    },
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blogs' },
      { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' },
      { name: 'Why Teenagers Procrastinate on Revision', url: '/blogs/why-teenagers-procrastinate-on-revision' }
    ]
  },
  {
    path: '/blogs/maths-anxiety-teenagers-signs-causes-help',
    component: 'MathsAnxietyTeenagersBlog',
    seo: {
      title: 'Maths Anxiety in Teenagers: Signs, Causes and Help | Ustaad',
      description: "Does your child say they're bad at maths? Learn the signs of maths anxiety in teenagers, what causes it, and practical ways UAE parents can help.",
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-10-20'
    },
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blogs' },
      { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' },
      { name: 'Maths Anxiety in Teenagers', url: '/blogs/maths-anxiety-teenagers-signs-causes-help' }
    ]
  },
  {
    path: '/blogs/why-students-freeze-exam-questions-scaffolding-trap',
    component: 'WhyStudentsFreezeExamQuestionsBlog',
    seo: {
      title: 'The Scaffolding Trap: Why Students Freeze in Exams | Ustaad',
      description: 'Your child follows every lesson but freezes on exam questions? Learn how the scaffolding trap works and how UAE parents can build exam independence.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-11-23'
    },
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blogs' },
      { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' },
      { name: 'The Scaffolding Trap', url: '/blogs/why-students-freeze-exam-questions-scaffolding-trap' }
    ]
  },
  {
    path: '/blogs/how-to-read-examiner-reports-igcse-a-level',
    component: 'HowToReadExaminerReportsBlog',
    seo: {
      title: 'How to Read an Examiner Report: IGCSE, A-Level, IB | Ustaad',
      description: 'Learn where to find Cambridge, Edexcel and IB examiner reports and how to use them after each past paper. Includes a free printable error log.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-11-23'
    },
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blogs' },
      { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' },
      { name: 'How to Read an Examiner Report for IGCSE, A-Level and IB', url: '/blogs/how-to-read-examiner-reports-igcse-a-level' }
    ]
  },
  {
    path: '/blogs/winter-break-revision-plan-uae-students',
    component: 'WinterBreakRevisionPlanBlog',
    seo: {
      title: 'Winter Break Revision Plan for UAE Students 2026-27 | Ustaad',
      description: 'UAE winter break runs 14 Dec to 3 Jan. A realistic three-week revision plan for IGCSE and A-Level students, with rest built in, before mocks.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-07'
    },
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blogs' },
      { name: 'Parent Guidance', url: '/blogs/parent-guidance' },
      { name: 'Winter Break Revision Plan', url: '/blogs/winter-break-revision-plan-uae-students' }
    ]
  },
  {
    path: '/blogs/ib-exams-grade-boundaries-uae',
    component: 'IBExamsGradeBoundariesBlog',
    seo: {
      title: 'IB Exams and Grade Boundaries: UAE Guide 2027 | Ustaad',
      description: 'How IB exams are graded: the 1–7 scale, 45 points, how grade boundaries are set, predicted grades, results day and remarks, explained for UAE students.',
      keywords: 'IB grade boundaries, IB exams, IB predicted grades, IB Diploma points, IB 45 points, IB passing score, IB results day 2027, IB exams UAE, IB remark',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-28'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' }, { name: 'IB Exams and Grade Boundaries', url: '/blogs/ib-exams-grade-boundaries-uae' }]
  },
  {
    path: '/blogs/igcse-maths-formula-sheet',
    component: 'IgcseMathsFormulaSheetBlog',
    seo: {
      title: 'IGCSE Maths Formula Sheet 2027: What You Must Memorise | Ustaad',
      description: 'The IGCSE maths formulas printed in the 2027 exam and the ones you must learn by heart, for Cambridge 0580 Core and Extended and Edexcel 4MA1, with a free PDF.',
      keywords: 'igcse maths formula sheet, igcse maths formula sheet 2027, 0580 formula sheet, cambridge igcse maths formulas, edexcel 4ma1 formula sheet, igcse maths formulas to memorise',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2027-01-01'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' }, { name: 'IGCSE Maths Formula Sheet', url: '/blogs/igcse-maths-formula-sheet' }]
  },
  {
    path: '/blogs/igcse-results-january-2027',
    component: 'IgcseResultsJanuary2027Blog',
    seo: {
      title: 'IGCSE Results January 2027: Re-mark, Resit or Move On? | Ustaad',
      description: 'November 2026 IGCSE results arrive in January 2027. Release dates, how to read the grade, when a re-mark is worth it, resit deadlines in the UAE and how to decide.',
      keywords: 'igcse results january 2027, igcse results day 2027, cambridge igcse november 2026 results, igcse remark, cambridge enquiries about results, igcse resit uae, edexcel international gcse results january 2027',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-28'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Parent Guidance', url: '/blogs/parent-guidance' }, { name: 'January 2027 IGCSE Results', url: '/blogs/igcse-results-january-2027' }]
  },
  {
    path: '/blogs/how-to-calculate-moles-chemistry',
    component: 'MolesCalculationBlog',
    seo: {
      title: 'How to Calculate Moles: Formula and Worked Examples | Ustaad',
      description: 'How to calculate moles from mass, solution volume and gas volume, use mole ratios and avoid the common traps, with worked IGCSE and A-Level examples.',
      keywords: 'how to calculate moles, moles formula, number of moles, n = m/M, moles from concentration and volume, molar gas volume, mole ratio, IGCSE chemistry moles, A-Level stoichiometry',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-25'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' }, { name: 'How to Calculate Moles', url: '/blogs/how-to-calculate-moles-chemistry' }]
  },
  {
    path: '/blogs/how-to-calculate-percentage-uncertainty-physics',
    component: 'PercentageUncertaintyBlog',
    seo: {
      title: 'How to Calculate Percentage Uncertainty in Physics | Ustaad',
      description: 'How to calculate percentage uncertainty in physics: one reading, repeated readings, combining uncertainties and the gradient from a graph, with worked examples.',
      keywords: 'how to calculate percentage uncertainty, percentage uncertainty formula, absolute uncertainty, combining uncertainties, uncertainty in gradient, worst acceptable line, A-Level physics uncertainties',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-07'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' }, { name: 'How to Calculate Percentage Uncertainty', url: '/blogs/how-to-calculate-percentage-uncertainty-physics' }]
  },
  {
    path: '/blogs/how-to-draw-line-of-best-fit',
    component: 'LineOfBestFitBlog',
    seo: {
      title: 'How to Draw a Line of Best Fit (and Keep the Marks) | Ustaad',
      description: 'How to draw a line of best fit in IGCSE and A-Level science: straight or curved, anomalies, scales, plotting accuracy and the gradient triangle.',
      keywords: 'how to draw a line of best fit, line of best fit physics, curve of best fit, anomalous results graph, plotting graphs IGCSE science, Paper 6 Alternative to Practical graph, gradient from line of best fit',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-11-30'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' }, { name: 'How to Draw a Line of Best Fit', url: '/blogs/how-to-draw-line-of-best-fit' }]
  },
  {
    path: '/blogs/ib-biology-ia-research-question',
    component: 'IBBiologyIAResearchQuestionBlog',
    seo: {
      title: 'IB Biology IA Research Question: How to Write a Strong One',
      description: 'How to choose a strong IB Biology IA research question: variables, feasibility, weak vs improved examples and common mistakes, for SL and HL students.',
      keywords: 'IB Biology IA research question, IB Biology Internal Assessment, IB Biology IA ideas, Biology IA research question examples, IB Biology IA variables, IB Biology IA methodology, IB Diploma Biology investigation',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-14'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic & Exam Skills', url: '/blogs/academic-exam-skills' }, { name: 'IB Biology IA Research Question', url: '/blogs/ib-biology-ia-research-question' }]
  },
  {
    path: '/blogs/cat4-test-results-explained-uae',
    component: 'Cat4ResultsExplainedBlog',
    seo: {
      title: 'CAT4 Test Results Explained: SAS, Stanines & Bias | UAE',
      description: 'What do CAT4 scores mean? A plain-English guide for UAE parents to SAS, stanines, percentiles, learning bias and indicators, and what to do with the results.',
      keywords: 'CAT4 test results explained, CAT4 scores, CAT4 stanine, CAT4 SAS score, CAT4 test Dubai, CAT4 learning bias, CAT4 test UAE, what is a good CAT4 score',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-11'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Parent Guidance', url: '/blogs/parent-guidance' }, { name: 'CAT4 Results Explained', url: '/blogs/cat4-test-results-explained-uae' }]
  },
  {
    path: '/blogs/american-to-british-curriculum-uae',
    component: 'AmericanToBritishCurriculumBlog',
    seo: {
      title: 'American to British Curriculum Switch: UAE Guide | Ustaad',
      description: 'Moving from an American to a British school in the UAE? How grades map to year groups, when to switch before IGCSE, the usual gaps and a 6-week catch-up plan.',
      keywords: 'American to British curriculum UAE, switching from American to British school, American grade to British year group, Grade 9 to Year 10, joining IGCSE from American curriculum, changing schools Dubai, curriculum transfer UAE',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-11-27'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Parent Guidance', url: '/blogs/parent-guidance' }, { name: 'American to British Curriculum', url: '/blogs/american-to-british-curriculum-uae' }]
  },
  {
    path: '/blogs/how-to-choose-a-level-subjects-uae',
    component: 'ChooseALevelSubjectsBlog',
    seo: {
      title: 'How to Choose A-Level Subjects: UAE Parent Guide | Ustaad',
      description: 'How many A-Levels to take, which subjects medicine, engineering and economics ask for, UAE university checks and the mistakes to avoid in Year 11.',
      keywords: 'how to choose A-Level subjects, A-Level subject choices, how many A-Levels should I take, A-Level subjects for medicine, A-Levels for engineering, A-Level options UAE, A-Levels for UAE universities',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-28'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Parent Guidance', url: '/blogs/parent-guidance' }, { name: 'How to Choose A-Level Subjects', url: '/blogs/how-to-choose-a-level-subjects-uae' }]
  },
  {
    path: '/blogs/a-level-vs-ib-uae',
    component: 'ALevelVsIBBlog',
    seo: {
      title: 'A-Level vs IB: Which Suits Your Child? UAE Guide | Ustaad',
      description: 'A-Level or IB? How the two sixth-form pathways differ in subjects, workload and assessment, what universities in the UK, US and UAE expect, and how to choose.',
      keywords: 'a level vs ib, ib vs a level, a level or ib which is better, ib vs a level uae, is ib harder than a level, ib or a levels for university, ib vs a level for medicine',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-28'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Parent Guidance', url: '/blogs/parent-guidance' }, { name: 'A-Level vs IB', url: '/blogs/a-level-vs-ib-uae' }]
  },
  {
    path: '/blogs/does-music-help-you-study',
    component: 'DoesMusicHelpYouStudyBlog',
    seo: {
      title: 'Does Music Help You Study? What Research Says | Ustaad',
      description: 'Does music help you study? What studies show about lyrics, instrumental music and songs you like, which tasks music suits, and a simple rule for exam revision.',
      keywords: 'does music help you study, is listening to music while studying good or bad, music while studying research, best music to study to, lyrics vs instrumental music for studying, does music help you focus, Mozart effect',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-18'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' }, { name: 'Does Music Help You Study?', url: '/blogs/does-music-help-you-study' }]
  },
  {
    path: '/blogs/how-to-study-during-ramadan-uae',
    component: 'HowToStudyDuringRamadanBlog',
    seo: {
      title: 'How to Study During Ramadan: UAE Revision Guide | Ustaad',
      description: 'How to study during Ramadan in the UAE: when focus peaks while fasting, a revision timetable built around suhoor and iftar, and how to plan 2027 mocks.',
      keywords: 'how to study during Ramadan, studying while fasting, Ramadan study timetable, best time to study in Ramadan, revising for mocks in Ramadan, Ramadan 2027 UAE schools, how many hours to study in Ramadan',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-07'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' }, { name: 'How to Study During Ramadan', url: '/blogs/how-to-study-during-ramadan-uae' }]
  },
  {
    path: '/blogs/phone-distraction-while-studying-uae',
    component: 'PhoneDistractionStudyingBlog',
    seo: {
      title: 'Phone Distraction While Studying: A UAE Guide | Ustaad',
      description: 'Why a phone breaks focus even on silent, what the UAE school phone ban means for study at home, and a 5-step plan to revise without phone distraction.',
      keywords: 'phone distraction while studying, how to stop getting distracted by phone while studying, how to focus while studying, phone ban UAE schools, screen time and grades, study tips for teenagers UAE',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-18'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' }, { name: 'Phone Distraction While Studying', url: '/blogs/phone-distraction-while-studying-uae' }]
  },
  {
    path: '/blogs/what-is-igcse-full-form-meaning-uae',
    component: 'WhatIsIGCSEBlog',
    seo: {
      title: 'What Is IGCSE? Full Form, Meaning, Grades | Ustaad',
      description: 'IGCSE full form and meaning for UAE parents: who sets the exams, subjects, Core and Extended tiers, A*–G and 9–1 grades, exam dates and results.',
      keywords: 'what is IGCSE, IGCSE full form, IGCSE meaning, Cambridge IGCSE, IGCSE curriculum, IGCSE grades, IGCSE subjects, IGCSE exam dates, IGCSE results, Edexcel International GCSE',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-11-13'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Parent Guidance', url: '/blogs/parent-guidance' }, { name: 'What Is IGCSE?', url: '/blogs/what-is-igcse-full-form-meaning-uae' }]
  },
  {
    path: '/blogs/how-to-choose-igcse-subjects-uae',
    component: 'ChooseIGCSESubjectsBlog',
    seo: {
      title: 'How to Choose IGCSE Subjects: A UAE Parent Guide | Ustaad',
      description: 'Choosing IGCSE subjects in Year 9? A UAE parent guide to core and option subjects, triple vs combined science, how many IGCSEs, and keeping A-Level doors open.',
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-11-23'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Parent Guidance', url: '/blogs/parent-guidance' }, { name: 'How to Choose IGCSE Subjects', url: '/blogs/how-to-choose-igcse-subjects-uae' }]
  },
  {
    path: '/blogs/area-under-graph-meaning-physics-maths',
    component: 'AreaUnderGraphBlog',
    seo: {
      title: "Area Under a Graph: v-t = Distance, F-t = Impulse & More",
      description: "Area under a v-t graph = distance travelled. See what the area gives on a-t, F-x, F-t and I-t graphs, how to count squares on curves, and where marks are lost.",
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-12-03'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blogs' }, { name: 'Academic', url: '/blogs/academic-exam-skills' }, { name: 'Area Under a Graph', url: '/blogs/area-under-graph-meaning-physics-maths' }]
  },
  {
    path: '/blogs/chatgpt-for-studying-does-ai-hurt-memory',
    component: 'ChatGPTForStudyingBlog',
    seo: {
      title: 'ChatGPT for Studying: Does AI Hurt Memory? | Ustaad',
      description: "Does ChatGPT hurt students' memory? See what research shows, plus 6 rules to use AI for revision without losing what you learn. A guide for UAE families.",
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: '2026-11-02'
    },
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blogs' },
      { name: 'Psychology of Learning', url: '/blogs/psychology-of-learning' },
      { name: 'ChatGPT for Studying: Does AI Hurt Memory?', url: '/blogs/chatgpt-for-studying-does-ai-hurt-memory' }
    ]
  },
  {
    path: '/privacy',
    component: 'PrivacyPage',
    seo: {
      title: 'Privacy Policy | Ustaad UAE · Data Protection & PDPL',
      description: 'Official Privacy Policy of Ustaad UAE. Learn how we safeguard student and parent data under UAE Federal Decree Law No. 45 of 2021 (PDPL), KHDA & ADEK standards.',
      priority: 0.3,
      changefreq: 'monthly',
      lastmod: '2026-09-11'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Privacy Policy', url: '/privacy' }]
  },
  {
    path: '/terms',
    component: 'TermsPage',
    seo: {
      title: 'Terms of Use | Tutoring Service Terms | Ustaad',
      description: 'Ustaad UAE Terms of Use: tutoring sessions and orientations, 24-hour rescheduling, tutor replacement, and the UAE law that governs them.',
      priority: 0.3,
      changefreq: 'monthly',
      lastmod: '2026-09-11'
    },
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Terms of Use', url: '/terms' }]
  }
];

// Helper to get route by path
export function getRouteByPath(path: string): RouteConfig | undefined {
  return ROUTES.find(r => r.path === path);
}

// Generate sitemap XML — homepage uses trailing slash; all other locs have none
export function generateSitemap(baseUrl = 'https://ustaad.ae'): string {
  const today = new Date().toISOString().split('T')[0];
  const urlEntries = ROUTES.filter(r => !r.seo.noindex).map(route => {
    const loc = route.path === '/' ? `${baseUrl}/` : `${baseUrl}${route.path}`;
    const lastmod = route.seo.lastmod || today;
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.seo.changefreq || 'monthly'}</changefreq>
    <priority>${route.seo.priority || 0.5}</priority>
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}
