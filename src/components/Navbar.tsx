import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { RoutePath } from '../data/elevatexData';
import { Logo } from './Logo';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath, hash?: string) => void;
}

interface NavItem {
  label: string;
  route: RoutePath;
  hash?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Academy', route: '/academy' },
  { label: 'Agency', route: '/digital' },
  { label: 'Talent', route: '/talent' },
  { label: 'Advisory', route: '/advisory' },
  { label: 'Pricing', route: '/academy', hash: 'tuition' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: RoutePath, hash?: string) => {
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header className="sticky top-3 z-50 px-4 sm:px-6">
      <div className="glass-nav mx-auto flex max-w-6xl items-center justify-between gap-8 rounded-2xl px-5 py-3">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A1A]"
        >
          <Logo idSuffix="nav" tone="light" />
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.label === 'Pricing' ? false : currentRoute === item.route;

            return (
              <a
                key={item.label}
                href={item.hash ? `${item.route}#${item.hash}` : item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route, item.hash);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A1A] ${
                  isActive
                    ? 'text-[#FF7A1A]'
                    : 'text-[#181A2A]/80 hover:text-[#181A2A]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FF7A1A] via-[#FFC233] to-[#2B7FFF] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/academy', 'enroll')}
            className="btn-glass-orange inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
          >
            <span>Apply Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="glass-surface inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#181A2A] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="glass-nav mx-auto mt-2 max-w-6xl rounded-2xl px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.label === 'Pricing' ? false : currentRoute === item.route;
              return (
                <a
                  key={item.label}
                  href={item.hash ? `${item.route}#${item.hash}` : item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route, item.hash);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#EFF6FF]/90 text-[#2B7FFF]'
                      : 'text-[#475569] hover:bg-white/60 hover:text-[#181A2A]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
