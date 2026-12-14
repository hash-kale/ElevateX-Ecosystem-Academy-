import React, { useState } from 'react';
import { ArrowRight, BarChart3, ChevronDown, ChevronUp } from 'lucide-react';
import {
  ACADEMY_CASE_STUDIES,
  ACADEMY_PLACEMENT_STATS,
  CaseStudyCategory,
} from '../data/elevatexData';

type CaseStudyFilter = 'all' | CaseStudyCategory;

const FILTER_OPTIONS: { key: CaseStudyFilter; label: string }[] = [
  { key: 'all', label: 'All Case Studies' },
  { key: 'paid-social', label: 'Paid Social ROI' },
  { key: 'search-geo', label: 'Search & GEO ROI' },
  { key: 'tracking-placement', label: 'Tracking & Placement' },
];

export const AcademyCaseStudiesGrid: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<CaseStudyFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>(ACADEMY_CASE_STUDIES[0].id);

  const visibleStudies =
    activeFilter === 'all'
      ? ACADEMY_CASE_STUDIES
      : ACADEMY_CASE_STUDIES.filter((cs) => cs.category === activeFilter);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="case-studies"
      aria-label="Student campaign ROI and placement case studies"
      className="border-t border-white/10 bg-[#081226]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Filter Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-stat text-xs font-bold text-[#00E5FF]">
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
              <span>Verified Student Campaign ROI &amp; Placement Statistics</span>
            </div>
            <h2
              className="mt-2 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Live Lab Case Studies &amp; Hiring Outcomes
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Every Batch 01 student graduates with documented live campaign metrics rather than
              written exam scores. Filter by channel track below to inspect real lab budgets, CPA,
              and placement results.
            </p>
          </div>

          {/* Interactive Channel Filter Bar */}
          <div
            role="group"
            aria-label="Filter student case studies by specialization"
            className="inline-flex flex-wrap items-center gap-1.5 self-start rounded-xl border border-white/10 bg-[#040B1A] p-1.5 lg:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isActive = activeFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setActiveFilter(opt.key)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 font-[Plus_Jakarta_Sans] text-xs font-bold whitespace-nowrap shrink-0 transition ${
                    isActive
                      ? 'bg-[#0066FF] text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Aggregate Placement & ROI Statistics Strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-[#040B1A]/90 p-5 sm:grid-cols-4 sm:p-6">
          {ACADEMY_PLACEMENT_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="font-stat text-2xl font-bold text-[#00E5FF] sm:text-3xl">
                {stat.value}
              </p>
              <p className="font-[Plus_Jakarta_Sans] text-xs font-bold text-white sm:text-sm">
                {stat.label}
              </p>
              <p className="text-xs text-[#94A3B8]">{stat.detail}</p>
            </div>
          ))}
        </div>

        {/* Filterable Case Studies Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleStudies.map((study) => {
            const isExpanded = expandedId === study.id;
            const breakdownId = `case-study-breakdown-${study.id}`;

            return (
              <article
                key={study.id}
                className="glass-surface glass-surface-interactive flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  {/* Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-2 font-stat text-xs">
                    <span className="font-bold text-[#00E5FF]">{study.categoryLabel}</span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span className="text-[#94A3B8]">{study.clientVertical}</span>
                  </div>

                  {/* Hero ROI Metric + Student Info */}
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <p className="font-stat text-3xl font-bold text-white">{study.roiMetric}</p>
                    <span className="font-stat text-xs font-medium text-[#00E5FF]">
                      {study.costPerResult}
                    </span>
                  </div>

                  <h3 className="mt-2 font-[Plus_Jakarta_Sans] text-lg font-bold text-white">
                    {study.studentName}
                  </h3>
                  <p className="text-xs text-[#94A3B8]">{study.track}</p>

                  {/* 3-Point Campaign & Placement Metrics Table */}
                  <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-white/10 py-4 text-xs">
                    <div>
                      <dt className="text-[#94A3B8]">Live Lab Spend</dt>
                      <dd className="mt-0.5 font-stat text-sm font-bold text-white">
                        {study.adSpend}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#94A3B8]">Cost / Result</dt>
                      <dd className="mt-0.5 font-stat text-sm font-bold text-white">
                        {study.costPerResult}
                      </dd>
                    </div>
                    <div className="col-span-2 border-t border-white/5 pt-2.5">
                      <dt className="text-[#94A3B8]">Career / Placement Outcome</dt>
                      <dd className="mt-0.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-emerald-400">
                        {study.placementOutcome}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                    {study.challenge}
                  </p>

                  {/* Expandable Campaign Execution Steps */}
                  {isExpanded && (
                    <div
                      id={breakdownId}
                      className="mt-4 space-y-2.5 rounded-xl border border-[#00E5FF]/25 bg-[#040B1A] p-4"
                    >
                      <p className="font-stat text-xs font-bold text-[#00E5FF]">
                        Executed Campaign Actions
                      </p>
                      <ul className="space-y-2 text-xs leading-relaxed text-slate-200">
                        {study.executionSteps.map((step) => (
                          <li key={step} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E5FF]"
                            />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="border-t border-white/10 pt-2 font-stat text-[11px] text-[#94A3B8]">
                        Stack: <span className="text-white">{study.tools}</span>
                      </p>
                    </div>
                  )}
                </div>

                {/* Card Footer Controls */}
                <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={breakdownId}
                    onClick={() => toggleExpand(study.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-[Plus_Jakarta_Sans] text-xs font-bold text-[#00E5FF] whitespace-nowrap hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
                  >
                    <span>{isExpanded ? 'Hide Breakdown' : 'Inspect Breakdown'}</span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0066FF]/15 px-3 py-2 font-[Plus_Jakarta_Sans] text-xs font-bold text-white whitespace-nowrap transition hover:bg-[#0066FF]"
                  >
                    <span>Reserve Seat</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
