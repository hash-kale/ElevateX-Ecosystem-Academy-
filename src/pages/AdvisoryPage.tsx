import React, { useState } from 'react';
import { ArrowRight, Calendar, Check, Clock, Compass, ExternalLink } from 'lucide-react';
import { ADVISORY_RETAINERS, RoutePath } from '../data/elevatexData';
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
  '07:00 PM IST (US/UK Overlap)',
];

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
      {/* 1. ADVISORY HERO */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-stat font-medium text-[#00E5FF]">
                <span>advisory.elevatex.lk</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-white">Fractional CMO Advisory</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-[#94A3B8]">LKR 45,000–75,000 / mo</span>
              </div>

              <h1
                className="font-[Plus_Jakarta_Sans] text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                Senior Growth Strategy Without{' '}
                <span className="bg-gradient-to-r from-[#00E5FF] to-[#0066FF] bg-clip-text text-transparent">
                  Executive Overhead.
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                Many Sri Lankan SMEs and fast-growing startups have junior coordinators or external
                agencies executing tasks without a revenue roadmap. An ElevateX{' '}
                <strong className="font-semibold text-white">Fractional CMO</strong> installs
                channel governance, funnel economics, and hiring clarity on flexible monthly
                retainers.
              </p>

              <div className="flex flex-col items-stretch gap-3.5 pt-2 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('scheduler')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0066FF] px-6 py-3.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-white whitespace-nowrap shrink-0 royal-glow transition hover:bg-[#1a75ff]"
                >
                  <span>Schedule Discovery Call</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/talent')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0B162C] px-6 py-3.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-white whitespace-nowrap shrink-0 transition hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
                >
                  <span>Pair With a Remote Growth Pod</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-surface cyan-ring flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 font-stat text-xs font-bold text-[#00E5FF]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>Fractional CMO Mandate</span>
                  </div>
                  <h2 className="mt-1 font-[Plus_Jakarta_Sans] text-xl font-bold text-white">
                    What Changes in Your First 30 Days
                  </h2>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-xl border border-white/10 bg-[#040B1A] p-4">
                      <p className="font-stat text-xs font-bold text-[#00E5FF]">
                        01. Funnel &amp; Unit Economics Teardown
                      </p>
                      <p className="mt-1 text-sm text-slate-200">
                        Audit CAC, LTV, conversion bottlenecks, and wasted ad spend across Meta,
                        Google, and CRM follow-up.
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#040B1A] p-4">
                      <p className="font-stat text-xs font-bold text-[#00E5FF]">
                        02. Agency &amp; Team Accountability
                      </p>
                      <p className="mt-1 text-sm text-slate-200">
                        Clear weekly sprint KPIs, creative briefs, and technical oversight over your
                        internal staff or external vendors.
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#040B1A] p-4">
                      <p className="font-stat text-xs font-bold text-[#00E5FF]">
                        03. Corporate B2B Training Alignment
                      </p>
                      <p className="mt-1 text-sm text-slate-200">
                        Seamless sponsorship into ElevateX Academy&apos;s 8-week &ldquo;Work &amp;
                        Learn&rdquo; track to upskill your own marketing staff.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FRACTIONAL CMO RETAINERS */}
      <section className="border-t border-white/10 bg-[#081226]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-stat text-xs font-bold text-[#00E5FF]">
              Senior Strategy Retainers
            </p>
            <h2 className="mt-1 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl">
              Advisory Tiers (LKR 45,000–75,000/mo)
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ADVISORY_RETAINERS.map((tier) => (
              <div
                key={tier.id}
                className={`glass-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8 ${
                  tier.featured ? 'cyan-ring border-[#00E5FF]' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-stat text-xs">
                    <span className="font-bold text-[#00E5FF]">
                      {tier.featured ? 'Recommended Leadership' : 'Advisory Retainer'}
                    </span>
                    <span className="text-[#94A3B8]">Month-to-Month</span>
                  </div>

                  <h3 className="mt-2 font-[Plus_Jakarta_Sans] text-2xl font-bold text-white">
                    {tier.name}
                  </h3>

                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-stat text-3xl font-bold text-white sm:text-4xl">
                      {tier.price}
                    </span>
                    <span className="font-stat text-sm text-[#94A3B8]">{tier.cadence}</span>
                  </div>

                  <p className="mt-2 text-sm text-[#94A3B8]">{tier.scope}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-slate-200">
                    {tier.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]"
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
                  className={`mt-6 min-h-[44px] w-full rounded-xl px-4 py-3 font-[Plus_Jakarta_Sans] text-sm font-bold whitespace-nowrap transition ${
                    tier.featured
                      ? 'bg-[#00E5FF] text-[#040B1A] hover:bg-cyan-300'
                      : 'bg-[#0066FF] text-white hover:bg-[#1a75ff]'
                  }`}
                >
                  Book Discovery Call for {tier.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EMBEDDED CAL.COM DISCOVERY CALL SCHEDULER */}
      <section id="scheduler" className="border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 font-stat text-xs font-bold text-[#00E5FF]">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Cal.com Discovery Scheduler</span>
              </div>
              <h2 className="mt-1 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl">
                Book Your 30-Minute CMO Discovery Call
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowLiveEmbed((prev) => !prev)}
                className="min-h-[40px] rounded-xl border border-white/15 bg-[#0B162C] px-4 py-2 font-stat text-xs font-bold text-white transition hover:border-[#00E5FF]"
              >
                {showLiveEmbed ? 'Use Instant Slot Picker' : 'Open Live Cal.com Embed'}
              </button>
              <a
                href={INTEGRATION_ENDPOINTS.calComLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#00E5FF]/40 px-4 py-2 font-stat text-xs font-bold text-[#00E5FF] hover:bg-[#00E5FF]/10"
              >
                <span>Open Cal.com</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {showLiveEmbed ? (
            <div className="glass-surface cyan-ring mt-8 overflow-hidden rounded-2xl p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 text-xs text-[#94A3B8]">
                <span className="font-stat font-bold text-white">
                  Embedded Cal.com Booking Calendar
                </span>
                <span className="font-stat">{INTEGRATION_ENDPOINTS.calComLink}</span>
              </div>
              <iframe
                title="ElevateX Fractional CMO Discovery Call Scheduler"
                src={`${INTEGRATION_ENDPOINTS.calComLink}?embed=true&theme=dark`}
                className="h-[580px] w-full rounded-xl border border-white/10 bg-[#040B1A]"
              />
            </div>
          ) : bookedRef ? (
            <div className="glass-surface cyan-ring mt-8 space-y-5 rounded-2xl p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/20 text-emerald-400">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-[Plus_Jakarta_Sans] text-2xl font-extrabold text-white">
                Discovery Call Requested
              </h3>
              <p className="mx-auto max-w-lg text-sm text-[#94A3B8]">
                Thank you, <strong className="text-white">{founderName}</strong>. Your 30-minute{' '}
                <strong className="text-[#00E5FF]">{selectedRetainer}</strong> discovery session is
                logged for <strong className="text-white">{selectedDay}</strong> at{' '}
                <strong className="text-white">{selectedTime}</strong>.
              </p>
              <div className="inline-block rounded-xl border border-white/10 bg-[#040B1A] px-4 py-2 font-stat text-xs text-[#00E5FF]">
                Calendar Ref: <strong className="text-white">{bookedRef}</strong>
              </div>
              <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(
                    `Hi ElevateX Advisory! I just booked a 30-min CMO Discovery Call.\nRef: ${bookedRef}\nName: ${founderName}\nRetainer: ${selectedRetainer}\nSlot: ${selectedDay} at ${selectedTime}`,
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
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-emerald-500 px-5 py-3 font-[Plus_Jakarta_Sans] text-sm font-bold text-[#040B1A] hover:bg-emerald-400"
                >
                  Confirm Calendar Invite on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setBookedRef(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-[#040B1A] px-5 py-3 font-[Plus_Jakarta_Sans] text-sm font-bold text-[#94A3B8] hover:text-white"
                >
                  Pick Another Slot
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleBookCall}
              noValidate
              className="glass-surface cyan-ring mt-8 grid grid-cols-1 gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12"
            >
              {/* Left Day & Time Picker */}
              <div className="space-y-6 lg:col-span-6">
                <div>
                  <p className="mb-3 font-stat text-xs font-bold text-[#00E5FF]">
                    01. Select Preferred Day
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {DISCOVERY_DAYS.map((day) => {
                      const active = selectedDay === day.label;
                      return (
                        <button
                          key={day.id}
                          type="button"
                          onClick={() => setSelectedDay(day.label)}
                          className={`rounded-xl border p-3.5 text-left transition ${
                            active
                              ? 'border-[#00E5FF] bg-[#040B1A]'
                              : 'border-white/10 bg-[#040B1A]/60 hover:border-white/25'
                          }`}
                        >
                          <p className="font-stat text-sm font-bold text-white">{day.label}</p>
                          <p className="mt-0.5 text-xs text-[#94A3B8]">{day.window}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mb-3 flex items-center gap-2 font-stat text-xs font-bold text-[#00E5FF]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>02. Select 30-Minute Time Slot</span>
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {DISCOVERY_SLOTS.map((slot) => {
                      const active = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`min-h-[42px] rounded-xl border px-3 py-2 text-left font-stat text-xs font-bold transition ${
                            active
                              ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                              : 'border-white/10 bg-[#040B1A]/60 text-slate-200 hover:border-white/25'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Founder Details */}
              <div className="space-y-4 lg:col-span-6">
                <p className="font-stat text-xs font-bold text-[#00E5FF]">
                  03. Your Details &amp; Growth Priorities
                </p>

                <div>
                  <label
                    htmlFor="adv-retainer"
                    className="mb-1.5 block font-stat text-xs font-bold text-slate-200"
                  >
                    Retainer Focus
                  </label>
                  <select
                    id="adv-retainer"
                    value={selectedRetainer}
                    onChange={(e) => setSelectedRetainer(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-2.5 text-sm text-white focus:border-[#00E5FF] focus:outline-none"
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
                    className="mb-1.5 block font-stat text-xs font-bold text-slate-200"
                  >
                    Your Name *
                  </label>
                  <input
                    id="adv-name"
                    type="text"
                    required
                    value={founderName}
                    onChange={(e) => setFounderName(e.target.value)}
                    placeholder="e.g., Dilshan Jayawardena"
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-2.5 text-sm text-white placeholder-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="adv-email"
                    className="mb-1.5 block font-stat text-xs font-bold text-slate-200"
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
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-2.5 text-sm text-white placeholder-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="adv-goal"
                    className="mb-1.5 block font-stat text-xs font-bold text-slate-200"
                  >
                    Primary 90-Day Revenue Objective (Optional)
                  </label>
                  <textarea
                    id="adv-goal"
                    rows={2}
                    value={companyGoal}
                    onChange={(e) => setCompanyGoal(e.target.value)}
                    placeholder="e.g., Fix lead quality, structure an in-house team, or audit agency spend..."
                    className="w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-2.5 text-sm text-white placeholder-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none"
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-sm text-rose-200"
                  >
                    {formError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isBooking}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0066FF] px-5 py-3.5 font-[Plus_Jakarta_Sans] text-sm font-extrabold text-white royal-glow transition hover:bg-[#1a75ff] disabled:opacity-60"
                >
                  <span>
                    {isBooking
                      ? 'Confirming Slot...'
                      : `Confirm ${selectedDay} · ${selectedTime}`}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
