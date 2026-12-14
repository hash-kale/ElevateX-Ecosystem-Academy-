import React, { useState } from 'react';
import { ArrowRight, Calendar, Check, Clock, ExternalLink } from 'lucide-react';
import { ADVISORY_RETAINERS, AVATAR_ASSETS, RoutePath } from '../data/elevatexData';
import { AvatarPortrait, GlowCard, Reveal, SectionBackdrop } from '../components/MotionPrimitives';
import { trackEvent } from '../lib/analytics';
import {
  INTEGRATION_ENDPOINTS,
  buildWhatsAppUrl,
  submitToTallyWebhook,
} from '../lib/integrations';

interface AdvisoryPageProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
}

const DISCOVERY_DAYS = [
  { id: 'tue', label: 'Tue, Dec 15', window: 'Morning / Afternoon' },
  { id: 'wed', label: 'Wed, Dec 16', window: 'Morning / Evening' },
  { id: 'thu', label: 'Thu, Dec 17', window: 'Afternoon / Evening' },
  { id: 'fri', label: 'Fri, Dec 18', window: 'Morning / Afternoon' },
];

const DISCOVERY_SLOTS = [
  '10:00 AM IST (LKT)',
  '11:30 AM IST (LKT)',
  '02:30 PM IST (LKT)',
  '04:30 PM IST (LKT)',
];

const SHORT_RETAINER_BULLETS: Record<string, string[]> = {
  'adv-growth': [
    'Bi-weekly 60-min CMO strategy reviews',
    'Ad account and funnel teardown audits',
    'Monthly budget and testing roadmap',
  ],
  'adv-scale': [
    'Weekly 60-min leadership growth sprints',
    'Agency and internal team governance',
    'Marketing hiring scorecards and KPIs',
  ],
};

export const AdvisoryPage: React.FC<AdvisoryPageProps> = ({ onNavigate }) => {
  const [selectedRetainer, setSelectedRetainer] = useState(ADVISORY_RETAINERS[1].name);
  const [selectedDay, setSelectedDay] = useState(DISCOVERY_DAYS[0].label);
  const [selectedTime, setSelectedTime] = useState(DISCOVERY_SLOTS[1]);
  const [founderName, setFounderName] = useState('');
  const [founderEmail, setFounderEmail] = useState('');
  const [companyGoal, setCompanyGoal] = useState('');
  const [showLiveEmbed, setShowLiveEmbed] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [bookedRef, setBookedRef] = useState<string | null>(null);

  const handleBookCall = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (founderName.trim().length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(founderEmail.trim())) {
      setFormError('Please enter a valid work email.');
      return;
    }

    setIsBooking(true);
    const result = await submitToTallyWebhook('advisory_call', {
      founderName: founderName.trim(),
      founderEmail: founderEmail.trim(),
      selectedRetainer,
      selectedDay,
      selectedTime,
      companyGoal: companyGoal.trim(),
    });
    setIsBooking(false);
    setBookedRef(result.referenceId);
  };

  return (
    <div className="relative z-10">
      <section className="relative overflow-hidden py-16 lg:py-24">
        <SectionBackdrop />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <Reveal className="space-y-7 lg:col-span-7">
              <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
                ElevateX Fractional CMO Advisory · Executive Growth
              </p>

              <h1
                className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#181A2A] sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                Senior Growth Strategy.{' '}
                <span className="text-[#FF7A1A]">Zero Executive Overhead.</span>
              </h1>

              <p className="max-w-xl text-base leading-[1.7] text-[#475569] sm:text-lg">
                Install funnel economics, agency governance, and hiring clarity on flexible monthly
                retainers.
              </p>

              <div className="flex flex-col items-stretch gap-4 pt-1 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('scheduler')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="btn-glass-orange inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold text-white whitespace-nowrap shrink-0"
                >
                  <span>Book Discovery Call</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/talent')}
                  className="btn-glass-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-[#2B7FFF] whitespace-nowrap shrink-0"
                >
                  <span>Pair With Remote Pod</span>
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-5">
              <div className="glass-ice cyan-ring rounded-3xl p-8 text-center">
                <div className="mx-auto flex justify-center">
                  <AvatarPortrait
                    src={AVATAR_ASSETS.cmoAdvisor}
                    alt="ElevateX Fractional CMO and Advisory Lead"
                    name="Fractional CMO"
                    sizeClass="h-32 w-32"
                    variant="blue"
                    loading="eager"
                  />
                </div>
                <h2 className="mt-6 text-2xl font-extrabold text-[#181A2A]">
                  30-Day Revenue Clarity
                </h2>
                <p className="mx-auto mt-2 max-w-xs text-base leading-relaxed text-[#475569]">
                  Audit CAC, align your marketing team, and install weekly growth KPIs.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/80 bg-white/20 py-20 backdrop-blur-[2px] lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-xl">
            <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
              Monthly Retainers
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Fractional CMO <span className="text-[#2B7FFF]">Tiers</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {ADVISORY_RETAINERS.map((tier, idx) => {
              const bullets = SHORT_RETAINER_BULLETS[tier.id] || tier.deliverables.slice(0, 3);
              return (
                <Reveal key={tier.id} delayMs={idx * 100}>
                  <GlowCard
                    className={`flex h-full flex-col justify-between rounded-2xl p-8 ${
                      tier.featured ? 'glass-warm border-[#FF7A1A]/55' : 'glass-ice'
                    }`}
                  >
                    <div className="relative z-10">
                      <p
                        className={`font-stat text-xs font-bold ${
                          tier.featured ? 'text-[#FF7A1A]' : 'text-[#2B7FFF]'
                        }`}
                      >
                        {tier.featured ? 'Recommended Tier' : 'Advisory Retainer'}
                      </p>

                      <h3 className="mt-2 text-2xl font-bold text-[#181A2A]">
                        {tier.name}
                      </h3>

                      <div className="mt-4 flex items-baseline gap-1">
                        <span className="font-stat text-4xl font-extrabold text-[#181A2A]">
                          {tier.price}
                        </span>
                        <span className="font-stat text-sm text-[#475569]">{tier.cadence}</span>
                      </div>

                      <ul className="mt-6 space-y-3 border-t border-white/75 pt-5 text-sm text-[#475569]">
                        {bullets.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A1A]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRetainer(tier.name);
                        document.getElementById('scheduler')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`relative z-10 mt-8 min-h-[44px] w-full rounded-xl px-4 py-3 text-sm font-bold whitespace-nowrap transition ${
                        tier.featured
                          ? 'btn-glass-orange text-white'
                          : 'btn-glass-secondary text-[#2B7FFF]'
                      }`}
                    >
                      Book Discovery Call
                    </button>
                  </GlowCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="scheduler" className="relative overflow-hidden border-t border-white/80 py-20 lg:py-28">
        <SectionBackdrop />
        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Discovery Scheduler</span>
              </div>
              <h2
                className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Book a <span className="text-[#FF7A1A]">30-Minute CMO Call</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowLiveEmbed((prev) => !prev)}
                className="glass-surface min-h-[40px] rounded-xl px-4 py-2 font-stat text-xs font-bold text-[#181A2A] transition hover:border-[#FF7A1A]"
              >
                {showLiveEmbed ? 'Use Slot Picker' : 'Open Cal.com Embed'}
              </button>
              <a
                href={INTEGRATION_ENDPOINTS.calComLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass-secondary inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 font-stat text-xs font-bold text-[#2B7FFF]"
              >
                <span>Open Cal.com</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {showLiveEmbed ? (
            <div className="glass-surface cyan-ring mt-10 overflow-hidden rounded-3xl p-6">
              <iframe
                title="ElevateX Fractional CMO Discovery Call Scheduler"
                src={`${INTEGRATION_ENDPOINTS.calComLink}?embed=true&theme=light`}
                className="h-[560px] w-full rounded-2xl border border-white/80 bg-white/90"
              />
            </div>
          ) : bookedRef ? (
            <div className="glass-surface cyan-ring mt-10 space-y-5 rounded-3xl p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2B7FFF] ring-4 ring-white/80">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#181A2A]">
                Discovery Call Confirmed
              </h3>
              <p className="mx-auto max-w-md text-sm text-[#475569]">
                Your session for <strong className="text-[#181A2A]">{selectedDay}</strong> at{' '}
                <strong className="text-[#FF7A1A]">{selectedTime}</strong> is logged.
              </p>
              <div className="glass-ice inline-block rounded-xl px-4 py-2 font-stat text-xs text-[#2B7FFF]">
                Ref: <strong className="text-[#181A2A]">{bookedRef}</strong>
              </div>
              <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(
                    `Hi ElevateX Advisory! I booked a 30-min CMO call.\nRef: ${bookedRef}\nName: ${founderName}\nSlot: ${selectedDay} at ${selectedTime}`,
                    '/advisory'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('WhatsApp_Click', {
                      source: 'advisory_confirmation',
                      referenceId: bookedRef,
                    })
                  }
                  className="btn-glass-orange inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-3 text-sm font-bold text-white"
                >
                  Confirm on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setBookedRef(null)}
                  className="btn-glass-secondary inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-3 text-sm font-bold text-[#475569] hover:text-[#181A2A]"
                >
                  Pick Another Slot
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleBookCall}
              noValidate
              className="glass-surface cyan-ring mt-10 space-y-6 rounded-3xl p-8"
            >
              <div className="glass-ice flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3.5">
                  <AvatarPortrait
                    src={AVATAR_ASSETS.cmoAdvisor}
                    alt="ElevateX Fractional CMO and Advisory Lead hosting 1-on-1 strategy calls"
                    name="Fractional CMO Lead"
                    sizeClass="h-14 w-14"
                    variant="blue"
                  />
                  <div>
                    <p className="font-stat text-xs font-bold text-[#2B7FFF]">
                      Fractional CMO &amp; Advisory Lead
                    </p>
                    <p className="text-sm font-bold text-[#181A2A]">
                      1-on-1 Growth Strategy Call
                    </p>
                    <p className="text-xs text-[#475569]">
                      30-minute funnel, CAC &amp; media-buying governance review.
                    </p>
                  </div>
                </div>
                <span className="font-stat text-xs font-bold text-[#FF7A1A]">
                  1-on-1 Session
                </span>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-6">
                  <div>
                    <p className="mb-3 font-stat text-xs font-bold text-[#2B7FFF]">
                      01. Select Day
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {DISCOVERY_DAYS.map((day) => {
                        const active = selectedDay === day.label;
                        return (
                          <button
                            key={day.id}
                            type="button"
                            onClick={() => setSelectedDay(day.label)}
                            className={`rounded-xl p-4 text-left transition ${
                              active
                                ? 'glass-warm border-[#FF7A1A]'
                                : 'glass-surface hover:border-[#FF7A1A]/50'
                            }`}
                          >
                            <p className="font-stat text-sm font-bold text-[#181A2A]">{day.label}</p>
                            <p className="mt-0.5 text-xs text-[#475569]">{day.window}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 flex items-center gap-2 font-stat text-xs font-bold text-[#2B7FFF]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>02. Select Time</span>
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {DISCOVERY_SLOTS.map((slot) => {
                        const active = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`min-h-[44px] rounded-xl px-3.5 py-2.5 text-left font-stat text-xs font-bold transition ${
                              active
                                ? 'glass-ice border-[#2B7FFF] text-[#2B7FFF]'
                                : 'glass-surface text-[#181A2A] hover:border-[#2B7FFF]/40'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-5 lg:col-span-6">
                  <div>
                    <label
                      htmlFor="adv-retainer"
                      className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                    >
                      Retainer Tier *
                    </label>
                    <select
                      id="adv-retainer"
                      value={selectedRetainer}
                      onChange={(e) => setSelectedRetainer(e.target.value)}
                      className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] focus:outline-none"
                    >
                      {ADVISORY_RETAINERS.map((r) => (
                        <option key={r.id} value={r.name}>
                          {r.name} ({r.price}
                          {r.cadence})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="adv-name"
                      className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="adv-name"
                      type="text"
                      required
                      value={founderName}
                      onChange={(e) => setFounderName(e.target.value)}
                      placeholder="Dilshan Jayawardena"
                      className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] placeholder-slate-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="adv-email"
                      className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                    >
                      Work Email *
                    </label>
                    <input
                      id="adv-email"
                      type="email"
                      required
                      value={founderEmail}
                      onChange={(e) => setFounderEmail(e.target.value)}
                      placeholder="dilshan@company.lk"
                      className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] placeholder-slate-400 focus:outline-none"
                    />
                  </div>

                  <details className="glass-ice rounded-2xl p-3.5">
                    <summary className="cursor-pointer font-stat text-xs font-bold text-[#2B7FFF] hover:underline">
                      Add Optional 90-Day Revenue Objective
                    </summary>
                    <textarea
                      id="adv-goal"
                      rows={2}
                      value={companyGoal}
                      onChange={(e) => setCompanyGoal(e.target.value)}
                      placeholder="Fix lead quality or audit agency spend..."
                      className="glass-input mt-3 w-full rounded-xl px-4 py-3 text-sm text-[#181A2A] placeholder-slate-400 focus:outline-none"
                    />
                  </details>

                  {formError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50/90 px-4 py-3 text-sm font-medium text-rose-700"
                    >
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isBooking}
                    className="btn-glass-orange inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white disabled:opacity-60"
                  >
                    <span>
                      {isBooking ? 'Confirming...' : `Confirm ${selectedDay} · ${selectedTime}`}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
