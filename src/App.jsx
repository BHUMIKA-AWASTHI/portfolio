import { useCallback, useEffect, useState } from 'react';
import portfolioData from './data/portfolio.json';
import projectsData from './data/projects.json';
import HeroSection from './components/HeroSection';
import WorkExperienceSection from './components/WorkExperienceSection';
import EducationSection from './components/EducationSection';
import SelectedWorksSection from './components/SelectedWorksSection';
import ServicesProcessSection from './components/ServicesProcessSection';
import ContactFooterSection from './components/ContactFooterSection';
import WorksPage from './components/WorksPage';
import PageLoader from './components/PageLoader';

function normalizeRoute(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean === '/works' ? '/works' : '/';
}

export default function App() {
  const [route, setRoute] = useState(() =>
    normalizeRoute(window.location.pathname)
  );
  const [loaderDone, setLoaderDone] = useState(false);
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to) => {
    const target = normalizeRoute(to);
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <>
      {!loaderDone && (
        <PageLoader
          name="Bhumika Awasthi"
          subtitle={portfolioData.topRole}
          onRevealStart={handleRevealStart}
          onComplete={handleLoaderComplete}
        />
      )}

      {route === '/works' ? (
        <WorksPage projects={projectsData} onBack={() => navigate('/')} />
      ) : (
        <div className="min-h-screen w-full overflow-x-hidden">
          <HeroSection profile={portfolioData} startAnimation={heroReady} />
          <main>
            <WorkExperienceSection
              title={portfolioData.experienceTitle}
              items={portfolioData.experience}
            />
            <EducationSection
              title={portfolioData.educationTitle}
              items={portfolioData.education}
            />
            <SelectedWorksSection
              projects={projectsData}
              onViewAllWorks={() => navigate('/works')}
            />
            <ServicesProcessSection profile={portfolioData} />
          </main>
          <ContactFooterSection contact={portfolioData.contact} />
        </div>
      )}
    </>
  );
}
