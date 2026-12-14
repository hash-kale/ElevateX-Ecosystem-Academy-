import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { RoutePath } from '../data/elevatexData';
import { Logo } from './Logo';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath, hash?: string) => void;
}

const NAV_ITEMS: { label: string; route: RoutePath }[] = [
  { label: 'Hub', route: '/' },
  { label: 'Academy', route: '/academy' },
  { label: 'Digital', route: '/digital' },
  { label: 'Talent', route: '/talent' },
  { label: 'Advisory', route: '/advisory' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: RoutePath, hash?: string) => {
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#040B1A]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark (36px height) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF]"
        >
          <Logo idSuffix="nav" />
        </a>

        {/* Zone 2: 5 Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF] ${
                  isActive
                    ? 'text-[#00E5FF]'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#00E5FF]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/academy', 'enroll')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0066FF] px-4 py-2.5 font-[Plus_Jakarta_Sans] text-xs sm:text-sm font-bold text-white whitespace-nowrap shrink-0 royal-glow transition hover:bg-[#1a75ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
          >
            <span>Reserve Seat</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0B162C] text-white md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#081226] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0066FF]/15 text-[#00E5FF]'
                      : 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-stat text-xs text-[#94A3B8]">
                    {item.route === '/' ? 'elevatex.lk' : item.route}
                  </span>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
