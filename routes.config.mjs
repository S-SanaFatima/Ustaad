// Route Registry - JavaScript version for build tools
// Mirror of src/routes.config.ts - keep in sync!

export const ROUTES = [
  // Core Pages
  { path: '/', component: 'App', priority: 1.0, changefreq: 'weekly', lastmod: '2026-12-22' },
  { path: '/about', component: 'AboutPage', priority: 0.8, changefreq: 'monthly', lastmod: '2026-07-28' },
  { path: '/contact', component: 'ContactPage', priority: 0.8, changefreq: 'monthly', lastmod: '2026-06-22' },
  { path: '/tutors', component: 'TutorsPage', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/tutors/tabraiz-khan', component: 'TutorProfilePage', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/tutors/fahad-khan', component: 'TutorProfilePage', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-03' },
  { path: '/subjects', component: 'SubjectsPage', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-15' },
  { path: '/how-it-works', component: 'HowItWorksPage', priority: 0.7, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/editorial', component: 'EditorialPage', priority: 0.85, changefreq: 'monthly', lastmod: '2026-07-28' },

  // Authors (E-E-A-T)
  { path: '/authors/saira-s', component: 'AuthorPage', priority: 0.7, changefreq: 'monthly', lastmod: '2026-07-28' },
  { path: '/authors/nimra-shahzada', component: 'AuthorPage', priority: 0.7, changefreq: 'monthly', lastmod: '2026-12-15' },
  { path: '/authors/nida-iqbal', component: 'AuthorPage', priority: 0.7, changefreq: 'monthly', lastmod: '2026-07-28' },
  { path: '/authors/ustaad-subject-specialists', component: 'AuthorPage', priority: 0.7, changefreq: 'monthly', lastmod: '2026-07-28' },

  // Curriculum
  { path: '/curriculum', component: 'CurriculumPage', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/british-curriculum', component: 'BritishCurriculumPage', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/igcse', component: 'IGCSEPage', priority: 0.95, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/gcse', component: 'GCSEPage', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/a-level', component: 'ALevelPage', priority: 0.95, changefreq: 'monthly', lastmod: '2026-12-28' },
  { path: '/ib-curriculum', component: 'IBCurriculumPage', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-28' },
  { path: '/myp', component: 'MYPPage', priority: 0.85, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/dp-sl', component: 'DPSLPage', priority: 0.85, changefreq: 'monthly', lastmod: '2026-12-17' },
  { path: '/dp-hl', component: 'DPHLPage', priority: 0.85, changefreq: 'monthly', lastmod: '2026-12-17' },
  { path: '/american-curriculum', component: 'AmericanCurriculumPage', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/ap', component: 'APPage', priority: 0.85, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/middle-school', component: 'MiddleSchoolPage', priority: 0.8, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/high-school', component: 'HighSchoolPage', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-07' },

  // Subjects
  { path: '/maths', component: 'MathsPage', priority: 0.95, changefreq: 'monthly', lastmod: '2026-12-30' },
  { path: '/physics', component: 'PhysicsPage', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/chemistry', component: 'ChemistryPage', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-16' },
  { path: '/biology', component: 'BiologyPage', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-23' },
  { path: '/english', component: 'EnglishPage', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-09' },
  { path: '/economics', component: 'EconomicsPage', priority: 0.85, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/business', component: 'BusinessPage', priority: 0.85, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/accounting', component: 'AccountingPage', priority: 0.8, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/finance', component: 'FinancePage', priority: 0.8, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/statistics', component: 'StatisticsPage', priority: 0.8, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/engineering', component: 'EngineeringPage', priority: 0.8, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/sciences', component: 'SciencesPage', priority: 0.85, changefreq: 'monthly', lastmod: '2026-11-30' },

  // Other
  { path: '/exam-preparation', component: 'ExamPreparationPage', priority: 0.85, changefreq: 'monthly', lastmod: '2026-12-17' },
  { path: '/blogs', component: 'BlogsPage', priority: 0.9, changefreq: 'weekly', lastmod: '2027-01-01' },
  { path: '/blogs/academic-exam-skills', component: 'AcademicBlogsPage', priority: 0.9, changefreq: 'weekly', lastmod: '2027-01-01' },
  { path: '/blogs/psychology-of-learning', component: 'PsychologyBlogsPage', priority: 0.9, changefreq: 'weekly', lastmod: '2026-12-04' },
  { path: '/blogs/parent-guidance', component: 'ParentGuidanceBlogsPage', priority: 0.9, changefreq: 'weekly', lastmod: '2026-12-28' },
  { path: '/blogs/exam-panic-before-exams-uae', component: 'ExamPanicBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/blogs/uae-exams-return-students-never-sat-one', component: 'UAEExamsReturnBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/blogs/exam-stamina-uae-students', component: 'ExamStaminaBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/blogs/why-igcse-biology-students-lose-marks-on-6-mark-questions', component: 'IGCSEBiology6MarkBlog', priority: 0.7, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/igcse-maths-revision-low-marks', component: 'IGCSEMathsLowMarksBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/physics-understanding-vs-marks', component: 'PhysicsUnderstandingMarksBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-07' },
  { path: '/blogs/igcse-physics-formulas-exam', component: 'IGCSEPhysicsFormulasBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/why-chemistry-fades-from-memory', component: 'ChemistryFadesBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/early-signs-chemistry-help-uae', component: 'EarlySignsChemistryBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/read-uae-school-report-card', component: 'ReadSchoolReportCardBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-15' },
  { path: '/blogs/10-questions-hiring-private-tutor-abu-dhabi', component: 'HirePrivateTutorAbuDhabiBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/blogs/private-tutoring-uae-parent-guide', component: 'PrivateTutoringParentGuideBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/blogs/igcse-vs-gcse-curriculum-differences-uae', component: 'IGCSEvsGCSEBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/blogs/a-level-tutoring-uae-independent-thinking', component: 'ALevelIndependentThinkingBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/blogs/igcse-preparation-past-papers-final-step', component: 'IGCSEPreparationPastPapersBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/gcse-revision-tips-uae-parents', component: 'GCSERevisionTipsParentsBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/mock-exams-uae-not-what-they-were', component: 'MockExamsUAEBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/what-does-gradient-mean-maths-physics', component: 'WhatDoesGradientMeanBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/blogs/illusion-of-competence-revision-false-confidence', component: 'IllusionOfCompetenceBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-18' },
  { path: '/blogs/command-words-igcse-a-level-exams', component: 'CommandWordsBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/sleep-and-memory-why-all-nighters-backfire', component: 'SleepAndMemoryBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-07' },
  { path: '/blogs/what-does-y-intercept-mean-maths', component: 'WhatDoesYInterceptMeanBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/how-much-should-parents-help-with-homework', component: 'HomeworkHelpBalanceBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-07' },
  { path: '/blogs/why-teenagers-procrastinate-on-revision', component: 'WhyTeenagersProcrastinateBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-07' },
  { path: '/blogs/silly-mistakes-maths-exams', component: 'SillyMistakesMathsExamsBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/parent-teacher-meeting-questions-uae', component: 'ParentTeacherMeetingBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-11' },
  { path: '/blogs/maths-anxiety-teenagers-signs-causes-help', component: 'MathsAnxietyTeenagersBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/why-students-freeze-exam-questions-scaffolding-trap', component: 'WhyStudentsFreezeExamQuestionsBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-15' },
  { path: '/blogs/how-to-read-examiner-reports-igcse-a-level', component: 'HowToReadExaminerReportsBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/blogs/winter-break-revision-plan-uae-students', component: 'WinterBreakRevisionPlanBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-15' },
  { path: '/blogs/chatgpt-for-studying-does-ai-hurt-memory', component: 'ChatGPTForStudyingBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-30' },
  { path: '/blogs/area-under-graph-meaning-physics-maths', component: 'AreaUnderGraphBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/blogs/ib-exams-grade-boundaries-uae', component: 'IBExamsGradeBoundariesBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-28' },
  { path: '/blogs/a-level-vs-ib-uae', component: 'ALevelVsIBBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-28' },
  { path: '/blogs/does-music-help-you-study', component: 'DoesMusicHelpYouStudyBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/blogs/how-to-study-during-ramadan-uae', component: 'HowToStudyDuringRamadanBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-07' },
  { path: '/blogs/phone-distraction-while-studying-uae', component: 'PhoneDistractionStudyingBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-18' },
  { path: '/blogs/igcse-results-january-2027', component: 'IgcseResultsJanuary2027Blog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-28' },
  { path: '/blogs/igcse-maths-formula-sheet', component: 'IgcseMathsFormulaSheetBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/blogs/how-to-calculate-moles-chemistry', component: 'MolesCalculationBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-25' },
  { path: '/blogs/how-to-calculate-percentage-uncertainty-physics', component: 'PercentageUncertaintyBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/blogs/how-to-draw-line-of-best-fit', component: 'LineOfBestFitBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-15' },
  { path: '/blogs/ib-biology-ia-research-question', component: 'IBBiologyIAResearchQuestionBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-15' },
  { path: '/blogs/cat4-test-results-explained-uae', component: 'Cat4ResultsExplainedBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-15' },
  { path: '/blogs/american-to-british-curriculum-uae', component: 'AmericanToBritishCurriculumBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/blogs/how-to-choose-a-level-subjects-uae', component: 'ChooseALevelSubjectsBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-28' },
  { path: '/blogs/what-is-igcse-full-form-meaning-uae', component: 'WhatIsIGCSEBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-11-16' },
  { path: '/blogs/how-to-choose-igcse-subjects-uae', component: 'ChooseIGCSESubjectsBlog', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-15' },

  // City × subject landings
  { path: '/maths-tutor-abu-dhabi', component: 'MathematicsLanding', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/maths-tutor-dubai', component: 'MathsTutorDubaiLanding', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/physics-tutor-abu-dhabi', component: 'PhysicsLanding', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/physics-tutor-dubai', component: 'PhysicsTutorDubaiPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/chemistry-tutor-abu-dhabi', component: 'ChemistryLandingPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/chemistry-tutor-dubai', component: 'ChemistryTutorDubaiPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/biology-tutor-abu-dhabi', component: 'BiologyTutorAbuDhabiPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/biology-tutor-dubai', component: 'BiologyTutorDubaiPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/ib-tutor-abu-dhabi', component: 'IBTutorAbuDhabiPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/igcse-tutor-abu-dhabi', component: 'IGCSETutorLanding', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/gcse-tutor-abu-dhabi', component: 'GCSETutorLanding', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/gcse-tutor-dubai', component: 'GCSETutorDubaiLanding', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/igcse-tutor-dubai', component: 'IgcseTutorDubaiLanding', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/a-level-tutor-dubai', component: 'ALevelTutorDubaiPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/a-level-tutor-abu-dhabi', component: 'ALevelTutorLanding', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/a-level-tutor-al-ain', component: 'ALevelTutorAlAinPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-23' },
  { path: '/igcse-tutor-al-ain', component: 'IGCSETutorAlAinPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-23' },
  { path: '/gcse-tutor-al-ain', component: 'GCSETutorAlAinPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-22' },
  { path: '/maths-tutor-al-ain', component: 'MathsTutorAlAinPage', priority: 0.90, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/physics-tutor-al-ain', component: 'PhysicsTutorAlAinPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-23' },
  { path: '/chemistry-tutor-al-ain', component: 'ChemistryTutorAlAinPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-23' },
  { path: '/biology-tutor-al-ain', component: 'BiologyTutorAlAinPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-28' },
  { path: '/gcse-english-tutor-dubai', component: 'GCSEEnglishTutorDubaiPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/maths-tutor-sharjah', component: 'MathsTutorSharjahPage', priority: 0.90, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/ib-tutor-al-ain', component: 'IBTutorAlAinPage', priority: 0.90, changefreq: 'monthly', lastmod: '2026-12-23' },
  { path: '/ib-tutor-dubai', component: 'IBTutorDubaiPage', priority: 0.95, changefreq: 'weekly', lastmod: '2026-12-22' },

  { path: '/privacy', component: 'PrivacyPage', priority: 0.3, changefreq: 'monthly', lastmod: '2026-09-11' },
  { path: '/terms', component: 'TermsPage', priority: 0.3, changefreq: 'monthly', lastmod: '2026-12-22' },
];

// Generate sitemap XML from routes — noindex / redirected duplicates excluded
export function generateSitemap(baseUrl = 'https://ustaad.ae') {
  // Every page has an English and an Arabic (/ar/) version; each entry lists both as alternates.
  const urlEntries = ROUTES.filter(r => !r.noindex).flatMap(route => {
    const en = route.path === '/' ? `${baseUrl}/` : `${baseUrl}${route.path}`;
    const ar = route.path === '/' ? `${baseUrl}/ar` : `${baseUrl}/ar${route.path}`;
    const alternates = `<xhtml:link rel="alternate" hreflang="en-AE" href="${en}"/>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="${ar}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>`;
    return [en, ar].map(loc => `  <url>
    <loc>${loc}</loc>
    ${route.lastmod ? `<lastmod>${route.lastmod}</lastmod>\n    ` : ''}<changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
    ${alternates}
  </url>`);
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries}
</urlset>`;
}
