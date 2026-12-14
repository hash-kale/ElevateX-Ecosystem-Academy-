import { Suspense, lazy, useEffect, useState } from 'react';
import { RoutePath } from './data/elevatexData';
import { trackPageView } from './lib/analytics';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { HubPage } from './pages/HubPage';

const AcademyPage = lazy(() =>
  import('./pages/AcademyPage').then((m) => ({ default: m.AcademyPage }))
);
const DigitalPage = lazy(() =>
  import('./pages/DigitalPage').then((m) => ({ default: m.DigitalPage }))
);
const TalentPage = lazy(() =>
  import('./pages/TalentPage').then((m) => ({ default: m.TalentPage }))
);
const AdvisoryPage = lazy(() =>
  import('./pages/AdvisoryPage').then((m) => ({ default: m.AdvisoryPage }))
);

const VALID_ROUTES: RoutePath[] = ['/', '/academy', '/digital', '/talent', '/advisory'];

const ROUTE_TITLES: Record<RoutePath, string> = {
  '/': 'ElevateX — Learn. Build. Scale. | AI-First Marketing & Tech Ecosystem',
  '/academy': 'ElevateX Academy — 12-Week AI-First Performance Marketing Diploma',
  '/digital': 'ElevateX Digital — Performance Marketing Agency (LKR & USD)',
  '/talent': 'ElevateX Talent — Hire Vetted AI Marketers & Remote Growth Pods',
  '/advisory': 'ElevateX Advisory — Fractional CMO Strategy & Discovery Calls',
};

function parseRouteFromLocation(): { route: RoutePath; hash: string } {
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const route = VALID_ROUTES.includes(rawPath as RoutePath)
    ? (rawPath as RoutePath)
    : '/';
  const hash = window.location.hash.replace(/^#/, '');
  return { route, hash };
}

export default function App() {
  const [{ route, hash }, setLocationState] = useState(parseRouteFromLocation);

  useEffect(() => {
    const handlePopState = () => {
      setLocationState(parseRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const title = ROUTE_TITLES[route];
    document.title = title;
    trackPageView(route, title);
  }, [route]);

  const navigate = (nextRoute: RoutePath, nextHash?: string) => {
    const targetUrl = nextHash ? `${nextRoute}#${nextHash}` : nextRoute;
    if (window.location.pathname !== nextRoute || window.location.hash !== (nextHash ? `#${nextHash}` : '')) {
      window.history.pushState({}, '', targetUrl);
    }
    setLocationState({ route: nextRoute, hash: nextHash || '' });
    if (!nextHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setTimeout(() => {
        document.getElementById(nextHash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <div className="tech-grid relative min-h-screen bg-[#040B1A] text-[#94A3B8]">
      {/* Subtle Ambient Background Glow */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-44 left-1/4 h-[500px] w-[500px] rounded-full bg-[#0066FF]/12 blur-[140px]" />
        <div className="absolute top-28 right-1/4 h-[400px] w-[400px] rounded-full bg-[#00E5FF]/8 blur-[130px]" />
      </div>

      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="relative z-10 min-h-[75vh]">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-20 text-center font-stat text-sm text-[#94A3B8]">
              Loading ElevateX portal...
            </div>
          }
        >
          {route === '/' && <HubPage onNavigate={navigate} />}
          {route === '/academy' && <AcademyPage initialHash={hash} />}
          {route === '/digital' && <DigitalPage initialHash={hash} onNavigate={navigate} />}
          {route === '/talent' && <TalentPage onNavigate={navigate} />}
          {route === '/advisory' && <AdvisoryPage onNavigate={navigate} />}
        </Suspense>
      </main>

      <Footer onNavigate={navigate} />
      <WhatsAppFloat currentRoute={route} />
    </div>
  );
}
