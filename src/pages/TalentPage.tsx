import React, { useState } from 'react';
import { ArrowRight, Briefcase, Check, Clock, ShieldCheck, Users } from 'lucide-react';
import { RoutePath, TALENT_POD_TIERS } from '../data/elevatexData';
import { trackEvent } from '../lib/analytics';
import { buildWhatsAppUrl, submitToTallyWebhook } from '../lib/integrations';

interface TalentPageProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
}

export const TalentPage: React.FC<TalentPageProps> = ({ onNavigate }) => {
  const [selectedPod, setSelectedPod] = useState<string>('Full-Time Solo + Senior Backup ($1,650/mo)');
  const [engagementModel, setEngagementModel] = useState<string>('USD Remote Growth Pod');
  const [companyName, setCompanyName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [roleBrief, setRoleBrief] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handlePodSelect = (podLabel: string) => {
    setSelectedPod(podLabel);
    setEngagementModel('USD Remote Growth Pod');
    document.getElementById('talent-request')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (companyName.trim().length < 2) {
      setFormError('Please enter your company or firm name.');
      return;
    }
    if (contactEmail.trim().length < 5) {
      setFormError('Please enter a valid work email or WhatsApp number.');
      return;
    }

    setIsSubmitting(true);
    const result = await submitToTallyWebhook('talent_request', {
      companyName: companyName.trim(),
      contactEmail: contactEmail.trim(),
      engagementModel,
      selectedPod,
      roleBrief: roleBrief.trim(),
    });
    setIsSubmitting(false);
    setSubmittedRef(result.referenceId);
  };

  return (
    <div className="relative z-10">
      {/* 1. TALENT HERO */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-stat font-medium text-[#00E5FF]">
                <span>talent.elevatex.lk</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-white">IT Placement &amp; Remote Growth Pods</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-[#94A3B8]">Zero-Cost Tool Upskilling</span>
              </div>

              <h1
                className="font-[Plus_Jakarta_Sans] text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                Hire Vetted AI-Trained Marketers in{' '}
                <span className="bg-gradient-to-r from-[#00E5FF] to-[#0066FF] bg-clip-text text-transparent">
                  48 Hours.
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                Skip months of screening generalist resumes. Every ElevateX operator is trained on
                live Meta CAPI, Google PMax, AI creative production, and Looker Studio dashboards—and
                receives{' '}
                <strong className="font-semibold text-white">
                  zero-cost ongoing tool upskilling
                </strong>{' '}
                for life through ElevateX Academy.
              </p>

              <div className="flex flex-col items-stretch gap-3.5 pt-2 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('talent-request')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0066FF] px-6 py-3.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-white whitespace-nowrap shrink-0 royal-glow transition hover:bg-[#1a75ff]"
                >
                  <span>Request 48-Hour Shortlist</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/advisory')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0B162C] px-6 py-3.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-white whitespace-nowrap shrink-0 transition hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
                >
                  <span>Explore Fractional CMO Advisory</span>
                </button>
              </div>
            </div>

            {/* 3 Engagement Models Card */}
            <div className="lg:col-span-5">
              <div className="glass-surface cyan-ring flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
                <div>
                  <p className="font-stat text-xs font-bold text-[#00E5FF]">
                    Three Hiring Models
                  </p>
                  <h2 className="mt-1 font-[Plus_Jakarta_Sans] text-xl font-bold text-white">
                    Built for Local IT Firms &amp; Global Teams
                  </h2>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-xl border border-white/10 bg-[#040B1A] p-4">
                      <div className="flex items-center gap-2 font-stat text-xs font-bold text-[#00E5FF]">
                        <Briefcase className="h-4 w-4" aria-hidden="true" />
                        <span>01. Direct Permanent Placement</span>
                      </div>
                      <p className="mt-1 text-sm text-slate-200">
                        Hire top Academy &amp; Agency Pod graduates directly onto your Sri Lankan
                        IT or B2B marketing payroll within 48 hours.
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#040B1A] p-4">
                      <div className="flex items-center gap-2 font-stat text-xs font-bold text-[#00E5FF]">
                        <Users className="h-4 w-4" aria-hidden="true" />
                        <span>02. Staff Augmentation</span>
                      </div>
                      <p className="mt-1 text-sm text-slate-200">
                        Embed vetted performance media buyers or tracking specialists into your
                        existing product/agency sprint teams on flexible monthly terms.
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#040B1A] p-4">
                      <div className="flex items-center gap-2 font-stat text-xs font-bold text-[#00E5FF]">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                        <span>03. USD Remote Growth Pods</span>
                      </div>
                      <p className="mt-1 text-sm text-slate-200">
                        Managed remote operators backed by senior ElevateX strategists—delivering
                        50%–65% savings vs. US/UK/AU hires.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. USD REMOTE GROWTH PODS PRICING */}
      <section className="border-t border-white/10 bg-[#081226]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-stat text-xs font-bold text-[#00E5FF]">
              Managed Remote Pods (USD)
            </p>
            <h2 className="mt-1 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl">
              USD Remote Growth Pods With Zero-Cost Upskilling
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
              Every pod includes senior strategist quality assurance, verified Looker Studio
              reporting habits, and free continuous upskilling as AI and ad platforms evolve.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TALENT_POD_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`glass-surface flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                  tier.featured ? 'cyan-ring border-[#00E5FF]' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-stat text-xs">
                    <span className="font-bold text-[#00E5FF]">
                      {tier.featured ? 'Most Popular Pod' : 'Managed USD Pod'}
                    </span>
                    <span className="text-[#94A3B8]">{tier.commitment}</span>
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

                  <p className="mt-2 text-xs font-medium text-[#00E5FF]">{tier.composition}</p>
                  <p className="mt-1.5 text-sm text-[#94A3B8]">{tier.idealFor}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-slate-200">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handlePodSelect(`${tier.name} (${tier.price}${tier.cadence})`)}
                  className={`mt-6 min-h-[44px] w-full rounded-xl px-4 py-3 font-[Plus_Jakarta_Sans] text-sm font-bold whitespace-nowrap transition ${
                    tier.featured
                      ? 'bg-[#00E5FF] text-[#040B1A] hover:bg-cyan-300'
                      : 'bg-[#0066FF] text-white hover:bg-[#1a75ff]'
                  }`}
                >
                  Select {tier.name}
                </button>
              </div>
            ))}
          </div>

          {/* Zero-Cost Tool Upskilling Banner */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#00E5FF]/25 bg-[#040B1A] p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#00E5FF]" aria-hidden="true" />
              <div>
                <h3 className="font-[Plus_Jakarta_Sans] text-base font-bold text-white">
                  Zero-Cost Continuous Tool &amp; AI Upskilling Included
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  Whenever Meta CAPI, Google PMax, or Generative Engine Optimization (GEO) shifts,
                  your assigned ElevateX marketer is re-trained inside our Academy labs at zero
                  cost to you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 48-HOUR TALENT SHORTLIST REQUEST */}
      <section id="talent-request" className="border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-stat text-xs font-bold text-[#00E5FF]">48-Hour Talent Matching</p>
            <h2 className="mt-2 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl">
              Request Your Vetted Candidate Shortlist
            </h2>
          </div>

          {submittedRef ? (
            <div className="glass-surface cyan-ring mt-10 space-y-5 rounded-2xl p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/20 text-emerald-400">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-[Plus_Jakarta_Sans] text-2xl font-extrabold text-white">
                Talent Brief Logged
              </h3>
              <p className="mx-auto max-w-lg text-sm text-[#94A3B8]">
                We are preparing vetted portfolios for{' '}
                <strong className="text-white">{companyName}</strong> ({engagementModel} ·{' '}
                {selectedPod}). Expect curated candidate Loom profiles within 48 hours.
              </p>
              <div className="inline-block rounded-xl border border-white/10 bg-[#040B1A] px-4 py-2 font-stat text-xs text-[#00E5FF]">
                Request ID: <strong className="text-white">{submittedRef}</strong>
              </div>
              <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(
                    `Hi ElevateX Talent! I submitted a 48-hour hiring request.\nRef: ${submittedRef}\nCompany: ${companyName}\nModel: ${engagementModel}\nPod: ${selectedPod}`,
                    '/talent'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('WhatsApp_Click', {
                      source: 'talent_confirmation',
                      referenceId: submittedRef,
                    })
                  }
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-emerald-500 px-5 py-3 font-[Plus_Jakarta_Sans] text-sm font-bold text-[#040B1A] hover:bg-emerald-400"
                >
                  Confirm on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-[#040B1A] px-5 py-3 font-[Plus_Jakarta_Sans] text-sm font-bold text-[#94A3B8] hover:text-white"
                >
                  Submit Another Role
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-surface cyan-ring mt-10 space-y-5 rounded-2xl p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="talent-company"
                    className="mb-2 block font-stat text-xs font-bold text-slate-200"
                  >
                    Company Name *
                  </label>
                  <input
                    id="talent-company"
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g., LankaTech Systems / Acme SaaS"
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="talent-contact"
                    className="mb-2 block font-stat text-xs font-bold text-slate-200"
                  >
                    Work Email or WhatsApp *
                  </label>
                  <input
                    id="talent-contact"
                    type="text"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="hr@company.com or +94 77 123 4567"
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="talent-model"
                    className="mb-2 block font-stat text-xs font-bold text-slate-200"
                  >
                    Engagement Model *
                  </label>
                  <select
                    id="talent-model"
                    value={engagementModel}
                    onChange={(e) => setEngagementModel(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white focus:border-[#00E5FF] focus:outline-none"
                  >
                    <option value="USD Remote Growth Pod">USD Remote Growth Pod</option>
                    <option value="Direct Permanent Placement">Direct Permanent Placement</option>
                    <option value="Staff Augmentation">Staff Augmentation</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="talent-pod"
                    className="mb-2 block font-stat text-xs font-bold text-slate-200"
                  >
                    Pod Tier / Target Role
                  </label>
                  <select
                    id="talent-pod"
                    value={selectedPod}
                    onChange={(e) => setSelectedPod(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white focus:border-[#00E5FF] focus:outline-none"
                  >
                    <option value="Part-Time Pod ($950/mo)">Part-Time Pod ($950/mo)</option>
                    <option value="Full-Time Solo + Senior Backup ($1,650/mo)">
                      Full-Time Solo + Senior Backup ($1,650/mo)
                    </option>
                    <option value="Full-Stack Pod ($2,800/mo)">Full-Stack Pod ($2,800/mo)</option>
                    <option value="Direct Junior/Mid Performance Marketer (LKR)">
                      Direct Junior/Mid Performance Marketer (LKR)
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="talent-brief"
                  className="mb-2 block font-stat text-xs font-bold text-slate-200"
                >
                  Channel Stack &amp; Timezone Requirements (Optional)
                </label>
                <textarea
                  id="talent-brief"
                  rows={3}
                  value={roleBrief}
                  onChange={(e) => setRoleBrief(e.target.value)}
                  placeholder="e.g., Meta Ads + GA4 + HubSpot, 4 hours EST overlap..."
                  className="w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none"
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
                disabled={isSubmitting}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#0066FF] px-6 py-4 font-[Plus_Jakarta_Sans] text-base font-extrabold text-white royal-glow transition hover:bg-[#1a75ff] disabled:opacity-60"
              >
                <span>{isSubmitting ? 'Submitting Brief...' : 'Get 48-Hour Candidate Shortlist'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
