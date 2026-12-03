import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header, type PageId } from './components/Header';
import { PortfolioPage } from './pages/PortfolioPage';
import { WebServicesPage } from './pages/WebServicesPage';

function getInitialPage(): PageId {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'portfolio' || window.location.pathname.endsWith('/portfolio')) {
      return 'portfolio';
    }
  }
  return 'services';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);

  useEffect(() => {
    document.title =
      activePage === 'portfolio'
        ? 'Apex Vision Studio — Portfolio'
        : 'Apex Vision Studio — Web Design, Shopify & Add-Ons';
  }, [activePage]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'portfolio') {
        setActivePage('portfolio');
      } else if (hash === 'services' || hash === 'addons' || hash === 'intake' || hash === 'about-teaser') {
        setActivePage('services');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, hash?: string) => {
    setActivePage(page);

    if (page === 'portfolio') {
      window.history.replaceState(null, '', '#portfolio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetHash = hash || 'top';
    window.history.replaceState(null, '', `#${targetHash}`);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (targetHash === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(targetHash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Header activePage={activePage} onNavigate={handleNavigate} />
      {activePage === 'services' ? (
        <WebServicesPage />
      ) : (
        <PortfolioPage onNavigate={handleNavigate} />
      )}
      <Footer activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );
}
