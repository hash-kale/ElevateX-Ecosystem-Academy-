import React, { useState, useEffect } from 'react';
import { ArrowRight, Check, Globe, Video } from 'lucide-react';
import {
  AGENCY_LOCAL_PACKAGES,
  AGENCY_USD_ADDONS,
  AGENCY_USD_PACKAGES,
  AVATAR_ASSETS,
  RoutePath,
} from '../data/elevatexData';
import { AvatarPortrait, GlowCard, Reveal, SectionBackdrop } from '../components/MotionPrimitives';
import { trackEvent } from '../lib/analytics';
import { buildWhatsAppUrl, submitToTallyWebhook } from '../lib/integrations';

interface DigitalPageProps {
  initialHash?: string;
  onNavigate: (route: RoutePath, hash?: string) => void;
}

const AD_SPEND_RANGES_LKR = [
  'Under LKR 50,000 / mo',
  'LKR 50,000 – 150,000 / mo',
  'LKR 150,000 – 500,000 / mo',
  'LKR 500,000+ / mo',
];

const AD_SPEND_RANGES_USD = [
  '$1,000 – $3,000 / mo',
  '$3,000 – $10,000 / mo',
  '$10,000 – $25,000 / mo',
  '$25,000+ / mo',
];

const SHORT_BULLETS_MAP: Record<string, string[]> = {
  'lkr-launch': [
    'Meta Ads management for 2 campaigns',
    '6 custom AI-enhanced static creatives',
    'Meta Pixel & WhatsApp lead routing',
  ],
  'lkr-growth': [
    'Meta Ads plus Google or TikTok',
    '4 Reels and 8 static creatives',
    'Live Looker Studio ROAS dashboard',
  ],
  'lkr-partner': [
    'Omnichannel ads and CRO funnels',
    'Dedicated 3-person Agency Pod',
    'Weekly strategist sprint reviews',
  ],
  'usd-starter': [
    'Meta or Google campaign management',
    '8 direct-response ad creatives',
    'GA4 and CAPI tracking hygiene',
  ],
  'usd-scale': [
    'Meta, Google, and TikTok ads',
    '14 static and video creatives',
    'Real-time Looker Studio attribution',
  ],
  'usd-partner': [
    'Full-funnel ads, CRO, and GEO',
    'Weekly Fractional CMO sprints',
    'Dedicated ElevateX Senior Pod',
  ],
};

export const DigitalPage: React.FC<DigitalPageProps> = ({ initialHash, onNavigate }) => {
  const [region, setRegion] = useState<'lkr' | 'usd'>('lkr');
  const [selectedInterest, setSelectedInterest] = useState<string>('Growth & Scale (LKR 65,000/mo)');

  const [businessName, setBusinessName] = useState('');
  const [websiteOrSocial, setWebsiteOrSocial] = useState('');
  const [adSpend, setAdSpend] = useState(AD_SPEND_RANGES_LKR[1]);
  const [contactInfo, setContactInfo] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [auditSubmittedRef, setAuditSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialHash === 'audit') {
      const el = document.getElementById('audit');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [initialHash]);

  const handleRegionSwitch = (nextRegion: 'lkr' | 'usd') => {
    setRegion(nextRegion);
    if (nextRegion === 'lkr') {
      setSelectedInterest('Growth & Scale (LKR 65,000/mo)');
      setAdSpend(AD_SPEND_RANGES_LKR[1]);
    } else {
      setSelectedInterest('Scale Engine ($1,450/mo)');
      setAdSpend(AD_SPEND_RANGES_USD[1]);
    }
  };

  const handlePackageSelect = (label: string) => {
    setSelectedInterest(label);
    document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (businessName.trim().length < 2) {
      setFormError('Please enter your business or brand name.');
      return;
    }
    if (websiteOrSocial.trim().length < 4) {
      setFormError('Please enter your website URL or social page link.');
      return;
    }
    if (contactInfo.trim().length < 5) {
      setFormError('Please enter a valid WhatsApp number or email address.');
      return;
    }

    setIsSubmitting(true);
    const result = await submitToTallyWebhook('loom_audit', {
      region,
      businessName: businessName.trim(),
      websiteOrSocial: websiteOrSocial.trim(),
      adSpend,
      selectedInterest,
      contactInfo: contactInfo.trim(),
    });

    trackEvent('Audit_Request_Submit', {
      referenceId: result.referenceId,
      region,
      adSpend,
      interest: selectedInterest,
    });

    setIsSubmitting(false);
    setAuditSubmittedRef(result.referenceId);
  };

  const activePackages = region === 'lkr' ? AGENCY_LOCAL_PACKAGES : AGENCY_USD_PACKAGES;
  const spendOptions = region === 'lkr' ? AD_SPEND_RANGES_LKR : AD_SPEND_RANGES_USD;

  return (
    <div className="relative z-10">
      <section className="relative overflow-hidden py-16 lg:py-24">
        <SectionBackdrop />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <Reveal className="space-y-7 lg:col-span-7">
              <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
                ElevateX Digital Agency · Colombo &amp; Global
              </p>

              <h1
                className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#181A2A] sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                Stop Boosting Posts.{' '}
                <span className="text-[#FF7A1A]">Start Scaling.</span>
              </h1>

              <p className="max-w-xl text-base leading-[1.7] text-[#475569] sm:text-lg">
                Deploy supervised 3-person Creative, Media Buying, and Tracking pods engineered for
                measurable ROAS.
              </p>

              <div className="flex flex-col items-stretch gap-4 pt-1 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="btn-glass-orange inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold text-white whitespace-nowrap shrink-0"
                >
                  <span>Request Free Loom Audit</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/talent')}
                  className="btn-glass-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-[#2B7FFF] whitespace-nowrap shrink-0"
                >
                  <span>Hire Dedicated Talent</span>
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-5">
              <div className="glass-surface cyan-ring rounded-3xl p-8 text-center">
                <div className="mx-auto flex justify-center">
                  <AvatarPortrait
                    src={AVATAR_ASSETS.liveMentor}
                    alt="ElevateX Digital Agency Live Media Buyer Lead"
                    name="Digital Agency Lead"
                    sizeClass="h-32 w-32"
                    variant="orange"
                    loading="eager"
                  />
                </div>
                <h2 className="mt-6 text-2xl font-extrabold text-[#181A2A]">
                  Zero Agency Bloat
                </h2>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-[#475569]">
                  Meta CAPI tracking, AI creative testing, and live Looker Studio reporting.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/80 bg-white/20 py-20 backdrop-blur-[2px] lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
                Monthly Retainers
              </p>
              <h2
                className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {region === 'lkr' ? (
                  <>
                    Sri Lanka <span className="text-[#FF7A1A]">SME Packages</span>
                  </>
                ) : (
                  <>
                    International <span className="text-[#2B7FFF]">Growth Packages</span>
                  </>
                )}
              </h2>
            </div>

            <div className="glass-surface inline-flex items-center gap-1.5 self-start rounded-xl p-1.5 md:self-auto">
              <button
                type="button"
                onClick={() => handleRegionSwitch('lkr')}
                className={`min-h-[40px] rounded-lg px-4 py-2 font-stat text-xs font-bold whitespace-nowrap shrink-0 transition ${
                  region === 'lkr'
                    ? 'btn-glass-orange text-white'
                    : 'text-[#475569] hover:text-[#181A2A]'
                }`}
              >
                LKR Local
              </button>
              <button
                type="button"
                onClick={() => handleRegionSwitch('usd')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 font-stat text-xs font-bold whitespace-nowrap shrink-0 transition ${
                  region === 'usd'
                    ? 'bg-[#2B7FFF] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#181A2A]'
                }`}
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>USD Global</span>
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {activePackages.map((pkg, idx) => {
              const bullets = SHORT_BULLETS_MAP[pkg.id] || pkg.deliverables.slice(0, 3);
              return (
                <Reveal key={pkg.id} delayMs={idx * 90}>
                  <GlowCard
                    className={`flex h-full flex-col justify-between rounded-2xl p-8 ${
                      pkg.popular ? 'glass-warm border-[#FF7A1A]/55' : idx === 2 ? 'glass-ice' : ''
                    }`}
                  >
                    <div className="relative z-10">
                      <p
                        className={`font-stat text-xs font-bold ${
                          pkg.popular ? 'text-[#FF7A1A]' : 'text-[#2B7FFF]'
                        }`}
                      >
                        {pkg.popular ? 'Most Popular Pod' : region === 'lkr' ? 'Local SME' : 'Global Brand'}
                      </p>

                      <h3 className="mt-2 text-2xl font-bold text-[#181A2A]">
                        {pkg.name}
                      </h3>

                      <div className="mt-4 flex items-baseline gap-1">
                        <span className="price-transition font-stat text-4xl font-extrabold text-[#181A2A]">
                          {pkg.price}
                        </span>
                        <span className="font-stat text-sm text-[#475569]">{pkg.cadence}</span>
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
                      onClick={() => handlePackageSelect(`${pkg.name} (${pkg.price}${pkg.cadence})`)}
                      className={`relative z-10 mt-8 min-h-[44px] w-full rounded-xl px-4 py-3 text-sm font-bold whitespace-nowrap transition ${
                        pkg.popular
                          ? 'btn-glass-orange text-white'
                          : 'btn-glass-secondary text-[#2B7FFF]'
                      }`}
                    >
                      Request Loom Audit
                    </button>
                  </GlowCard>
                </Reveal>
              );
            })}
          </div>

          {region === 'usd' && (
            <details className="glass-surface mt-8 rounded-2xl p-6">
              <summary className="cursor-pointer text-sm font-bold text-[#2B7FFF] hover:underline">
                View International One-Time Sprints &amp; 30-Day Pilots
              </summary>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {AGENCY_USD_ADDONS.map((addon) => (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => handlePackageSelect(`${addon.title} (${addon.price})`)}
                    className="glass-ice flex flex-col justify-between rounded-xl p-6 text-left transition hover:border-[#FF7A1A]/50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#181A2A]">
                          {addon.title}
                        </span>
                        <span className="font-stat text-sm font-bold text-[#FF7A1A] shrink-0">
                          {addon.price}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#475569]">{addon.note}</p>
                    </div>
                    <span className="mt-3 font-stat text-xs font-bold text-[#2B7FFF]">
                      Select Sprint →
                    </span>
                  </button>
                ))}
              </div>
            </details>
          )}
        </div>
      </section>

      <section id="audit" className="relative overflow-hidden border-t border-white/80 py-20 lg:py-28">
        <SectionBackdrop />
        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
              <Video className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Free 3-Minute Loom Audit</span>
            </div>
            <h2
              className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Get a Custom <span className="text-[#FF7A1A]">Ad &amp; Funnel Teardown</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#475569]">
              We record a personalized 3-minute audit showing tracking leaks and quick scaling wins.
            </p>
          </div>

          {auditSubmittedRef ? (
            <div className="glass-surface cyan-ring mt-10 space-y-5 rounded-3xl p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF7ED] text-[#FF7A1A] ring-4 ring-white/80">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#181A2A]">
                Audit Request Received
              </h3>
              <p className="mx-auto max-w-md text-sm text-[#475569]">
                Expect your 3-minute Loom video for{' '}
                <strong className="text-[#181A2A]">{businessName}</strong> within 24 business hours.
              </p>
              <div className="glass-ice inline-block rounded-xl px-4 py-2 font-stat text-xs text-[#2B7FFF]">
                Ticket: <strong className="text-[#181A2A]">{auditSubmittedRef}</strong>
              </div>
              <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(
                    `Hi ElevateX Digital! I requested a 3-Min Loom Audit.\nTicket: ${auditSubmittedRef}\nBusiness: ${businessName}\nURL: ${websiteOrSocial}`,
                    '/digital'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('WhatsApp_Click', {
                      source: 'audit_confirmation',
                      referenceId: auditSubmittedRef,
                    })
                  }
                  className="btn-glass-orange inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-3 text-sm font-bold text-white"
                >
                  Confirm on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setAuditSubmittedRef(null);
                    setBusinessName('');
                    setWebsiteOrSocial('');
                    setContactInfo('');
                  }}
                  className="btn-glass-secondary inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-3 text-sm font-bold text-[#475569] hover:text-[#181A2A]"
                >
                  Submit Another Brand
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleAuditSubmit}
              noValidate
              className="glass-surface cyan-ring mt-10 space-y-6 rounded-3xl p-8"
            >
              <div className="glass-ice flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3.5">
                  <AvatarPortrait
                    src={AVATAR_ASSETS.cmoAdvisor}
                    alt="ElevateX Fractional CMO and Advisory Lead reviewing your Growth Audit"
                    name="Fractional CMO Lead"
                    sizeClass="h-14 w-14"
                    variant="blue"
                  />
                  <div>
                    <p className="font-stat text-xs font-bold text-[#2B7FFF]">
                      Fractional CMO &amp; Growth Audit Lead
                    </p>
                    <p className="text-sm font-bold text-[#181A2A]">
                      1-on-1 Loom &amp; Strategy Review
                    </p>
                    <p className="text-xs text-[#475569]">
                      Delivered personally within 24 business hours.
                    </p>
                  </div>
                </div>
                <span className="font-stat text-xs font-bold text-[#FF7A1A]">
                  Complimentary Audit
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="audit-business"
                    className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                  >
                    Business / Brand Name *
                  </label>
                  <input
                    id="audit-business"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Ceylon Botanics"
                    className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] placeholder-slate-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="audit-url"
                    className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                  >
                    Website or Social URL *
                  </label>
                  <input
                    id="audit-url"
                    type="text"
                    required
                    value={websiteOrSocial}
                    onChange={(e) => setWebsiteOrSocial(e.target.value)}
                    placeholder="https://yourbrand.com"
                    className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] placeholder-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="audit-spend"
                    className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                  >
                    Monthly Ad Spend *
                  </label>
                  <select
                    id="audit-spend"
                    value={adSpend}
                    onChange={(e) => setAdSpend(e.target.value)}
                    className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] focus:outline-none"
                  >
                    {spendOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="audit-contact"
                    className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                  >
                    WhatsApp or Email *
                  </label>
                  <input
                    id="audit-contact"
                    type="text"
                    required
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="+94 77 123 4567"
                    className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] placeholder-slate-400 focus:outline-none"
                  />
                </div>
              </div>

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
                <span>
                  {isSubmitting ? 'Submitting Request...' : 'Send Free 3-Minute Loom Audit'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
