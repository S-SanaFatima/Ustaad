import { lazy, Suspense, Component, useLayoutEffect, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AR_PREFIX, isArabicPath, prefersArabic, preloadArabic, stripLang, toArabicPath, translateBeforePaint } from "./lib/arabic";
import { holdPrerender, isPrerenderShown, showLivePage } from "./lib/firstPaint";
import { HelmetProvider } from "react-helmet-async";
import "./styles/index.css";
import "./styles/fonts.css";

type PageLoader = () => Promise<{ default: React.ComponentType }>;

// Shared loaders — lazy() uses the same import so the prerendered route chunk
// is fetched before React starts, while the pre-rendered page is still on screen.
const loadApp = () => import('./app/App');
const loadAboutPage = () => import('./app/AboutPage');
const loadCurriculumPage = () => import('./app/CurriculumPage');
const loadAmericanCurriculumPage = () => import('./app/AmericanCurriculumPage');
const loadBritishCurriculumPage = () => import('./app/BritishCurriculumPage');
const loadIBCurriculumPage = () => import('./app/IBCurriculumPage');
const loadIGCSEPage = () => import('./app/IGCSEPage');
const loadGCSEPage = () => import('./app/GCSEPage');
const loadALevelPage = () => import('./app/ALevelPage');
const loadMiddleSchoolPage = () => import('./app/MiddleSchoolPage');
const loadHighSchoolPage = () => import('./app/HighSchoolPage');
const loadAPPage = () => import('./app/APPage');
const loadMYPPage = () => import('./app/MYPPage');
const loadDPSLPage = () => import('./app/DPSLPage');
const loadDPHLPage = () => import('./app/DPHLPage');
const loadSubjectsPage = () => import('./app/SubjectsPage');
const loadTutorsPage = () => import('./app/TutorsPage');
const loadContactPage = () => import('./app/ContactPage');
const loadPhysicsPage = () => import('./app/PhysicsPage');
const loadBusinessPage = () => import('./app/BusinessPage');
const loadBiologyPage = () => import('./app/BiologyPage');
const loadMathsPage = () => import('./app/MathsPage');
const loadStatisticsPage = () => import('./app/StatisticsPage');
const loadEnglishPage = () => import('./app/EnglishPage');
const loadEconomicsPage = () => import('./app/EconomicsPage');
const loadFinancePage = () => import('./app/FinancePage');
const loadAccountingPage = () => import('./app/AccountingPage');
const loadEngineeringPage = () => import('./app/EngineeringPage');
const loadChemistryPage = () => import('./app/ChemistryPage');
const loadExamPreparationPage = () => import('./app/ExamPreparationPage');
const loadHowItWorksPage = () => import('./app/HowItWorksPage');
const loadBlogsPage = () => import('./app/BlogsPage');
const loadIGCSEBiology6MarkBlog = () => import('./app/IGCSEBiology6MarkBlog');
const loadIGCSEMathsLowMarksBlog = () => import('./app/IGCSEMathsLowMarksBlog');
const loadSillyMistakesMathsExamsBlog = () => import('./app/SillyMistakesMathsExamsBlog');
const loadExamPanicBlog = () => import('./app/ExamPanicBlog');
const loadUAEExamsReturnBlog = () => import('./app/UAEExamsReturnBlog');
const loadExamStaminaBlog = () => import('./app/ExamStaminaBlog');
const loadGCSERevisionTipsParentsBlog = () => import('./app/GCSERevisionTipsParentsBlog');
const loadMathematicsLanding = () => import('./app/MathematicsLanding');
const loadPhysicsLanding = () => import('./app/PhysicsLanding');
const loadChemistryLandingPage = () => import('./app/ChemistryLandingPage');
const loadSciencesPage = () => import('./app/SciencesPage');
const loadPrivacyPage = () => import('./app/PrivacyPage');
const loadTermsPage = () => import('./app/TermsPage');
const loadEditorialPage = () => import('./app/EditorialPage');
const loadAuthorPage = () => import('./app/AuthorPage');
const loadPhysicsUnderstandingMarksBlog = () => import('./app/PhysicsUnderstandingMarksBlog');
const loadIGCSEPhysicsFormulasBlog = () => import('./app/IGCSEPhysicsFormulasBlog');
const loadChemistryFadesBlog = () => import('./app/ChemistryFadesBlog');
const loadEarlySignsChemistryBlog = () => import('./app/EarlySignsChemistryBlog');
const loadReadSchoolReportCardBlog = () => import('./app/ReadSchoolReportCardBlog');
const loadHirePrivateTutorAbuDhabiBlog = () => import('./app/HirePrivateTutorAbuDhabiBlog');
const loadPrivateTutoringParentGuideBlog = () => import('./app/PrivateTutoringParentGuideBlog');
const loadIGCSEvsGCSEBlog = () => import('./app/IGCSEvsGCSEBlog');
const loadALevelIndependentThinkingBlog = () => import('./app/ALevelIndependentThinkingBlog');
const loadIGCSEPreparationPastPapersBlog = () => import('./app/IGCSEPreparationPastPapersBlog');
const loadBiologyLanding = () => import('./app/BiologyTutorAbuDhabiPage');
const loadIGCSETutorLanding = () => import('./app/IGCSETutorAbuDhabiPage');
const loadGCSETutorLanding = () => import('./app/GCSETutorAbuDhabiPage');
const loadGCSETutorDubaiLanding = () => import('./app/GCSETutorDubaiPage');
const loadIgcseTutorDubaiLanding = () => import('./app/IgcseTutorDubaiPage');
const loadMathsTutorDubaiLanding = () => import('./app/MathsTutorDubaiPage');
const loadPhysicsTutorDubaiLanding = () => import('./app/PhysicsTutorDubaiPage');
const loadChemistryTutorDubaiLanding = () => import('./app/ChemistryTutorDubaiPage');
const loadBiologyTutorDubaiLanding = () => import('./app/BiologyTutorDubaiPage');
const loadALevelTutorLanding = () => import('./app/ALevelTutorAbuDhabiPage');
const loadALevelTutorAlAinPage = () => import('./app/ALevelTutorAlAinPage');
const loadIGCSETutorAlAinPage = () => import('./app/IGCSETutorAlAinPage');
const loadGCSETutorAlAinPage = () => import('./app/GCSETutorAlAinPage');
const loadIBTutorAlAinPage = () => import('./app/IBTutorAlAinPage');
const loadMathsTutorAlAinPage = () => import('./app/MathsTutorAlAinPage');
const loadPhysicsTutorAlAinPage = () => import('./app/PhysicsTutorAlAinPage');
const loadChemistryTutorAlAinPage = () => import('./app/ChemistryTutorAlAinPage');
const loadBiologyTutorAlAinPage = () => import('./app/BiologyTutorAlAinPage');
const loadGCSEEnglishTutorDubaiPage = () => import('./app/GCSEEnglishTutorDubaiPage');
const loadMathsTutorSharjahPage = () => import('./app/MathsTutorSharjahPage');
const loadALevelTutorDubaiPage = () => import('./app/ALevelTutorDubaiPage');
const loadIBTutorLanding = () => import('./app/IBTutorAbuDhabiPage');
const loadIBTutorDubaiLanding = () => import('./app/IBTutorDubaiPage');
const loadAcademicBlogsPage = () => import('./app/AcademicBlogsPage');
const loadPsychologyBlogsPage = () => import('./app/PsychologyBlogsPage');
const loadTutorProfilePage = () => import('./app/TutorProfilePage');
const loadParentGuidanceBlogsPage = () => import('./app/ParentGuidanceBlogsPage');
const loadMockExamsUAEBlog = () => import('./app/MockExamsUAEBlog');
const loadWhatDoesGradientMeanBlog = () => import('./app/WhatDoesGradientMeanBlog');
const loadIllusionOfCompetenceBlog = () => import('./app/IllusionOfCompetenceBlog');
const loadCommandWordsBlog = () => import('./app/CommandWordsBlog');
const loadSleepAndMemoryBlog = () => import('./app/SleepAndMemoryBlog');
const loadWhatDoesYInterceptMeanBlog = () => import('./app/WhatDoesYInterceptMeanBlog');
const loadHomeworkHelpBalanceBlog = () => import('./app/HomeworkHelpBalanceBlog');
const loadWhyTeenagersProcrastinateBlog = () => import('./app/WhyTeenagersProcrastinateBlog');
const loadParentTeacherMeetingBlog = () => import('./app/ParentTeacherMeetingBlog');
const loadMathsAnxietyTeenagersBlog = () => import('./app/MathsAnxietyTeenagersBlog');
const loadWhyStudentsFreezeExamQuestionsBlog = () => import('./app/WhyStudentsFreezeExamQuestionsBlog');
const loadHowToReadExaminerReportsBlog = () => import('./app/HowToReadExaminerReportsBlog');
const loadWinterBreakRevisionPlanBlog = () => import('./app/WinterBreakRevisionPlanBlog');
const loadChatGPTForStudyingBlog = () => import('./app/ChatGPTForStudyingBlog');
const loadAreaUnderGraphBlog = () => import('./app/AreaUnderGraphBlog');
const loadChooseIGCSESubjectsBlog = () => import('./app/ChooseIGCSESubjectsBlog');
const loadWhatIsIGCSEBlog = () => import('./app/WhatIsIGCSEBlog');
const loadIBExamsGradeBoundariesBlog = () => import('./app/IBExamsGradeBoundariesBlog');
const loadPhoneDistractionStudyingBlog = () => import('./app/PhoneDistractionStudyingBlog');
const loadHowToStudyDuringRamadanBlog = () => import('./app/HowToStudyDuringRamadanBlog');
const loadDoesMusicHelpYouStudyBlog = () => import('./app/DoesMusicHelpYouStudyBlog');
const loadALevelVsIBBlog = () => import('./app/ALevelVsIBBlog');
const loadChooseALevelSubjectsBlog = () => import('./app/ChooseALevelSubjectsBlog');
const loadAmericanToBritishCurriculumBlog = () => import('./app/AmericanToBritishCurriculumBlog');
const loadCat4ResultsExplainedBlog = () => import('./app/Cat4ResultsExplainedBlog');
const loadIBBiologyIAResearchQuestionBlog = () => import('./app/IBBiologyIAResearchQuestionBlog');
const loadLineOfBestFitBlog = () => import('./app/LineOfBestFitBlog');
const loadPercentageUncertaintyBlog = () => import('./app/PercentageUncertaintyBlog');
const loadMolesCalculationBlog = () => import('./app/MolesCalculationBlog');
const loadIgcseResultsJanuary2027Blog = () => import('./app/IgcseResultsJanuary2027Blog');
const loadIgcseMathsFormulaSheetBlog = () => import('./app/IgcseMathsFormulaSheetBlog');


const PAGE_LOADERS: Record<string, PageLoader> = {
  '/blogs/how-to-choose-igcse-subjects-uae': loadChooseIGCSESubjectsBlog,
  '/blogs/what-is-igcse-full-form-meaning-uae': loadWhatIsIGCSEBlog,
  '/blogs/ib-exams-grade-boundaries-uae': loadIBExamsGradeBoundariesBlog,
  '/blogs/phone-distraction-while-studying-uae': loadPhoneDistractionStudyingBlog,
  '/blogs/how-to-study-during-ramadan-uae': loadHowToStudyDuringRamadanBlog,
  '/blogs/does-music-help-you-study': loadDoesMusicHelpYouStudyBlog,
  '/blogs/a-level-vs-ib-uae': loadALevelVsIBBlog,
  '/blogs/how-to-choose-a-level-subjects-uae': loadChooseALevelSubjectsBlog,
  '/blogs/american-to-british-curriculum-uae': loadAmericanToBritishCurriculumBlog,
  '/blogs/cat4-test-results-explained-uae': loadCat4ResultsExplainedBlog,
  '/blogs/ib-biology-ia-research-question': loadIBBiologyIAResearchQuestionBlog,
  '/blogs/how-to-draw-line-of-best-fit': loadLineOfBestFitBlog,
  '/blogs/how-to-calculate-percentage-uncertainty-physics': loadPercentageUncertaintyBlog,
  '/blogs/how-to-calculate-moles-chemistry': loadMolesCalculationBlog,
  '/blogs/igcse-results-january-2027': loadIgcseResultsJanuary2027Blog,
  '/blogs/igcse-maths-formula-sheet': loadIgcseMathsFormulaSheetBlog,
  '/blog/how-to-choose-igcse-subjects-uae': loadChooseIGCSESubjectsBlog,
  '/blogs/area-under-graph-meaning-physics-maths': loadAreaUnderGraphBlog,
  '/blog/area-under-graph-meaning-physics-maths': loadAreaUnderGraphBlog,
  '/blogs/chatgpt-for-studying-does-ai-hurt-memory': loadChatGPTForStudyingBlog,
  '/blog/chatgpt-for-studying-does-ai-hurt-memory': loadChatGPTForStudyingBlog,
  '/blogs/winter-break-revision-plan-uae-students': loadWinterBreakRevisionPlanBlog,
  '/blog/winter-break-revision-plan-uae-students': loadWinterBreakRevisionPlanBlog,
  '/blogs/how-to-read-examiner-reports-igcse-a-level': loadHowToReadExaminerReportsBlog,
  '/': loadApp,
  '/about': loadAboutPage,
  '/curriculum': loadCurriculumPage,
  '/american-curriculum': loadAmericanCurriculumPage,
  '/british-curriculum': loadBritishCurriculumPage,
  '/ib-curriculum': loadIBCurriculumPage,
  '/igcse': loadIGCSEPage,
  '/gcse': loadGCSEPage,
  '/a-level': loadALevelPage,
  '/middle-school': loadMiddleSchoolPage,
  '/high-school': loadHighSchoolPage,
  '/ap': loadAPPage,
  '/myp': loadMYPPage,
  '/dp-sl': loadDPSLPage,
  '/dp-hl': loadDPHLPage,
  '/subjects': loadSubjectsPage,
  '/tutors': loadTutorsPage,
  '/tutors/tabraiz-khan': loadTutorProfilePage,
  '/tutors/fahad-khan': loadTutorProfilePage,
  '/contact': loadContactPage,
  '/physics': loadPhysicsPage,
  '/business': loadBusinessPage,
  '/biology': loadBiologyPage,
  '/maths': loadMathsPage,
  '/statistics': loadStatisticsPage,
  '/english': loadEnglishPage,
  '/economics': loadEconomicsPage,
  '/finance': loadFinancePage,
  '/accounting': loadAccountingPage,
  '/engineering': loadEngineeringPage,
  '/chemistry': loadChemistryPage,
  '/exam-preparation': loadExamPreparationPage,
  '/how-it-works': loadHowItWorksPage,
  '/blogs': loadBlogsPage,
  '/blogs/why-igcse-biology-students-lose-marks-on-6-mark-questions': loadIGCSEBiology6MarkBlog,
  '/blogs/igcse-maths-revision-low-marks': loadIGCSEMathsLowMarksBlog,
  '/blogs/silly-mistakes-maths-exams': loadSillyMistakesMathsExamsBlog,
  '/blogs/exam-panic-before-exams-uae': loadExamPanicBlog,
  '/blogs/uae-exams-return-students-never-sat-one': loadUAEExamsReturnBlog,
  '/blogs/exam-stamina-uae-students': loadExamStaminaBlog,
  '/blogs/physics-understanding-vs-marks': loadPhysicsUnderstandingMarksBlog,
  '/blogs/igcse-physics-formulas-exam': loadIGCSEPhysicsFormulasBlog,
  '/blogs/why-chemistry-fades-from-memory': loadChemistryFadesBlog,
  '/blogs/early-signs-chemistry-help-uae': loadEarlySignsChemistryBlog,
  '/blogs/read-uae-school-report-card': loadReadSchoolReportCardBlog,
  '/blogs/10-questions-hiring-private-tutor-abu-dhabi': loadHirePrivateTutorAbuDhabiBlog,
  '/blogs/private-tutoring-uae-parent-guide': loadPrivateTutoringParentGuideBlog,
  '/blogs/igcse-vs-gcse-curriculum-differences-uae': loadIGCSEvsGCSEBlog,
  '/blogs/a-level-tutoring-uae-independent-thinking': loadALevelIndependentThinkingBlog,
  '/blogs/igcse-preparation-past-papers-final-step': loadIGCSEPreparationPastPapersBlog,
  '/blogs/gcse-revision-tips-uae-parents': loadGCSERevisionTipsParentsBlog,
  '/blogs/mock-exams-uae-not-what-they-were': loadMockExamsUAEBlog,
  '/blogs/what-does-gradient-mean-maths-physics': loadWhatDoesGradientMeanBlog,
  '/blogs/illusion-of-competence-revision-false-confidence': loadIllusionOfCompetenceBlog,
  '/blogs/command-words-igcse-a-level-exams': loadCommandWordsBlog,
  '/blogs/sleep-and-memory-why-all-nighters-backfire': loadSleepAndMemoryBlog,
  '/blog/sleep-and-memory-why-all-nighters-backfire': loadSleepAndMemoryBlog,
  '/blogs/what-does-y-intercept-mean-maths': loadWhatDoesYInterceptMeanBlog,
  '/blogs/how-much-should-parents-help-with-homework': loadHomeworkHelpBalanceBlog,
  '/blog/how-much-should-parents-help-with-homework': loadHomeworkHelpBalanceBlog,
  '/blogs/why-teenagers-procrastinate-on-revision': loadWhyTeenagersProcrastinateBlog,
  '/blog/why-teenagers-procrastinate-on-revision': loadWhyTeenagersProcrastinateBlog,
  '/blogs/parent-teacher-meeting-questions-uae': loadParentTeacherMeetingBlog,
  '/blog/parent-teacher-meeting-questions-uae': loadParentTeacherMeetingBlog,
  '/blogs/maths-anxiety-teenagers-signs-causes-help': loadMathsAnxietyTeenagersBlog,
  '/blog/maths-anxiety-teenagers-signs-causes-help': loadMathsAnxietyTeenagersBlog,
  '/blogs/why-students-freeze-exam-questions-scaffolding-trap': loadWhyStudentsFreezeExamQuestionsBlog,
  '/blog/why-students-freeze-exam-questions-scaffolding-trap': loadWhyStudentsFreezeExamQuestionsBlog,
  '/sciences': loadSciencesPage,

  '/maths-tutor-abu-dhabi': loadMathematicsLanding,
  '/physics-tutor-abu-dhabi': loadPhysicsLanding,
  '/chemistry-tutor-abu-dhabi': loadChemistryLandingPage,
  '/biology-tutor-abu-dhabi': loadBiologyLanding,
  '/igcse-tutor-abu-dhabi': loadIGCSETutorLanding,
  '/gcse-tutor-abu-dhabi': loadGCSETutorLanding,
  '/gcse-tutor-dubai': loadGCSETutorDubaiLanding,
  '/igcse-tutor-dubai': loadIgcseTutorDubaiLanding,
  '/maths-tutor-dubai': loadMathsTutorDubaiLanding,
  '/physics-tutor-dubai': loadPhysicsTutorDubaiLanding,
  '/chemistry-tutor-dubai': loadChemistryTutorDubaiLanding,
  '/biology-tutor-dubai': loadBiologyTutorDubaiLanding,
  '/a-level-tutor-dubai': loadALevelTutorDubaiPage,
  '/a-level-tutor-abu-dhabi': loadALevelTutorLanding,
  '/a-level-tutor-al-ain': loadALevelTutorAlAinPage,
  '/al-ain/igcse-tutor-al-ain': loadIGCSETutorAlAinPage,
  '/igcse-tutor-al-ain': loadIGCSETutorAlAinPage,
  '/gcse-tutor-al-ain': loadGCSETutorAlAinPage,
  '/ib-tutor-al-ain': loadIBTutorAlAinPage,
  '/maths-tutor-al-ain': loadMathsTutorAlAinPage,
  '/physics-tutor-al-ain': loadPhysicsTutorAlAinPage,
  '/chemistry-tutor-al-ain': loadChemistryTutorAlAinPage,
  '/biology-tutor-al-ain': loadBiologyTutorAlAinPage,
  '/gcse-english-tutor-dubai': loadGCSEEnglishTutorDubaiPage,
  '/maths-tutor-sharjah': loadMathsTutorSharjahPage,
  '/ib-tutor-abu-dhabi': loadIBTutorLanding,
  '/curriculum/ib-tutor-dubai': loadIBTutorDubaiLanding,
  '/ib-tutor-dubai': loadIBTutorDubaiLanding,
  '/editorial': loadEditorialPage,
  '/authors/saira-s': loadAuthorPage,
  '/authors/nimra-shahzada': loadAuthorPage,
  '/authors/nida-iqbal': loadAuthorPage,
  '/authors/ustaad-subject-specialists': loadAuthorPage,
  '/privacy': loadPrivacyPage,
  '/terms': loadTermsPage,
  '/blogs/academic-exam-skills': loadAcademicBlogsPage,
  '/blogs/psychology-of-learning': loadPsychologyBlogsPage,
  '/blogs/parent-guidance': loadParentGuidanceBlogsPage,
};

const App = lazy(loadApp);
const AboutPage = lazy(loadAboutPage);
const CurriculumPage = lazy(loadCurriculumPage);
const AmericanCurriculumPage = lazy(loadAmericanCurriculumPage);
const BritishCurriculumPage = lazy(loadBritishCurriculumPage);
const IBCurriculumPage = lazy(loadIBCurriculumPage);
const IGCSEPage = lazy(loadIGCSEPage);
const GCSEPage = lazy(loadGCSEPage);
const ALevelPage = lazy(loadALevelPage);
const MiddleSchoolPage = lazy(loadMiddleSchoolPage);
const HighSchoolPage = lazy(loadHighSchoolPage);
const APPage = lazy(loadAPPage);
const MYPPage = lazy(loadMYPPage);
const DPSLPage = lazy(loadDPSLPage);
const DPHLPage = lazy(loadDPHLPage);
const SubjectsPage = lazy(loadSubjectsPage);
const TutorsPage = lazy(loadTutorsPage);
const TutorProfilePage = lazy(loadTutorProfilePage);
const ContactPage = lazy(loadContactPage);
const PhysicsPage = lazy(loadPhysicsPage);
const BusinessPage = lazy(loadBusinessPage);
const BiologyPage = lazy(loadBiologyPage);
const MathsPage = lazy(loadMathsPage);
const StatisticsPage = lazy(loadStatisticsPage);
const EnglishPage = lazy(loadEnglishPage);
const EconomicsPage = lazy(loadEconomicsPage);
const FinancePage = lazy(loadFinancePage);
const AccountingPage = lazy(loadAccountingPage);
const EngineeringPage = lazy(loadEngineeringPage);
const ChemistryPage = lazy(loadChemistryPage);
const ExamPreparationPage = lazy(loadExamPreparationPage);
const HowItWorksPage = lazy(loadHowItWorksPage);
const BlogsPage = lazy(loadBlogsPage);
const IGCSEBiology6MarkBlog = lazy(loadIGCSEBiology6MarkBlog);
const IGCSEMathsLowMarksBlog = lazy(loadIGCSEMathsLowMarksBlog);
const SillyMistakesMathsExamsBlog = lazy(loadSillyMistakesMathsExamsBlog);
const ExamPanicBlog = lazy(loadExamPanicBlog);
const UAEExamsReturnBlog = lazy(loadUAEExamsReturnBlog);
const ExamStaminaBlog = lazy(loadExamStaminaBlog);
const GCSERevisionTipsParentsBlog = lazy(loadGCSERevisionTipsParentsBlog);
const MathematicsLanding = lazy(loadMathematicsLanding);
const PhysicsLanding = lazy(loadPhysicsLanding);
const ChemistryLandingPage = lazy(loadChemistryLandingPage);
const SciencesPage = lazy(loadSciencesPage);
const PrivacyPage = lazy(loadPrivacyPage);
const TermsPage = lazy(loadTermsPage);
const EditorialPage = lazy(loadEditorialPage);
const AuthorPage = lazy(loadAuthorPage);
const PhysicsUnderstandingMarksBlog = lazy(loadPhysicsUnderstandingMarksBlog);
const IGCSEPhysicsFormulasBlog = lazy(loadIGCSEPhysicsFormulasBlog);
const ChemistryFadesBlog = lazy(loadChemistryFadesBlog);
const EarlySignsChemistryBlog = lazy(loadEarlySignsChemistryBlog);
const ReadSchoolReportCardBlog = lazy(loadReadSchoolReportCardBlog);
const HirePrivateTutorAbuDhabiBlog = lazy(loadHirePrivateTutorAbuDhabiBlog);
const PrivateTutoringParentGuideBlog = lazy(loadPrivateTutoringParentGuideBlog);
const IGCSEvsGCSEBlog = lazy(loadIGCSEvsGCSEBlog);
const ALevelIndependentThinkingBlog = lazy(loadALevelIndependentThinkingBlog);
const IGCSEPreparationPastPapersBlog = lazy(loadIGCSEPreparationPastPapersBlog);
const MockExamsUAEBlog = lazy(loadMockExamsUAEBlog);
const WhatDoesGradientMeanBlog = lazy(loadWhatDoesGradientMeanBlog);
const IllusionOfCompetenceBlog = lazy(loadIllusionOfCompetenceBlog);
const CommandWordsBlog = lazy(loadCommandWordsBlog);
const SleepAndMemoryBlog = lazy(loadSleepAndMemoryBlog);
const WhatDoesYInterceptMeanBlog = lazy(loadWhatDoesYInterceptMeanBlog);
const HomeworkHelpBalanceBlog = lazy(loadHomeworkHelpBalanceBlog);
const WhyTeenagersProcrastinateBlog = lazy(loadWhyTeenagersProcrastinateBlog);
const ParentTeacherMeetingBlog = lazy(loadParentTeacherMeetingBlog);
const MathsAnxietyTeenagersBlog = lazy(loadMathsAnxietyTeenagersBlog);
const WhyStudentsFreezeExamQuestionsBlog = lazy(loadWhyStudentsFreezeExamQuestionsBlog);
const HowToReadExaminerReportsBlog = lazy(loadHowToReadExaminerReportsBlog);
const WinterBreakRevisionPlanBlog = lazy(loadWinterBreakRevisionPlanBlog);
const ChatGPTForStudyingBlog = lazy(loadChatGPTForStudyingBlog);
const AreaUnderGraphBlog = lazy(loadAreaUnderGraphBlog);
const ChooseIGCSESubjectsBlog = lazy(loadChooseIGCSESubjectsBlog);
const WhatIsIGCSEBlog = lazy(loadWhatIsIGCSEBlog);
const IBExamsGradeBoundariesBlog = lazy(loadIBExamsGradeBoundariesBlog);
const PhoneDistractionStudyingBlog = lazy(loadPhoneDistractionStudyingBlog);
const HowToStudyDuringRamadanBlog = lazy(loadHowToStudyDuringRamadanBlog);
const DoesMusicHelpYouStudyBlog = lazy(loadDoesMusicHelpYouStudyBlog);
const ALevelVsIBBlog = lazy(loadALevelVsIBBlog);
const ChooseALevelSubjectsBlog = lazy(loadChooseALevelSubjectsBlog);
const AmericanToBritishCurriculumBlog = lazy(loadAmericanToBritishCurriculumBlog);
const Cat4ResultsExplainedBlog = lazy(loadCat4ResultsExplainedBlog);
const IBBiologyIAResearchQuestionBlog = lazy(loadIBBiologyIAResearchQuestionBlog);
const LineOfBestFitBlog = lazy(loadLineOfBestFitBlog);
const PercentageUncertaintyBlog = lazy(loadPercentageUncertaintyBlog);
const MolesCalculationBlog = lazy(loadMolesCalculationBlog);
const IgcseResultsJanuary2027Blog = lazy(loadIgcseResultsJanuary2027Blog);
const IgcseMathsFormulaSheetBlog = lazy(loadIgcseMathsFormulaSheetBlog);
const BiologyLanding = lazy(loadBiologyLanding);

const IGCSETutorLanding = lazy(loadIGCSETutorLanding);
const GCSETutorLanding = lazy(loadGCSETutorLanding);
const GCSETutorDubaiLanding = lazy(loadGCSETutorDubaiLanding);
const IgcseTutorDubaiLanding = lazy(loadIgcseTutorDubaiLanding);
const MathsTutorDubaiLanding = lazy(loadMathsTutorDubaiLanding);
const PhysicsTutorDubaiLanding = lazy(loadPhysicsTutorDubaiLanding);
const ChemistryTutorDubaiLanding = lazy(loadChemistryTutorDubaiLanding);
const BiologyTutorDubaiLanding = lazy(loadBiologyTutorDubaiLanding);
const ALevelTutorDubaiPage = lazy(loadALevelTutorDubaiPage);
const ALevelTutorLanding = lazy(loadALevelTutorLanding);
const ALevelTutorAlAinPage = lazy(loadALevelTutorAlAinPage);
const IGCSETutorAlAinPage = lazy(loadIGCSETutorAlAinPage);
const GCSETutorAlAinPage = lazy(loadGCSETutorAlAinPage);
const IBTutorAlAinPage = lazy(loadIBTutorAlAinPage);
const MathsTutorAlAinPage = lazy(loadMathsTutorAlAinPage);
const PhysicsTutorAlAinPage = lazy(loadPhysicsTutorAlAinPage);
const ChemistryTutorAlAinPage = lazy(loadChemistryTutorAlAinPage);
const BiologyTutorAlAinPage = lazy(loadBiologyTutorAlAinPage);
const GCSEEnglishTutorDubaiPage = lazy(loadGCSEEnglishTutorDubaiPage);
const MathsTutorSharjahPage = lazy(loadMathsTutorSharjahPage);
const IBTutorLanding = lazy(loadIBTutorLanding);
const IBTutorDubaiLanding = lazy(loadIBTutorDubaiLanding);
const AcademicBlogsPage = lazy(loadAcademicBlogsPage);
const PsychologyBlogsPage = lazy(loadPsychologyBlogsPage);
const ParentGuidanceBlogsPage = lazy(loadParentGuidanceBlogsPage);

/* Arabic pages live under /ar/ and use the same routes, so the router runs with "/ar" as its base. */
const IS_ARABIC = typeof window !== 'undefined' && isArabicPath(window.location.pathname);

function normalizePath(pathname: string): string {
  const trimmed = stripLang(pathname).replace(/\/+$/, '');
  return trimmed || '/';
}

async function preloadCurrentRoute() {
  const loader = PAGE_LOADERS[normalizePath(window.location.pathname)];
  if (loader) await loader();
}

const NotFound = () => (
  <div style={{ padding: '50px', textAlign: 'center', fontFamily: 'Georgia, serif', color: '#0a1f3d' }}>
    <h1>Page not found</h1>
    <p>This URL is not a published page on Ustaad.</p>
    <p><a href="/">Return to homepage</a></p>
  </div>
);

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      // The readable pre-rendered page is still on screen: keep it instead of an error message.
      if (isPrerenderShown()) return null;
      return (
        <div style={{ padding: '50px', textAlign: 'center' }}>
          <h1>Something went wrong</h1>
          <p>Please refresh the page or try again later.</p>
          <a href="/">Go Home</a>
        </div>
      );
    }
    return this.props.children;
  }
}

/** First child of the page boundary: its layout effect runs when the page is ready, before the browser paints. */
function ShowWhenReady() {
  useLayoutEffect(() => {
    if (!isPrerenderShown()) return;
    if (IS_ARABIC) translateBeforePaint(document.getElementById('root')!);
    showLivePage();
  }, []);
  return null;
}

function AppRoutes() {
  return (
    <Suspense fallback={null}>
      <ShowWhenReady />
      <Routes>
          <Route path="/"                                    element={<App />} />
          <Route path="/about"                               element={<AboutPage />} />
          <Route path="/curriculum"                          element={<CurriculumPage />} />
          <Route path="/american-curriculum"                 element={<AmericanCurriculumPage />} />
          <Route path="/british-curriculum"                  element={<BritishCurriculumPage />} />
          <Route path="/ib-curriculum"                       element={<IBCurriculumPage />} />
          <Route path="/igcse"                               element={<IGCSEPage />} />
          <Route path="/gcse"                               element={<GCSEPage />} />
          <Route path="/a-level"                             element={<ALevelPage />} />
          <Route path="/middle-school"                       element={<MiddleSchoolPage />} />
          <Route path="/high-school"                         element={<HighSchoolPage />} />
          <Route path="/ap"                                  element={<APPage />} />
          <Route path="/myp"                                 element={<MYPPage />} />
          <Route path="/dp-sl"                               element={<DPSLPage />} />
          <Route path="/dp-hl"                               element={<DPHLPage />} />
          <Route path="/subjects"                            element={<SubjectsPage />} />
          <Route path="/tutors"                              element={<TutorsPage />} />
          <Route path="/tutors/tabraiz-khan"                 element={<TutorProfilePage tutorSlug="tabraiz-khan" />} />
          <Route path="/tutors/fahad-khan"                   element={<TutorProfilePage tutorSlug="fahad-khan" />} />
          <Route path="/contact"                             element={<ContactPage />} />
          <Route path="/physics"                             element={<PhysicsPage />} />
          <Route path="/business"                            element={<BusinessPage />} />
          <Route path="/biology"                             element={<BiologyPage />} />
          <Route path="/maths"                               element={<MathsPage />} />
          <Route path="/statistics"                          element={<StatisticsPage />} />
          <Route path="/english"                             element={<EnglishPage />} />
          <Route path="/economics"                           element={<EconomicsPage />} />
          <Route path="/finance"                             element={<FinancePage />} />
          <Route path="/accounting"                          element={<AccountingPage />} />
          <Route path="/engineering"                         element={<EngineeringPage />} />
          <Route path="/chemistry"                           element={<ChemistryPage />} />
          <Route path="/exam-preparation"                    element={<ExamPreparationPage />} />
          <Route path="/how-it-works"                        element={<HowItWorksPage />} />
          <Route path="/blogs"                               element={<BlogsPage />} />
          <Route path="/blogs/academic-exam-skills"          element={<AcademicBlogsPage />} />
          <Route path="/blogs/psychology-of-learning"        element={<PsychologyBlogsPage />} />
          <Route path="/blogs/parent-guidance"               element={<ParentGuidanceBlogsPage />} />
          <Route path="/blogs/why-igcse-biology-students-lose-marks-on-6-mark-questions"element={<IGCSEBiology6MarkBlog />} />
          <Route path="/blogs/igcse-maths-revision-low-marks"element={<IGCSEMathsLowMarksBlog />} />
          <Route path="/blogs/silly-mistakes-maths-exams"    element={<SillyMistakesMathsExamsBlog />} />
          <Route path="/blogs/exam-panic-before-exams-uae"   element={<ExamPanicBlog />} />
          <Route path="/blogs/uae-exams-return-students-never-sat-one" element={<UAEExamsReturnBlog />} />
          <Route path="/blogs/exam-stamina-uae-students"      element={<ExamStaminaBlog />} />
          <Route path="/blogs/physics-understanding-vs-marks" element={<PhysicsUnderstandingMarksBlog />} />
          <Route path="/blogs/igcse-physics-formulas-exam"  element={<IGCSEPhysicsFormulasBlog />} />
          <Route path="/blogs/why-chemistry-fades-from-memory" element={<ChemistryFadesBlog />} />
          <Route path="/blogs/early-signs-chemistry-help-uae" element={<EarlySignsChemistryBlog />} />
          <Route path="/blogs/read-uae-school-report-card" element={<ReadSchoolReportCardBlog />} />
          <Route path="/blogs/10-questions-hiring-private-tutor-abu-dhabi" element={<HirePrivateTutorAbuDhabiBlog />} />
          <Route path="/blogs/private-tutoring-uae-parent-guide" element={<PrivateTutoringParentGuideBlog />} />
          <Route path="/blogs/igcse-vs-gcse-curriculum-differences-uae" element={<IGCSEvsGCSEBlog />} />
          <Route path="/blogs/a-level-tutoring-uae-independent-thinking" element={<ALevelIndependentThinkingBlog />} />
          <Route path="/blogs/igcse-preparation-past-papers-final-step" element={<IGCSEPreparationPastPapersBlog />} />
          <Route path="/blogs/gcse-revision-tips-uae-parents" element={<GCSERevisionTipsParentsBlog />} />
          <Route path="/blogs/mock-exams-uae-not-what-they-were" element={<MockExamsUAEBlog />} />
          <Route path="/blogs/what-does-gradient-mean-maths-physics" element={<WhatDoesGradientMeanBlog />} />
          <Route path="/blogs/illusion-of-competence-revision-false-confidence" element={<IllusionOfCompetenceBlog />} />
          <Route path="/blogs/command-words-igcse-a-level-exams" element={<CommandWordsBlog />} />
          <Route path="/blogs/sleep-and-memory-why-all-nighters-backfire" element={<SleepAndMemoryBlog />} />
          <Route path="/blog/sleep-and-memory-why-all-nighters-backfire" element={<SleepAndMemoryBlog />} />
          <Route path="/blogs/what-does-y-intercept-mean-maths" element={<WhatDoesYInterceptMeanBlog />} />
          <Route path="/blogs/how-much-should-parents-help-with-homework" element={<HomeworkHelpBalanceBlog />} />
          <Route path="/blog/how-much-should-parents-help-with-homework" element={<HomeworkHelpBalanceBlog />} />
          <Route path="/blogs/why-teenagers-procrastinate-on-revision" element={<WhyTeenagersProcrastinateBlog />} />
          <Route path="/blog/why-teenagers-procrastinate-on-revision" element={<WhyTeenagersProcrastinateBlog />} />
          <Route path="/blogs/parent-teacher-meeting-questions-uae" element={<ParentTeacherMeetingBlog />} />
          <Route path="/blog/parent-teacher-meeting-questions-uae" element={<ParentTeacherMeetingBlog />} />
          <Route path="/blogs/maths-anxiety-teenagers-signs-causes-help" element={<MathsAnxietyTeenagersBlog />} />
          <Route path="/blog/maths-anxiety-teenagers-signs-causes-help" element={<MathsAnxietyTeenagersBlog />} />
          <Route path="/blogs/why-students-freeze-exam-questions-scaffolding-trap" element={<WhyStudentsFreezeExamQuestionsBlog />} />
          <Route path="/blog/why-students-freeze-exam-questions-scaffolding-trap" element={<WhyStudentsFreezeExamQuestionsBlog />} />
          <Route path="/blogs/how-to-read-examiner-reports-igcse-a-level" element={<HowToReadExaminerReportsBlog />} />
          <Route path="/blog/how-to-read-examiner-reports-igcse-a-level" element={<HowToReadExaminerReportsBlog />} />
          <Route path="/blogs/winter-break-revision-plan-uae-students" element={<WinterBreakRevisionPlanBlog />} />
          <Route path="/blog/winter-break-revision-plan-uae-students" element={<WinterBreakRevisionPlanBlog />} />
          <Route path="/blogs/chatgpt-for-studying-does-ai-hurt-memory" element={<ChatGPTForStudyingBlog />} />
          <Route path="/blog/chatgpt-for-studying-does-ai-hurt-memory" element={<ChatGPTForStudyingBlog />} />
          <Route path="/blogs/area-under-graph-meaning-physics-maths" element={<AreaUnderGraphBlog />} />
          <Route path="/blog/area-under-graph-meaning-physics-maths" element={<AreaUnderGraphBlog />} />
          <Route path="/blogs/what-is-igcse-full-form-meaning-uae" element={<WhatIsIGCSEBlog />} />
          <Route path="/blogs/ib-exams-grade-boundaries-uae" element={<IBExamsGradeBoundariesBlog />} />
          <Route path="/blogs/phone-distraction-while-studying-uae" element={<PhoneDistractionStudyingBlog />} />
          <Route path="/blogs/how-to-study-during-ramadan-uae" element={<HowToStudyDuringRamadanBlog />} />
          <Route path="/blogs/does-music-help-you-study" element={<DoesMusicHelpYouStudyBlog />} />
          <Route path="/blogs/a-level-vs-ib-uae" element={<ALevelVsIBBlog />} />
          <Route path="/blogs/how-to-choose-a-level-subjects-uae" element={<ChooseALevelSubjectsBlog />} />
          <Route path="/blogs/american-to-british-curriculum-uae" element={<AmericanToBritishCurriculumBlog />} />
          <Route path="/blogs/cat4-test-results-explained-uae" element={<Cat4ResultsExplainedBlog />} />
          <Route path="/blogs/ib-biology-ia-research-question" element={<IBBiologyIAResearchQuestionBlog />} />
          <Route path="/blogs/how-to-draw-line-of-best-fit" element={<LineOfBestFitBlog />} />
          <Route path="/blogs/how-to-calculate-percentage-uncertainty-physics" element={<PercentageUncertaintyBlog />} />
          <Route path="/blogs/how-to-calculate-moles-chemistry" element={<MolesCalculationBlog />} />
          <Route path="/blogs/igcse-results-january-2027" element={<IgcseResultsJanuary2027Blog />} />
          <Route path="/blogs/igcse-maths-formula-sheet" element={<IgcseMathsFormulaSheetBlog />} />
          <Route path="/blogs/how-to-choose-igcse-subjects-uae" element={<ChooseIGCSESubjectsBlog />} />
          <Route path="/blog/how-to-choose-igcse-subjects-uae" element={<ChooseIGCSESubjectsBlog />} />
          <Route path="/sciences"                            element={<SciencesPage />} />

          <Route path="/maths-tutor-abu-dhabi"               element={<MathematicsLanding />} />
          <Route path="/physics-tutor-abu-dhabi"             element={<PhysicsLanding />} />
          <Route path="/chemistry-tutor-abu-dhabi"           element={<ChemistryLandingPage />} />
          <Route path="/biology-tutor-abu-dhabi"             element={<BiologyLanding />} />
          <Route path="/igcse-tutor-abu-dhabi"               element={<IGCSETutorLanding />} />
          <Route path="/gcse-tutor-abu-dhabi"                element={<GCSETutorLanding />} />
          <Route path="/gcse-tutor-dubai"                     element={<GCSETutorDubaiLanding />} />
          <Route path="/igcse-tutor-dubai"                    element={<IgcseTutorDubaiLanding />} />
          <Route path="/maths-tutor-dubai"                    element={<MathsTutorDubaiLanding />} />
          <Route path="/physics-tutor-dubai"                  element={<PhysicsTutorDubaiLanding />} />
          <Route path="/chemistry-tutor-dubai"                element={<ChemistryTutorDubaiLanding />} />
          <Route path="/subjects/biology-tutor-dubai"         element={<Navigate to="/biology-tutor-dubai" replace />} />
          <Route path="/biology-tutor-dubai"                  element={<BiologyTutorDubaiLanding />} />
          <Route path="/a-level-tutor-dubai"                  element={<ALevelTutorDubaiPage />} />
          <Route path="/a-level-tutor-abu-dhabi"             element={<ALevelTutorLanding />} />
          <Route path="/a-level-tutor-al-ain"                 element={<ALevelTutorAlAinPage />} />
          <Route path="/al-ain/igcse-tutor-al-ain"             element={<Navigate to="/igcse-tutor-al-ain" replace />} />
            <Route path="/igcse-a-level"                         element={<Navigate to="/igcse" replace />} />
            <Route path="/igcse-a-levels"                        element={<Navigate to="/igcse" replace />} />
            <Route path="/a-levels"                              element={<Navigate to="/a-level" replace />} />
          <Route path="/igcse-tutor-al-ain"                    element={<IGCSETutorAlAinPage />} />
          <Route path="/gcse-tutor-al-ain"                     element={<GCSETutorAlAinPage />} />
          <Route path="/ib-tutor-al-ain"                       element={<IBTutorAlAinPage />} />
          <Route path="/maths-tutor-al-ain"                    element={<MathsTutorAlAinPage />} />
          <Route path="/physics-tutor-al-ain"                  element={<PhysicsTutorAlAinPage />} />
          <Route path="/chemistry-tutor-al-ain"                element={<ChemistryTutorAlAinPage />} />
          <Route path="/biology-tutor-al-ain"                  element={<BiologyTutorAlAinPage />} />
          <Route path="/gcse-english-tutor-dubai"              element={<GCSEEnglishTutorDubaiPage />} />
          <Route path="/maths-tutor-sharjah"                   element={<MathsTutorSharjahPage />} />
          <Route path="/ib-tutor-abu-dhabi"                  element={<IBTutorLanding />} />
          <Route path="/curriculum/ib-tutor-dubai"           element={<Navigate to="/ib-tutor-dubai" replace />} />
          <Route path="/ib-tutor-dubai"                      element={<IBTutorDubaiLanding />} />
          <Route path="/editorial"                           element={<EditorialPage />} />
          <Route path="/authors/saira-s"                     element={<AuthorPage />} />
          <Route path="/authors/nimra-shahzada"              element={<AuthorPage />} />
          <Route path="/authors/nida-iqbal"                  element={<AuthorPage />} />
          <Route path="/authors/ustaad-subject-specialists"  element={<AuthorPage />} />
          <Route path="/privacy"                             element={<PrivacyPage />} />
          <Route path="/terms"                               element={<TermsPage />} />
          <Route path="*"                                    element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

const AppTree = (
  <ErrorBoundary>
    <HelmetProvider>
      <BrowserRouter basename={IS_ARABIC ? AR_PREFIX : undefined}>
        <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  </ErrorBoundary>
);

async function bootstrap() {
  const container = document.getElementById("root")!;
  const path = normalizePath(window.location.pathname);

  // A visitor who chose Arabic before is sent to the Arabic version of an English page.
  if (!IS_ARABIC && prefersArabic()) {
    if (PAGE_LOADERS[path]) {
      const { search, hash } = window.location;
      window.location.replace(toArabicPath(path) + search + hash);
      return;
    }
    // No Arabic version of this address: show it in English.
    const h = document.documentElement;
    h.classList.remove('ar-pending', 'lang-ar');
    h.lang = 'en';
    h.dir = 'ltr';
  }

  if (container.innerHTML.trim() === "") {
    createRoot(container).render(AppTree);
    return;
  }

  // The pre-rendered page stays on screen until the live one is ready (see lib/firstPaint).
  await Promise.all([preloadCurrentRoute(), IS_ARABIC ? preloadArabic(window.location.pathname) : null]);
  createRoot(holdPrerender(container)).render(AppTree);
}

bootstrap();
