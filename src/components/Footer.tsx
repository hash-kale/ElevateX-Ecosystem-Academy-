import React from 'react';
import { Globe, Mail, MessageCircle } from 'lucide-react';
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
    <footer className="relative z-10 border-t border-white/85 bg-white/45 py-16 text-[#475569] backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-6">
        <div className="glass-surface grid grid-cols-1 gap-10 rounded-3xl p-8 md:grid-cols-12 md:p-10">
          <div className="space-y-4 md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleRoute(e, '/')}
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A1A]"
            >
              <Logo idSuffix="footer" tone="light" size="lg" />
            </a>
            <p className="font-stat text-xs font-bold tracking-[0.2em] text-[#FF7A1A]">
              Learn · Build · Scale
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#475569]">
              Sri Lanka&apos;s AI-first digital marketing academy, agency, IT talent network, and
              advisory ecosystem.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-base font-bold text-[#181A2A]">
              Ecosystem Portals
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleRoute(e, '/')}
                  className="transition-colors hover:text-[#FF7A1A]"
                >
                  elevatex.lk — Ecosystem Hub
                </a>
              </li>
              <li>
                <a
                  href="/academy"
                  onClick={(e) => handleRoute(e, '/academy')}
                  className="transition-colors hover:text-[#FF7A1A]"
                >
                  /academy — Flagship Diploma
                </a>
              </li>
              <li>
                <a
                  href="/digital"
                  onClick={(e) => handleRoute(e, '/digital')}
                  className="transition-colors hover:text-[#FF7A1A]"
                >
                  /digital — Performance Agency
                </a>
              </li>
              <li>
                <a
                  href="/talent"
                  onClick={(e) => handleRoute(e, '/talent')}
                  className="transition-colors hover:text-[#FF7A1A]"
                >
                  /talent — Remote Growth Pods
                </a>
              </li>
              <li>
                <a
                  href="/advisory"
                  onClick={(e) => handleRoute(e, '/advisory')}
                  className="transition-colors hover:text-[#FF7A1A]"
                >
                  /advisory — Fractional CMO
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-base font-bold text-[#181A2A]">
              Admissions &amp; Growth Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#475569]">
              <li>
                <a
                  href={buildWhatsAppUrl(undefined, '/')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('WhatsApp_Click', { source: 'footer' })}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FF7A1A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FF7A1A]" aria-hidden="true" />
                  <span className="font-stat font-semibold text-[#181A2A]">
                    {WHATSAPP_DISPLAY}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:admissions@elevatex.lk"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FF7A1A]"
                >
                  <Mail className="h-4 w-4 text-[#FF7A1A]" aria-hidden="true" />
                  <span>admissions@elevatex.lk</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-[#2B7FFF]" aria-hidden="true" />
                <span>Colombo, Sri Lanka · Global Remote Delivery</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-[#475569] sm:flex-row sm:items-center">
          <p className="inline-flex items-center gap-2">
            <Logo idSuffix="footer-mark" variant="mark" size="sm" className="!h-4 !w-4" />
            <span>© {new Date().getFullYear()} ElevateX Holdings (Pvt) Ltd · elevatex.lk</span>
          </p>
          <p className="font-stat">Academy · Digital Agency · Talent · Advisory</p>
        </div>
      </div>
    </footer>
  );
};
