import React from 'react';
import { Mail, MessageCircle, Globe } from 'lucide-react';
import { RoutePath } from '../data/elevatexData';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../lib/integrations';
import { trackEvent } from '../lib/analytics';
import { Logo } from './Logo';

interface FooterProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleRoute = (e: React.MouseEvent, route: RoutePath) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#040B1A] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleRoute(e, '/')}
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF]"
            >
              <Logo idSuffix="footer" />
            </a>
            <p className="font-stat text-xs font-bold tracking-[0.26em] text-[#00E5FF]">
              LEARN. BUILD. SCALE.
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
              Sri Lanka&apos;s AI-first digital marketing and tech growth ecosystem uniting practical
              training, performance agency pods, vetted IT talent placement, and Fractional CMO
              advisory.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-[Plus_Jakarta_Sans] text-sm font-bold text-white">
              Ecosystem Portals
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleRoute(e, '/')}
                  className="hover:text-[#00E5FF] transition-colors"
                >
                  elevatex.lk — Ecosystem Hub
                </a>
              </li>
              <li>
                <a
                  href="/academy"
                  onClick={(e) => handleRoute(e, '/academy')}
                  className="hover:text-[#00E5FF] transition-colors"
                >
                  /academy — Flagship Diploma
                </a>
              </li>
              <li>
                <a
                  href="/digital"
                  onClick={(e) => handleRoute(e, '/digital')}
                  className="hover:text-[#00E5FF] transition-colors"
                >
                  /digital — Performance Agency
                </a>
              </li>
              <li>
                <a
                  href="/talent"
                  onClick={(e) => handleRoute(e, '/talent')}
                  className="hover:text-[#00E5FF] transition-colors"
                >
                  /talent — Remote Growth Pods
                </a>
              </li>
              <li>
                <a
                  href="/advisory"
                  onClick={(e) => handleRoute(e, '/advisory')}
                  className="hover:text-[#00E5FF] transition-colors"
                >
                  /advisory — Fractional CMO
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-[Plus_Jakarta_Sans] text-sm font-bold text-white">
              Admissions &amp; Growth Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#94A3B8]">
              <li>
                <a
                  href={buildWhatsAppUrl(undefined, '/')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('WhatsApp_Click', { source: 'footer' })}
                  className="inline-flex items-center gap-2.5 hover:text-[#00E5FF] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span className="font-stat">{WHATSAPP_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:admissions@elevatex.lk"
                  className="inline-flex items-center gap-2.5 hover:text-[#00E5FF] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                  <span>admissions@elevatex.lk</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
                <span>Colombo, Sri Lanka · Global Remote Delivery</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ElevateX Holdings (Pvt) Ltd · elevatex.lk</p>
          <p className="font-stat">Academy · Digital Agency · Talent · Advisory</p>
        </div>
      </div>
    </footer>
  );
};
