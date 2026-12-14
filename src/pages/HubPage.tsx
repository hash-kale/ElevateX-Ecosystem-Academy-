import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers, RefreshCw } from 'lucide-react';
import { FLYWHEEL_STAGES, PILLAR_CARDS, RoutePath } from '../data/elevatexData';
import { SuccessStoriesCarousel } from '../components/SuccessStoriesCarousel';

interface HubPageProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
}

export const HubPage: React.FC<HubPageProps> = ({ onNavigate }) => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const activeStage = FLYWHEEL_STAGES[activeStageIndex];

  return (
    <div className="relative z-10">
      {/* 1. HERO SECTION */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Proposition */}
            <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-stat font-medium text-[#00E5FF]">
                <span>LEARN. BUILD. SCALE.</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-[#94A3B8]">elevatex.lk Ecosystem</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-white">Batch 01 Admissions Open</span>
              </div>

              <h1
                className="font-[Plus_Jakarta_Sans] text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]"
                style={{ textWrap: 'balance' }}
              >
                Sri Lanka&apos;s AI-First Marketing &amp; Growth{' '}
                <span className="bg-gradient-to-r from-[#00E5FF] to-[#0066FF] bg-clip-text text-transparent">
                  Ecosystem.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                ElevateX unites four integrated growth engines—
                <strong className="font-semibold text-white">Academy</strong>,{' '}
                <strong className="font-semibold text-white">Digital Agency</strong>,{' '}
                <strong className="font-semibold text-white">IT Talent &amp; Remote Pods</strong>,
                and <strong className="font-semibold text-white">Fractional CMO Advisory</strong>
                —into a single self-feeding career and revenue flywheel.
              </p>

              {/* Dual Hero CTAs */}
              <div className="flex flex-col items-stretch gap-3.5 pt-2 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onNavigate('/academy')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0066FF] px-6 py-3.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-white whitespace-nowrap shrink-0 royal-glow transition hover:bg-[#1a75ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
                >
                  <span>Explore Academy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/digital', 'audit')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-[#0B162C] px-6 py-3.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-white whitespace-nowrap shrink-0 transition hover:border-[#00E5FF]/50 hover:text-[#00E5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
                >
                  <span>Book a Growth Audit</span>
                  <ArrowUpRight className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Interactive Self-Feeding Flywheel Visual */}
            <div className="lg:col-span-6">
              <div className="glass-surface cyan-ring flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="font-stat text-xs font-bold text-[#00E5FF]">
                      Interactive Architecture
                    </p>
                    <h2 className="font-[Plus_Jakarta_Sans] text-xl font-bold text-white">
                      The Self-Feeding Flywheel
                    </h2>
                  </div>
                  <RefreshCw className="h-5 w-5 text-[#00E5FF]" aria-hidden="true" />
                </div>

                {/* 4-Node Flywheel Visual Selector */}
                <div className="my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {FLYWHEEL_STAGES.map((stage, idx) => {
                    const isSelected = idx === activeStageIndex;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setActiveStageIndex(idx)}
                        className={`flex flex-col items-start rounded-xl border p-4 text-left transition ${
                          isSelected
                            ? 'border-[#00E5FF] bg-[#040B1A] shadow-[0_0_24px_-8px_rgba(0,229,255,0.4)]'
                            : 'border-white/10 bg-[#040B1A]/60 hover:border-white/25'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span
                            className={`font-stat text-xs font-bold ${
                              isSelected ? 'text-[#00E5FF]' : 'text-[#94A3B8]'
                            }`}
                          >
                            Stage {stage.step}
                          </span>
                          <span className="font-stat text-[11px] text-[#94A3B8]">
                            {stage.subbrand}
                          </span>
                        </div>
                        <p className="mt-1.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-white">
                          {stage.title}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Active Flywheel Stage Detail Readout */}
                <div className="rounded-xl border border-white/10 bg-[#040B1A]/90 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-stat text-xs font-bold text-[#00E5FF]">
                      {activeStage.step}. {activeStage.title}
                    </span>
                    <span className="font-stat text-xs font-bold text-white">
                      {activeStage.metric}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {activeStage.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-xs">
                    <div className="flex items-center gap-2 text-[#94A3B8]">
                      <span>{activeStage.inputLabel}</span>
                      <span aria-hidden="true" className="text-[#00E5FF]">→</span>
                      <span className="font-medium text-white">{activeStage.outputLabel}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(activeStage.route)}
                      className="inline-flex items-center gap-1 font-[Plus_Jakarta_Sans] font-bold text-[#00E5FF] whitespace-nowrap hover:underline"
                    >
                      <span>Open {activeStage.route}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Proof Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
            <div>
              <p className="font-stat text-2xl font-bold text-white sm:text-3xl">0% Exams</p>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                100% live campaign execution
              </p>
            </div>
            <div>
              <p className="font-stat text-2xl font-bold text-[#00E5FF] sm:text-3xl">LKR 8,000</p>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                Academy-funded ad budget / student
              </p>
            </div>
            <div>
              <p className="font-stat text-2xl font-bold text-white sm:text-3xl">48 Hours</p>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                Vetted AI marketer placement
              </p>
            </div>
            <div>
              <p className="font-stat text-2xl font-bold text-white sm:text-3xl">50%–65%</p>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                Cost savings on USD Remote Pods
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PILLAR ROUTING CARDS */}
      <section className="border-t border-white/10 bg-[#081226]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-stat font-bold text-[#00E5FF]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Four Specialized Portals</span>
              </div>
              <h2
                className="mt-2 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Choose Your Entry Point Into ElevateX
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#94A3B8]">
              Whether you are launching an AI-first marketing career, scaling a Sri Lankan SME, or
              hiring a remote growth pod, select your dedicated path below.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PILLAR_CARDS.map((card) => (
              <div
                key={card.route}
                className="glass-surface glass-surface-interactive flex flex-col justify-between rounded-2xl p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
                    <span className="font-stat font-bold text-[#00E5FF]">
                      {card.index}. {card.domain}
                    </span>
                    <span>{card.audience}</span>
                  </div>

                  <h3 className="mt-3 font-[Plus_Jakarta_Sans] text-2xl font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {card.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-200">
                    {card.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(card.route)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0066FF] px-5 py-2.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-white whitespace-nowrap transition hover:bg-[#1a75ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW THE ECOSYSTEM COMPOUNDS VALUE */}
      <section className="border-t border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-3">
              <p className="font-stat text-xs font-bold text-[#00E5FF]">For Students &amp; Talent</p>
              <h3 className="font-[Plus_Jakarta_Sans] text-xl font-bold text-white">
                Graduate With Live Ad Spend, Not Paper Certificates
              </h3>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                Every Academy cohort runs live campaigns on Meta and Google using our funded lab
                budgets, creating verifiable Looker Studio metrics before interviews.
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-stat text-xs font-bold text-[#00E5FF]">For Local SMEs</p>
              <h3 className="font-[Plus_Jakarta_Sans] text-xl font-bold text-white">
                Stop Boosting Posts. Build Measurable Pipelines.
              </h3>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                ElevateX Digital deploys 3-person Creative, Media Buying, and Tracking pods overseen
                by senior strategists—starting from LKR 35,000/mo.
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-stat text-xs font-bold text-[#00E5FF]">
                For Global B2B &amp; IT Firms
              </p>
              <h3 className="font-[Plus_Jakarta_Sans] text-xl font-bold text-white">
                AI-Trained Pods With Continuous Zero-Cost Upskilling
              </h3>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                Placed talent and USD Remote Growth Pods stay plugged into ElevateX Academy
                updates—meaning your team learns Meta CAPI, GEO, and AI tools at zero extra cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STUDENT PLACEMENT & ALUMNI AGENCY WINS CAROUSEL */}
      <SuccessStoriesCarousel onNavigate={onNavigate} />
    </div>
  );
};
