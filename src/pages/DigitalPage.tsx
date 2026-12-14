import React, { useState, useEffect } from 'react';
import { ArrowRight, Check, Globe, Video } from 'lucide-react';
import {
  AGENCY_LOCAL_PACKAGES,
  AGENCY_USD_ADDONS,
  AGENCY_USD_PACKAGES,
  RoutePath,
} from '../data/elevatexData';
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

export const DigitalPage: React.FC<DigitalPageProps> = ({ initialHash, onNavigate }) => {
  const [region, setRegion] = useState<'lkr' | 'usd'>('lkr');
  const [selectedInterest, setSelectedInterest] = useState<string>('Growth & Scale (LKR 65,000/mo)');

  // Free 3-Minute Loom Audit Form State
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
      setFormError('Please enter your website URL or Facebook/Instagram page link.');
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
      {/* 1. AGENCY HERO */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-stat font-medium text-[#00E5FF]">
                <span>digital.elevatex.lk</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-white">Performance Growth Agency</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-[#94A3B8]">Local SMEs &amp; Global Brands</span>
              </div>

              <h1
                className="font-[Plus_Jakarta_Sans] text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                Stop Boosting Posts.{' '}
                <span className="bg-gradient-to-r from-[#00E5FF] to-[#0066FF] bg-clip-text text-transparent">
                  Start Scaling.
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                Random boosted posts burn ad budget without tracking attribution. ElevateX Digital
                deploys supervised 3-person{' '}
                <strong className="font-semibold text-white">
                  Creative, Media Buying, and Tracking pods
                </strong>{' '}
                built around Meta CAPI, Google Search, AI creative velocity, and live Looker Studio
                ROAS dashboards.
              </p>

              <div className="flex flex-col items-stretch gap-3.5 pt-2 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0066FF] px-6 py-3.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-white whitespace-nowrap shrink-0 royal-glow transition hover:bg-[#1a75ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
                >
                  <span>Request Free 3-Min Loom Audit</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/talent')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0B162C] px-6 py-3.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-white whitespace-nowrap shrink-0 transition hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
                >
                  <span>Need Dedicated Talent? View Pods</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-surface cyan-ring flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
                <div>
                  <p className="font-stat text-xs font-bold text-[#00E5FF]">
                    Why Brands Switch to ElevateX Digital
                  </p>
                  <h2 className="mt-1 font-[Plus_Jakarta_Sans] text-xl font-bold text-white">
                    Full-Funnel Execution Without Agency Bloat
                  </h2>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-xl border border-white/10 bg-[#040B1A] p-4">
                      <p className="font-stat text-xs font-bold text-[#00E5FF]">
                        01. Server-Side Tracking Hygiene
                      </p>
                      <p className="mt-1 text-sm text-slate-200">
                        Meta Conversions API (CAPI), GTM, and GA4 event deduplication before a
                        single rupee or dollar scales.
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#040B1A] p-4">
                      <p className="font-stat text-xs font-bold text-[#00E5FF]">
                        02. AI Creative Testing Velocity
                      </p>
                      <p className="mt-1 text-sm text-slate-200">
                        Weekly static and short-form video hook variations designed to defeat ad
                        fatigue and lower CPA.
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#040B1A] p-4">
                      <p className="font-stat text-xs font-bold text-[#00E5FF]">
                        03. Live Looker Studio Transparency
                      </p>
                      <p className="mt-1 text-sm text-slate-200">
                        24/7 live access to spend, cost-per-lead, and ROAS—never hidden behind
                        cherry-picked monthly PDFs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CURRENCY & REGION SWITCHER + PACKAGES */}
      <section className="border-t border-white/10 bg-[#081226]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-stat text-xs font-bold text-[#00E5FF]">
                Transparent Growth Retainers
              </p>
              <h2 className="mt-1 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl">
                {region === 'lkr'
                  ? 'Sri Lanka Local SME Packages (LKR)'
                  : 'International Performance Retainers (USD)'}
              </h2>
            </div>

            {/* Region & Currency Switcher */}
            <div className="inline-flex items-center gap-1.5 self-start rounded-xl border border-white/10 bg-[#040B1A] p-1.5 md:self-auto">
              <button
                type="button"
                onClick={() => handleRegionSwitch('lkr')}
                className={`min-h-[40px] rounded-lg px-4 py-2 font-stat text-xs font-bold whitespace-nowrap shrink-0 transition ${
                  region === 'lkr'
                    ? 'bg-[#00E5FF] text-[#040B1A]'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                LKR Local (Sri Lanka)
              </button>
              <button
                type="button"
                onClick={() => handleRegionSwitch('usd')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 font-stat text-xs font-bold whitespace-nowrap shrink-0 transition ${
                  region === 'usd'
                    ? 'bg-[#0066FF] text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>USD International</span>
              </button>
            </div>
          </div>

          {/* 3 Retainer Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {activePackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`glass-surface flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                  pkg.popular ? 'cyan-ring border-[#00E5FF]' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-stat text-xs">
                    <span className="font-bold text-[#00E5FF]">
                      {pkg.popular ? 'Most Selected' : region === 'lkr' ? 'Local SME' : 'Global B2B / D2C'}
                    </span>
                    <span className="text-[#94A3B8]">Monthly Retainer</span>
                  </div>

                  <h3 className="mt-2 font-[Plus_Jakarta_Sans] text-2xl font-bold text-white">
                    {pkg.name}
                  </h3>

                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-stat text-3xl font-bold text-white sm:text-4xl">
                      {pkg.price}
                    </span>
                    <span className="font-stat text-sm text-[#94A3B8]">{pkg.cadence}</span>
                  </div>

                  <p className="mt-2 text-sm text-[#94A3B8]">{pkg.bestFor}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-slate-200">
                    {pkg.deliverables.map((item) => (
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
                  onClick={() => handlePackageSelect(`${pkg.name} (${pkg.price}${pkg.cadence})`)}
                  className={`mt-6 min-h-[44px] w-full rounded-xl px-4 py-3 font-[Plus_Jakarta_Sans] text-sm font-bold whitespace-nowrap transition ${
                    pkg.popular
                      ? 'bg-[#00E5FF] text-[#040B1A] hover:bg-cyan-300'
                      : 'bg-[#0066FF] text-white hover:bg-[#1a75ff]'
                  }`}
                >
                  Request Loom Audit for {pkg.name}
                </button>
              </div>
            ))}
          </div>

          {/* International One-Time Add-Ons & Pilot Strip */}
          {region === 'usd' && (
            <div className="mt-10 rounded-2xl border border-white/10 bg-[#040B1A] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <p className="font-stat text-xs font-bold text-[#00E5FF]">
                    International One-Time Sprints &amp; Pilots
                  </p>
                  <h3 className="mt-1 font-[Plus_Jakarta_Sans] text-xl font-bold text-white">
                    Fixed-Scope Add-Ons &amp; 30-Day Low-Risk Pilot
                  </h3>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {AGENCY_USD_ADDONS.map((addon) => (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => handlePackageSelect(`${addon.title} (${addon.price})`)}
                    className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B162C]/80 p-5 text-left transition hover:border-[#00E5FF]/50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-[Plus_Jakarta_Sans] text-sm font-bold text-white">
                          {addon.title}
                        </span>
                        <span className="font-stat text-sm font-bold text-[#00E5FF] shrink-0">
                          {addon.price}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">{addon.note}</p>
                    </div>
                    <span className="mt-3 font-stat text-xs font-bold text-[#00E5FF]">
                      Add to Audit Request →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. FREE 3-MINUTE LOOM VIDEO AUDIT FORM */}
      <section id="audit" className="border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 font-stat text-xs font-bold text-[#00E5FF]">
              <Video className="h-4 w-4" aria-hidden="true" />
              <span>Free 3-Minute Loom Video Audit</span>
            </div>
            <h2 className="mt-2 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl">
              Get a Personalized Teardown of Your Ads &amp; Funnel
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
              Share your brand URL and ad spend range. A senior ElevateX strategist will record a
              custom 3-minute Loom video showing exact tracking leaks, creative fixes, and scaling
              quick wins—free with zero obligation.
            </p>
          </div>

          {auditSubmittedRef ? (
            <div className="glass-surface cyan-ring mt-10 rounded-2xl p-8 text-center space-y-5">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/20 text-emerald-400">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-[Plus_Jakarta_Sans] text-2xl font-extrabold text-white">
                Loom Audit Request Received
              </h3>
              <p className="mx-auto max-w-lg text-sm text-[#94A3B8]">
                Your audit for <strong className="text-white">{businessName}</strong> (
                {selectedInterest}) is queued. Expect your 3-minute Loom video within 24 business
                hours.
              </p>
              <div className="inline-block rounded-xl border border-white/10 bg-[#040B1A] px-4 py-2.5 font-stat text-xs text-[#00E5FF]">
                Audit Ticket: <strong className="text-white">{auditSubmittedRef}</strong>
              </div>
              <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(
                    `Hi ElevateX Digital! I just requested my Free 3-Minute Loom Audit.\nTicket: ${auditSubmittedRef}\nBusiness: ${businessName}\nURL: ${websiteOrSocial}\nAd Spend: ${adSpend}\nInterest: ${selectedInterest}`,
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
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-emerald-500 px-5 py-3 font-[Plus_Jakarta_Sans] text-sm font-bold text-[#040B1A] transition hover:bg-emerald-400"
                >
                  Fast-Track via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setAuditSubmittedRef(null);
                    setBusinessName('');
                    setWebsiteOrSocial('');
                    setContactInfo('');
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-[#040B1A] px-5 py-3 font-[Plus_Jakarta_Sans] text-sm font-bold text-[#94A3B8] hover:text-white"
                >
                  Submit Another Brand
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleAuditSubmit}
              noValidate
              className="glass-surface cyan-ring mt-10 space-y-5 rounded-2xl p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="audit-business"
                    className="mb-2 block font-stat text-xs font-bold text-slate-200"
                  >
                    Business / Brand Name *
                  </label>
                  <input
                    id="audit-business"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g., Ceylon Botanics / NovaSaaS"
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="audit-url"
                    className="mb-2 block font-stat text-xs font-bold text-slate-200"
                  >
                    Website or Social URL *
                  </label>
                  <input
                    id="audit-url"
                    type="text"
                    required
                    value={websiteOrSocial}
                    onChange={(e) => setWebsiteOrSocial(e.target.value)}
                    placeholder="https://yourbrand.com or instagram.com/brand"
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="audit-spend"
                    className="mb-2 block font-stat text-xs font-bold text-slate-200"
                  >
                    Monthly Ad Spend Range *
                  </label>
                  <select
                    id="audit-spend"
                    value={adSpend}
                    onChange={(e) => setAdSpend(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white focus:border-[#00E5FF] focus:outline-none"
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
                    className="mb-2 block font-stat text-xs font-bold text-slate-200"
                  >
                    WhatsApp Number or Work Email *
                  </label>
                  <input
                    id="audit-contact"
                    type="text"
                    required
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="+94 77 123 4567 or founder@brand.com"
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="audit-interest"
                  className="mb-2 block font-stat text-xs font-bold text-slate-200"
                >
                  Selected Retainer or Sprint Interest
                </label>
                <input
                  id="audit-interest"
                  type="text"
                  value={selectedInterest}
                  onChange={(e) => setSelectedInterest(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-[#00E5FF] focus:border-[#00E5FF] focus:outline-none"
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
                <span>
                  {isSubmitting
                    ? 'Submitting Audit Request...'
                    : 'Send My Free 3-Minute Loom Audit'}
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
