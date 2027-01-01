import { renderToString } from "react-dom/server";
import { StaticRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ROUTES } from "./routes.config.ts";

// Component imports - keep alphabetized for maintainability
import ALevelPage from "./app/ALevelPage.tsx";
import AboutPage from "./app/AboutPage.tsx";
import AccountingPage from "./app/AccountingPage.tsx";
import AmericanCurriculumPage from "./app/AmericanCurriculumPage.tsx";
import APPage from "./app/APPage.tsx";
import App from "./app/App.tsx";
import AcademicBlogsPage from "./app/AcademicBlogsPage.tsx";
import BiologyPage from "./app/BiologyPage.tsx";
import BlogsPage from "./app/BlogsPage.tsx";
import BritishCurriculumPage from "./app/BritishCurriculumPage.tsx";
import BusinessPage from "./app/BusinessPage.tsx";
import ChemistryPage from "./app/ChemistryPage.tsx";
import ContactPage from "./app/ContactPage.tsx";
import CurriculumPage from "./app/CurriculumPage.tsx";
import DPHLPage from "./app/DPHLPage.tsx";
import DPSLPage from "./app/DPSLPage.tsx";
import EconomicsPage from "./app/EconomicsPage.tsx";
import EngineeringPage from "./app/EngineeringPage.tsx";
import EnglishPage from "./app/EnglishPage.tsx";
import ExamPreparationPage from "./app/ExamPreparationPage.tsx";
import FinancePage from "./app/FinancePage.tsx";
import GCSEPage from "./app/GCSEPage.tsx";
import GCSERevisionTipsParentsBlog from "./app/GCSERevisionTipsParentsBlog.tsx";
import HighSchoolPage from "./app/HighSchoolPage.tsx";
import HowItWorksPage from "./app/HowItWorksPage.tsx";
import IBCurriculumPage from "./app/IBCurriculumPage.tsx";
import ExamPanicBlog from "./app/ExamPanicBlog.tsx";
import UAEExamsReturnBlog from "./app/UAEExamsReturnBlog.tsx";
import ExamStaminaBlog from "./app/ExamStaminaBlog.tsx";
import IGCSEMathsLowMarksBlog from "./app/IGCSEMathsLowMarksBlog.tsx";
import SillyMistakesMathsExamsBlog from "./app/SillyMistakesMathsExamsBlog.tsx";
import IGCSEBiology6MarkBlog from "./app/IGCSEBiology6MarkBlog.tsx";
import IGCSEPage from "./app/IGCSEPage.tsx";
import ChemistryLandingPage from "./app/ChemistryLandingPage.tsx";
import ChemistryFadesBlog from "./app/ChemistryFadesBlog.tsx";
import EarlySignsChemistryBlog from "./app/EarlySignsChemistryBlog.tsx";
import ReadSchoolReportCardBlog from "./app/ReadSchoolReportCardBlog.tsx";
import HirePrivateTutorAbuDhabiBlog from "./app/HirePrivateTutorAbuDhabiBlog.tsx";
import PrivateTutoringParentGuideBlog from "./app/PrivateTutoringParentGuideBlog.tsx";
import ALevelIndependentThinkingBlog from "./app/ALevelIndependentThinkingBlog.tsx";
import IGCSEPreparationPastPapersBlog from "./app/IGCSEPreparationPastPapersBlog.tsx";
import MockExamsUAEBlog from "./app/MockExamsUAEBlog.tsx";
import WhatDoesGradientMeanBlog from "./app/WhatDoesGradientMeanBlog.tsx";
import WhatDoesYInterceptMeanBlog from "./app/WhatDoesYInterceptMeanBlog.tsx";
import IllusionOfCompetenceBlog from "./app/IllusionOfCompetenceBlog.tsx";
import IGCSEvsGCSEBlog from "./app/IGCSEvsGCSEBlog.tsx";
import HomeworkHelpBalanceBlog from "./app/HomeworkHelpBalanceBlog.tsx";
import WhyTeenagersProcrastinateBlog from "./app/WhyTeenagersProcrastinateBlog.tsx";
import ParentTeacherMeetingBlog from "./app/ParentTeacherMeetingBlog.tsx";
import MathsAnxietyTeenagersBlog from "./app/MathsAnxietyTeenagersBlog.tsx";
import WhyStudentsFreezeExamQuestionsBlog from "./app/WhyStudentsFreezeExamQuestionsBlog.tsx";
import HowToReadExaminerReportsBlog from "./app/HowToReadExaminerReportsBlog.tsx";
import WinterBreakRevisionPlanBlog from "./app/WinterBreakRevisionPlanBlog.tsx";
import ChatGPTForStudyingBlog from "./app/ChatGPTForStudyingBlog.tsx";
import AreaUnderGraphBlog from "./app/AreaUnderGraphBlog.tsx";
import ChooseIGCSESubjectsBlog from "./app/ChooseIGCSESubjectsBlog.tsx";
import WhatIsIGCSEBlog from "./app/WhatIsIGCSEBlog.tsx";
import IBExamsGradeBoundariesBlog from "./app/IBExamsGradeBoundariesBlog.tsx";
import PhoneDistractionStudyingBlog from "./app/PhoneDistractionStudyingBlog.tsx";
import HowToStudyDuringRamadanBlog from "./app/HowToStudyDuringRamadanBlog.tsx";
import DoesMusicHelpYouStudyBlog from "./app/DoesMusicHelpYouStudyBlog.tsx";
import ALevelVsIBBlog from "./app/ALevelVsIBBlog.tsx";
import ChooseALevelSubjectsBlog from "./app/ChooseALevelSubjectsBlog.tsx";
import AmericanToBritishCurriculumBlog from "./app/AmericanToBritishCurriculumBlog.tsx";
import Cat4ResultsExplainedBlog from "./app/Cat4ResultsExplainedBlog.tsx";
import IBBiologyIAResearchQuestionBlog from "./app/IBBiologyIAResearchQuestionBlog.tsx";
import LineOfBestFitBlog from "./app/LineOfBestFitBlog.tsx";
import PercentageUncertaintyBlog from "./app/PercentageUncertaintyBlog.tsx";
import MolesCalculationBlog from "./app/MolesCalculationBlog.tsx";
import IgcseResultsJanuary2027Blog from "./app/IgcseResultsJanuary2027Blog.tsx";
import IgcseMathsFormulaSheetBlog from "./app/IgcseMathsFormulaSheetBlog.tsx";

import MathematicsLanding from "./app/MathematicsLanding.tsx";
import MathsPage from "./app/MathsPage.tsx";
import MiddleSchoolPage from "./app/MiddleSchoolPage.tsx";
import MYPPage from "./app/MYPPage.tsx";
import ParentGuidanceBlogsPage from "./app/ParentGuidanceBlogsPage.tsx";
import PhysicsLanding from "./app/PhysicsLanding.tsx";
import PhysicsPage from "./app/PhysicsPage.tsx";
import PsychologyBlogsPage from "./app/PsychologyBlogsPage.tsx";
import PhysicsUnderstandingMarksBlog from "./app/PhysicsUnderstandingMarksBlog.tsx";
import IGCSEPhysicsFormulasBlog from "./app/IGCSEPhysicsFormulasBlog.tsx";
import CommandWordsBlog from "./app/CommandWordsBlog.tsx";
import SleepAndMemoryBlog from "./app/SleepAndMemoryBlog.tsx";
import PrivacyPage from "./app/PrivacyPage.tsx";
import TermsPage from "./app/TermsPage.tsx";
import SciencesPage from "./app/SciencesPage.tsx";
import StatisticsPage from "./app/StatisticsPage.tsx";
import SubjectsPage from "./app/SubjectsPage.tsx";
import TutorsPage from "./app/TutorsPage.tsx";
import EditorialPage from "./app/EditorialPage.tsx";
import AuthorPage from "./app/AuthorPage.tsx";
import BiologyTutorAbuDhabiPage from "./app/BiologyTutorAbuDhabiPage.tsx";
import IGCSETutorLanding from "./app/IGCSETutorAbuDhabiPage.tsx";
import GCSETutorLanding from "./app/GCSETutorAbuDhabiPage.tsx";
import GCSETutorDubaiLanding from "./app/GCSETutorDubaiPage.tsx";
import IgcseTutorDubaiLanding from "./app/IgcseTutorDubaiPage.tsx";
import MathsTutorDubaiLanding from "./app/MathsTutorDubaiPage.tsx";
import PhysicsTutorDubaiPage from "./app/PhysicsTutorDubaiPage.tsx";
import ChemistryTutorDubaiPage from "./app/ChemistryTutorDubaiPage.tsx";
import BiologyTutorDubaiPage from "./app/BiologyTutorDubaiPage.tsx";
import ALevelTutorLanding from "./app/ALevelTutorAbuDhabiPage.tsx";
import ALevelTutorAlAinPage from "./app/ALevelTutorAlAinPage.tsx";
import IGCSETutorAlAinPage from "./app/IGCSETutorAlAinPage.tsx";
import GCSETutorAlAinPage from "./app/GCSETutorAlAinPage.tsx";
import IBTutorAlAinPage from "./app/IBTutorAlAinPage.tsx";
import MathsTutorAlAinPage from "./app/MathsTutorAlAinPage.tsx";
import PhysicsTutorAlAinPage from "./app/PhysicsTutorAlAinPage.tsx";
import ChemistryTutorAlAinPage from "./app/ChemistryTutorAlAinPage.tsx";
import BiologyTutorAlAinPage from "./app/BiologyTutorAlAinPage.tsx";
import GCSEEnglishTutorDubaiPage from "./app/GCSEEnglishTutorDubaiPage.tsx";
import MathsTutorSharjahPage from "./app/MathsTutorSharjahPage.tsx";
import ALevelTutorDubaiPage from "./app/ALevelTutorDubaiPage.tsx";
import IBTutorAbuDhabiPage from "./app/IBTutorAbuDhabiPage.tsx";
import IBTutorDubaiPage from "./app/IBTutorDubaiPage.tsx";
import TutorProfilePage from "./app/TutorProfilePage.tsx";

// Component registry - maps component names to actual components
const COMPONENT_REGISTRY: Record<string, React.ComponentType> = {
  App,
  AboutPage,
  ALevelPage,
  ALevelTutorDubaiPage,
  ALevelIndependentThinkingBlog,
  IGCSEPreparationPastPapersBlog,
  AccountingPage,
  AcademicBlogsPage,
  AmericanCurriculumPage,
  APPage,
  AuthorPage,
  TutorProfilePage,
  BiologyTutorAbuDhabiPage,
  IBTutorAbuDhabiPage,
  IBTutorDubaiPage,
  BiologyPage,
  BlogsPage,
  BritishCurriculumPage,
  BusinessPage,
  ChemistryFadesBlog,
  EarlySignsChemistryBlog,
  ReadSchoolReportCardBlog,
  HirePrivateTutorAbuDhabiBlog,
  PrivateTutoringParentGuideBlog,
  ChemistryPage,
  ContactPage,
  CurriculumPage,
  DPHLPage,
  DPSLPage,
  EconomicsPage,
  EditorialPage,
  EngineeringPage,
  EnglishPage,
  ExamPreparationPage,
  FinancePage,
  GCSEPage,
  GCSERevisionTipsParentsBlog,
  HighSchoolPage,
  HowItWorksPage,
  IBCurriculumPage,
  ChemistryLandingPage,
  ExamPanicBlog,
  UAEExamsReturnBlog,
  ExamStaminaBlog,
  IGCSEMathsLowMarksBlog,
  SillyMistakesMathsExamsBlog,
  IGCSEBiology6MarkBlog,
  IGCSEPhysicsFormulasBlog,
  IGCSEvsGCSEBlog,
  IGCSEPage,
  IGCSETutorLanding,
  GCSETutorLanding,
  GCSETutorDubaiLanding,
  IgcseTutorDubaiLanding,
  MathsTutorDubaiLanding,
  PhysicsTutorDubaiPage,
  ChemistryTutorDubaiPage,
  BiologyTutorDubaiPage,
  ALevelTutorLanding,
  ALevelTutorAlAinPage,
  IGCSETutorAlAinPage,
  GCSETutorAlAinPage,
  IBTutorAlAinPage,
  MathsTutorAlAinPage,
  PhysicsTutorAlAinPage,
  ChemistryTutorAlAinPage,
  BiologyTutorAlAinPage,
  GCSEEnglishTutorDubaiPage,
  MathsTutorSharjahPage,
  MockExamsUAEBlog,
  WhatDoesGradientMeanBlog,
  WhatDoesYInterceptMeanBlog,
  HomeworkHelpBalanceBlog,
  WhyTeenagersProcrastinateBlog,
  ParentTeacherMeetingBlog,
  MathsAnxietyTeenagersBlog,
  WhyStudentsFreezeExamQuestionsBlog,
  HowToReadExaminerReportsBlog,
  WinterBreakRevisionPlanBlog,
  ChatGPTForStudyingBlog,
  AreaUnderGraphBlog,
  ChooseIGCSESubjectsBlog,
  WhatIsIGCSEBlog,
  IBExamsGradeBoundariesBlog,
  PhoneDistractionStudyingBlog,
  HowToStudyDuringRamadanBlog,
  DoesMusicHelpYouStudyBlog,
  ALevelVsIBBlog,
  ChooseALevelSubjectsBlog,
  AmericanToBritishCurriculumBlog,
  Cat4ResultsExplainedBlog,
  IBBiologyIAResearchQuestionBlog,
  LineOfBestFitBlog,
  PercentageUncertaintyBlog,
  MolesCalculationBlog,
  IgcseResultsJanuary2027Blog,
  IgcseMathsFormulaSheetBlog,
  IllusionOfCompetenceBlog,
  CommandWordsBlog,
  SleepAndMemoryBlog,
  MathematicsLanding,

  MathsPage,
  MiddleSchoolPage,
  MYPPage,
  PhysicsLanding,
  ParentGuidanceBlogsPage,
  PhysicsPage,
  PsychologyBlogsPage,
  PhysicsUnderstandingMarksBlog,
  PrivacyPage,
  SciencesPage,
  TermsPage,
  StatisticsPage,
  SubjectsPage,
  TutorsPage,
};

export async function render(url: string) {
  const helmetContext: Record<string, unknown> = {};

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <Routes>
          {ROUTES.map(route => {
            const Component = COMPONENT_REGISTRY[route.component];
            if (!Component) {
              console.warn(`[entry-server] Component not found: ${route.component}`);
              return null;
            }
            return <Route key={route.path} path={route.path} element={<Component />} />;
          })}
        </Routes>
      </StaticRouter>
    </HelmetProvider>
  );

  const { helmet } = helmetContext as { 
    helmet: { 
      title: { toString(): string }; 
      meta: { toString(): string }; 
      link: { toString(): string }; 
      script: { toString(): string } 
    } 
  };

  return { html, helmet };
}
export { translateForBuild, toArabicPath, arabicHref, setServerLang } from './lib/arabic';
