import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AiEducationPage } from './pages/AiEducationPage';
import { CredentialsPage } from './pages/CredentialsPage';
import { HomePage } from './pages/HomePage';
import { VisionPlanPage } from './pages/VisionPlanPage';
import { WorksGrantsPage } from './pages/WorksGrantsPage';
import { NAV_ITEMS, type PageId } from './types';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return NAV_ITEMS.some((item) => item.id === hash) ? hash : 'home';
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-stone-900">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'vision-plan' && <VisionPlanPage />}
        {activePage === 'ai-education' && <AiEducationPage />}
        {activePage === 'works-grants' && <WorksGrantsPage />}
        {activePage === 'credentials' && (
          <CredentialsPage onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
