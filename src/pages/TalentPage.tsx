import React, { useState } from 'react';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import {
  AVATAR_ASSETS,
  POD_SHOWCASE_ROLES,
  RoutePath,
  TALENT_POD_TIERS,
} from '../data/elevatexData';
import { AvatarPortrait, GlowCard, Reveal, SectionBackdrop } from '../components/MotionPrimitives';
import { trackEvent } from '../lib/analytics';
import { buildWhatsAppUrl, submitToTallyWebhook } from '../lib/integrations';

interface TalentPageProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
}

const SHORT_POD_BULLETS: Record<string, string[]> = {
  'pod-parttime': [
    '20 hrs/wk vetted performance marketer',
    'Weekly senior strategist QA reviews',
    'Zero-cost ongoing AI tool upskilling',
  ],
  'pod-fulltime': [
    '40 hrs/wk dedicated growth specialist',
    'Senior strategist roadmap and oversight',
    '14-day free replacement guarantee',
  ],
  'pod-fullstack': [
    '40h buyer plus 20h creative specialist',
    'GTM and Looker Studio attribution setup',
    'Bi-weekly Fractional CMO sprint syncs',
  ],
};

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
      <section className="relative overflow-hidden py-16 lg:py-24">
        <SectionBackdrop />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <Reveal className="space-y-7 lg:col-span-7">
              <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
                ElevateX Talent &amp; Remote Pods · 48-Hour Matching
              </p>

              <h1
                className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#181A2A] sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                Hire AI-Trained Marketers{' '}
                <span className="text-[#2B7FFF]">in 48 Hours.</span>
              </h1>

              <p className="max-w-xl text-base leading-[1.7] text-[#475569] sm:text-lg">
                Place vetted performance marketers directly or launch supervised USD Remote Growth
                Pods with continuous upskilling.
              </p>

              <div className="flex flex-col items-stretch gap-4 pt-1 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('talent-request')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="btn-glass-orange inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold text-white whitespace-nowrap shrink-0"
                >
                  <span>Request 48-Hr Shortlist</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/advisory')}
                  className="btn-glass-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-[#2B7FFF] whitespace-nowrap shrink-0"
                >
                  <span>Fractional CMO Advisory</span>
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-5">
              <div className="glass-ice cyan-ring rounded-3xl p-8 text-center">
                <div className="mx-auto flex justify-center">
                  <AvatarPortrait
                    src={AVATAR_ASSETS.talentPodLead}
                    alt="ElevateX IT Talent and Remote Growth Pod Lead"
                    name="Remote Growth Operator"
                    sizeClass="h-32 w-32"
                    variant="blue"
                    loading="eager"
                  />
                </div>
                <h2 className="mt-6 text-2xl font-extrabold text-[#181A2A]">
                  50%–65% Global Savings
                </h2>
                <p className="mx-auto mt-2 max-w-xs text-base leading-relaxed text-[#475569]">
                  Pre-vetted from the top 15% of Academy live-budget graduates.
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
              Managed Remote Pods
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              USD Growth Pods With <span className="text-[#2B7FFF]">Senior QA</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Every pod includes zero-cost ongoing AI and ad-platform upskilling.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {TALENT_POD_TIERS.map((tier, idx) => {
              const bullets = SHORT_POD_BULLETS[tier.id] || tier.features.slice(0, 3);
              return (
                <Reveal key={tier.id} delayMs={idx * 90}>
                  <GlowCard
                    className={`flex h-full flex-col justify-between rounded-2xl p-8 ${
                      tier.featured ? 'glass-warm border-[#FF7A1A]/55' : idx === 2 ? 'glass-ice' : ''
                    }`}
                  >
                    <div className="relative z-10">
                      <p
                        className={`font-stat text-xs font-bold ${
                          tier.featured ? 'text-[#FF7A1A]' : 'text-[#2B7FFF]'
                        }`}
                      >
                        {tier.featured ? 'Most Popular Pod' : tier.commitment}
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
                        {bullets.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7FFF]"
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
                      className={`relative z-10 mt-8 min-h-[44px] w-full rounded-xl px-4 py-3 text-sm font-bold whitespace-nowrap transition ${
                        tier.featured
                          ? 'btn-glass-orange text-white'
                          : 'btn-glass-secondary text-[#2B7FFF]'
                      }`}
                    >
                      Select Pod
                    </button>
                  </GlowCard>
                </Reveal>
              );
            })}
          </div>

          <div className="glass-ice mt-8 flex items-start gap-3 rounded-2xl p-6">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#2B7FFF]" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[#475569]">
              <strong className="text-[#181A2A]">Zero-Cost Continuous Upskilling:</strong> Whenever
              Meta CAPI, Google PMax, or GEO shifts, your marketer is re-trained inside our labs at
              no cost.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/80 py-20 lg:py-28">
        <SectionBackdrop />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <Reveal className="max-w-xl">
            <p className="font-stat text-xs font-bold tracking-wide text-[#FF7A1A]">
              Inside Every Full-Stack Pod
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              3-Person <span className="text-[#2B7FFF]">Agency Pod</span> Structure
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Trained together inside ElevateX labs so creative, media buying, and analytics never
              work in silos.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {POD_SHOWCASE_ROLES.map((pod, idx) => (
              <Reveal key={pod.id} delayMs={idx * 90}>
                <GlowCard
                  className={`group flex h-full flex-col justify-between rounded-2xl p-8 ${
                    idx === 0 ? 'glass-warm' : idx === 1 ? 'glass-ice' : ''
                  }`}
                >
                  <div className="relative z-10">
                    <div className="flex items-center gap-4">
                      <AvatarPortrait
                        src={pod.avatarUrl}
                        alt={pod.avatarAlt}
                        name={pod.role}
                        sizeClass="h-16 w-16"
                        variant={idx % 2 === 0 ? 'orange' : 'blue'}
                        className="group-hover:scale-105"
                      />
                      <div>
                        <p className="font-stat text-xs font-bold text-[#2B7FFF]">
                          {pod.seatLabel}
                        </p>
                        <h3 className="text-lg font-bold text-[#181A2A]">
                          {pod.role}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#475569]">{pod.focus}</p>
                  </div>

                  <p className="relative z-10 mt-5 border-t border-white/75 pt-4 font-stat text-xs font-bold text-[#FF7A1A]">
                    {pod.kpiTarget}
                  </p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="talent-request" className="border-t border-white/80 bg-white/20 py-20 backdrop-blur-[2px] lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
              48-Hour Talent Matching
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Request Your <span className="text-[#FF7A1A]">Candidate Shortlist</span>
            </h2>
          </div>

          {submittedRef ? (
            <div className="glass-surface cyan-ring mt-10 space-y-5 rounded-3xl p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2B7FFF] ring-4 ring-white/80">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#181A2A]">
                Talent Brief Logged
              </h3>
              <p className="mx-auto max-w-md text-sm text-[#475569]">
                Expect curated Loom candidate portfolios for{' '}
                <strong className="text-[#181A2A]">{companyName}</strong> within 48 hours.
              </p>
              <div className="glass-ice inline-block rounded-xl px-4 py-2 font-stat text-xs text-[#2B7FFF]">
                Request ID: <strong className="text-[#181A2A]">{submittedRef}</strong>
              </div>
              <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(
                    `Hi ElevateX Talent! I submitted a 48-hr hiring brief.\nRef: ${submittedRef}\nCompany: ${companyName}\nPod: ${selectedPod}`,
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
                  className="btn-glass-orange inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-3 text-sm font-bold text-white"
                >
                  Confirm on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="btn-glass-secondary inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-3 text-sm font-bold text-[#475569] hover:text-[#181A2A]"
                >
                  Submit Another Role
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-surface cyan-ring mt-10 space-y-6 rounded-3xl p-8"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="talent-company"
                    className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                  >
                    Company Name *
                  </label>
                  <input
                    id="talent-company"
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="LankaTech Systems"
                    className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] placeholder-slate-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="talent-contact"
                    className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                  >
                    Work Email or WhatsApp *
                  </label>
                  <input
                    id="talent-contact"
                    type="text"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="hr@company.com"
                    className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] placeholder-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="talent-model"
                    className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                  >
                    Engagement Model *
                  </label>
                  <select
                    id="talent-model"
                    value={engagementModel}
                    onChange={(e) => setEngagementModel(e.target.value)}
                    className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] focus:outline-none"
                  >
                    <option value="USD Remote Growth Pod">USD Remote Growth Pod</option>
                    <option value="Direct Permanent Placement">Direct Permanent Placement</option>
                    <option value="Staff Augmentation">Staff Augmentation</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="talent-pod"
                    className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                  >
                    Pod Tier / Role *
                  </label>
                  <select
                    id="talent-pod"
                    value={selectedPod}
                    onChange={(e) => setSelectedPod(e.target.value)}
                    className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] focus:outline-none"
                  >
                    <option value="Part-Time Pod ($950/mo)">Part-Time Pod ($950/mo)</option>
                    <option value="Full-Time Solo + Senior Backup ($1,650/mo)">
                      Full-Time Solo + Senior Backup ($1,650/mo)
                    </option>
                    <option value="Full-Stack Pod ($2,800/mo)">Full-Stack Pod ($2,800/mo)</option>
                    <option value="Direct Performance Marketer (LKR)">
                      Direct Performance Marketer (LKR)
                    </option>
                  </select>
                </div>
              </div>

              <details className="glass-ice rounded-2xl p-4">
                <summary className="cursor-pointer font-stat text-xs font-bold text-[#2B7FFF] hover:underline">
                  Add Optional Timezone &amp; Channel Stack Notes
                </summary>
                <div className="mt-3">
                  <textarea
                    id="talent-brief"
                    rows={3}
                    value={roleBrief}
                    onChange={(e) => setRoleBrief(e.target.value)}
                    placeholder="e.g., Meta Ads + GA4 + HubSpot, 4 hours EST overlap..."
                    className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] placeholder-slate-400 focus:outline-none"
                  />
                </div>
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
                disabled={isSubmitting}
                className="btn-glass-orange inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl px-6 py-4 text-base font-bold text-white disabled:opacity-60"
              >
                <span>{isSubmitting ? 'Submitting Brief...' : 'Get 48-Hour Shortlist'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
