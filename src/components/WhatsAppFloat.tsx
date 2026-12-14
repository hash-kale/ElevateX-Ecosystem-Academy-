import React from 'react';
import { MessageCircle } from 'lucide-react';
import { RoutePath } from '../data/elevatexData';
import { buildWhatsAppUrl } from '../lib/integrations';
import { trackEvent } from '../lib/analytics';

interface WhatsAppFloatProps {
  currentRoute: RoutePath;
}

const ROUTE_CTA_LABEL: Record<RoutePath, string> = {
  '/': 'WhatsApp Desk',
  '/academy': 'Admissions Chat',
  '/digital': 'Request Ad Audit',
  '/talent': 'Hire in 48 Hours',
  '/advisory': 'CMO Desk',
};

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({ currentRoute }) => {
  const href = buildWhatsAppUrl(undefined, currentRoute);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${ROUTE_CTA_LABEL[currentRoute]})`}
      onClick={() =>
        trackEvent('WhatsApp_Click', {
          source: 'floating_button',
          route: currentRoute,
        })
      }
      className="fixed bottom-5 right-5 z-50 inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-emerald-500 px-4 py-2.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-[#040B1A] shadow-xl transition-transform hover:scale-[1.03] hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">{ROUTE_CTA_LABEL[currentRoute]}</span>
    </a>
  );
};
