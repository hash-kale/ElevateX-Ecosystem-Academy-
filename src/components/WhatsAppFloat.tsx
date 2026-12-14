import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { AVATAR_ASSETS, RoutePath } from '../data/elevatexData';
import { buildWhatsAppUrl } from '../lib/integrations';
import { trackEvent } from '../lib/analytics';
import { Logo } from './Logo';

interface WhatsAppFloatProps {
  currentRoute: RoutePath;
}

const ROUTE_CTA_LABEL: Record<RoutePath, string> = {
  '/': 'Admissions & Concierge',
  '/academy': 'Ask Admissions',
  '/digital': 'Request Ad Audit',
  '/talent': 'Hire in 48 Hours',
  '/advisory': 'CMO Desk',
};

const QUICK_PROMPTS: { label: string; message: string }[] = [
  {
    label: '12-Week Diploma & Syllabus',
    message: 'Hi ElevateX Admissions! I want details on the 12-Week Diploma and Batch 01 schedule.',
  },
  {
    label: 'Reserve Seat (LKR 10,000)',
    message: 'Hi ElevateX Admissions! I would like to reserve my Batch 01 seat with the LKR 10,000 deposit.',
  },
  {
    label: 'Agency Audit / Talent Pod',
    message: 'Hi ElevateX! I am interested in an agency growth audit or hiring a Remote Growth Pod.',
  },
];

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({ currentRoute }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const defaultHref = buildWhatsAppUrl(undefined, currentRoute);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5 sm:bottom-5 sm:right-5">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="ElevateX Admissions Mentor Quick-Chat"
            className="glass-nav w-[300px] rounded-2xl p-4 sm:w-[328px]"
          >
            <div className="flex items-start justify-between gap-3 border-b border-white/70 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="relative h-11 w-11 shrink-0 rounded-full bg-gradient-to-br from-[#FF7A1A] to-[#FFC233] p-[2px] ring-4 ring-white/70">
                  <div className="h-full w-full overflow-hidden rounded-full bg-[#FFFDF9]">
                    {!avatarFailed ? (
                      <img
                        src={AVATAR_ASSETS.liveMentor}
                        alt="ElevateX Live Campaign Mentor and Admissions Concierge"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setAvatarFailed(true)}
                        className="h-full w-full scale-[1.08] object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-1.5">
                        <Logo idSuffix="wa-popover" variant="mark" size="sm" className="!h-full !w-full" />
                      </div>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#181A2A]">
                    ElevateX Admissions Mentor
                  </p>
                  <p className="font-stat text-[11px] font-semibold text-[#2B7FFF]">
                    Admissions Desk · Mon–Sat
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close quick-chat prompt"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1 text-[#475569] hover:bg-white/60 hover:text-[#181A2A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#475569]">
              Hi! Need help choosing a course or payment plan? Message Admissions directly on WhatsApp:
            </p>

            <div className="mt-3 space-y-2">
              {QUICK_PROMPTS.map((item) => (
                <a
                  key={item.label}
                  href={buildWhatsAppUrl(item.message, currentRoute)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('WhatsApp_Click', {
                      source: 'concierge_quick_prompt',
                      prompt: item.label,
                      route: currentRoute,
                    })
                  }
                  className="flex min-h-[38px] items-center justify-between gap-2 rounded-xl border border-white/80 bg-white/65 px-3 py-2 text-xs font-semibold text-[#181A2A] backdrop-blur-md transition hover:border-[#2B7FFF]/40 hover:bg-[#EFF6FF]/90 hover:text-[#2B7FFF]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#2B7FFF]" aria-hidden="true" />
                </a>
              ))}
            </div>

            <a
              href={defaultHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('WhatsApp_Click', {
                  source: 'concierge_direct_whatsapp',
                  route: currentRoute,
                })
              }
              className="btn-glass-orange mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Open WhatsApp (+94 77 123 4567)</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen && !bubbleDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="glass-nav flex max-w-[265px] items-start gap-2 rounded-2xl px-3.5 py-2.5"
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="text-left text-xs font-semibold leading-snug text-[#181A2A] transition hover:text-[#FF7A1A]"
            >
              Hi! Need help choosing a course or payment plan?
            </button>
            <button
              type="button"
              aria-label="Dismiss greeting"
              onClick={() => setBubbleDismissed(true)}
              className="shrink-0 rounded-md p-0.5 text-[#475569] transition hover:bg-white/60 hover:text-[#181A2A]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={`${ROUTE_CTA_LABEL[currentRoute]} — Toggle WhatsApp concierge`}
        onClick={() => setIsOpen((prev) => !prev)}
        className="glass-nav group relative inline-flex min-h-[52px] items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-bold text-[#181A2A] transition-all duration-300 hover:scale-105 hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
      >
        <div className="relative h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-[#FF7A1A] to-[#FFC233] p-[2px] ring-2 ring-white/80">
          <div className="h-full w-full overflow-hidden rounded-full bg-[#FFFDF9]">
            {!avatarFailed ? (
              <img
                src={AVATAR_ASSETS.liveMentor}
                alt="ElevateX Live Campaign Mentor"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="h-full w-full scale-[1.08] object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-1.5">
                <Logo idSuffix="wa-trigger" variant="mark" size="sm" className="!h-full !w-full" />
              </div>
            )}
          </div>
        </div>

        <span className="hidden whitespace-nowrap text-xs font-bold sm:inline">
          {ROUTE_CTA_LABEL[currentRoute]}
        </span>
        <MessageCircle className="h-4 w-4 text-[#FF7A1A] sm:hidden" aria-hidden="true" />
      </button>
    </div>
  );
};
