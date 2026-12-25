import portfolioData from './data/portfolio.json';
import projectsData from './data/projects.json';
import HeroSection from './components/HeroSection';
import WorkExperienceSection from './components/WorkExperienceSection';
import EducationSection from './components/EducationSection';
import SelectedWorksSection from './components/SelectedWorksSection';
import ServicesProcessSection from './components/ServicesProcessSection';
import ContactFooterSection from './components/ContactFooterSection';

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <HeroSection profile={portfolioData} />
      <main>
        <WorkExperienceSection
          title={portfolioData.experienceTitle}
          items={portfolioData.experience}
        />
        <EducationSection
          title={portfolioData.educationTitle}
          items={portfolioData.education}
        />
        <SelectedWorksSection projects={projectsData} />
        <ServicesProcessSection profile={portfolioData} />
      </main>
      <ContactFooterSection contact={portfolioData.contact} />
    </div>
  );
}
