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
    <div className="relative min-h-screen overflow-x-hidden bg-[#FFFDF9] text-[#475569]">
      {/* Subtle Drifting Dot Matrix */}
      <div
        aria-hidden="true"
        className="tech-grid animate-grid-drift pointer-events-none fixed inset-x-0 -top-12 -bottom-12 z-0 opacity-65"
      />

      {/* Luminous Diffused Peach-Amber & Sky-Blue Ambient Mesh Clouds for Frosted Glass Refraction */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-36 -left-24 h-[520px] w-[520px] rounded-full bg-[#FFD28A]/35 blur-[130px]" />
        <div className="absolute -top-28 right-[4%] h-[540px] w-[540px] rounded-full bg-[#FFAD70]/25 blur-[140px]" />
        <div className="absolute top-[30%] right-[12%] h-[520px] w-[520px] rounded-full bg-[#93C5FD]/35 blur-[140px]" />
        <div className="absolute bottom-[12%] left-[8%] h-[460px] w-[460px] rounded-full bg-[#FFC233]/25 blur-[135px]" />
        <div className="absolute -bottom-32 right-[20%] h-[480px] w-[480px] rounded-full bg-[#BFDBFE]/35 blur-[140px]" />
      </div>

      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="relative z-10 min-h-[75vh]">
        <Suspense
          fallback={
            <div className="mx-auto max-w-6xl px-6 py-24 text-center font-stat text-sm text-[#475569]">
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
