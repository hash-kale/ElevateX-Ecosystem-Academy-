import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  ACADEMY_CASE_STUDIES,
  CaseStudyCategory,
} from '../data/elevatexData';
import {
  AnimatedStat,
  AvatarPortrait,
  GlowCard,
  Reveal,
} from './MotionPrimitives';

type CaseStudyFilter = 'all' | CaseStudyCategory;

const FILTER_OPTIONS: { key: CaseStudyFilter; label: string }[] = [
  { key: 'all', label: 'All Tracks' },
  { key: 'paid-social', label: 'Paid Social' },
  { key: 'search-geo', label: 'Search & GEO' },
  { key: 'tracking-placement', label: 'Tracking & Placement' },
];

export const AcademyCaseStudiesGrid: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<CaseStudyFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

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
      className="border-t border-white/80 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
              Verified Student Outcomes
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Live Campaign Case Studies
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Graduates leave with documented campaign ROI rather than exam scores.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter student case studies"
            className="glass-surface inline-flex flex-wrap items-center gap-1.5 self-start rounded-xl p-1.5 lg:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isActive = activeFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setActiveFilter(opt.key)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition ${
                    isActive
                      ? 'btn-glass-orange text-white'
                      : 'text-[#475569] hover:text-[#181A2A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="glass-ice mt-10 grid grid-cols-1 gap-8 rounded-2xl p-8 sm:grid-cols-3">
          <Reveal delayMs={0} className="space-y-1">
            <AnimatedStat
              value={3.6}
              decimals={1}
              suffix="x"
              className="text-3xl font-extrabold text-[#FF7A1A]"
            />
            <p className="text-sm font-bold text-[#181A2A]">
              Median Live-Lab ROAS
            </p>
            <p className="text-sm text-[#475569]">Across Meta &amp; Google student labs</p>
          </Reveal>

          <Reveal delayMs={100} className="space-y-1">
            <AnimatedStat
              value={88}
              suffix="%"
              className="text-3xl font-extrabold text-[#2B7FFF]"
            />
            <p className="text-sm font-bold text-[#181A2A]">
              30-Day Placement Rate
            </p>
            <p className="text-sm text-[#475569]">IT firms, agencies &amp; remote pods</p>
          </Reveal>

          <Reveal delayMs={200} className="space-y-1">
            <AnimatedStat
              value={43}
              prefix="-"
              suffix="%"
              className="text-3xl font-extrabold text-[#FF7A1A]"
            />
            <p className="text-sm font-bold text-[#181A2A]">
              Avg. CPL Reduction
            </p>
            <p className="text-sm text-[#475569]">During Week 12 Capstone audits</p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleStudies.map((study, idx) => {
            const isExpanded = expandedId === study.id;
            const breakdownId = `case-study-breakdown-${study.id}`;

            return (
              <Reveal key={study.id} delayMs={idx * 70}>
                <GlowCard
                  className={`flex h-full flex-col justify-between rounded-2xl p-8 ${
                    idx % 2 === 1 ? 'glass-ice' : ''
                  }`}
                >
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center gap-2 font-stat text-xs">
                      <span className="font-semibold text-[#2B7FFF]">
                        {study.categoryLabel}
                      </span>
                      <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                      <span className="text-[#475569]">{study.clientVertical}</span>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-3">
                      <p className="font-stat text-3xl font-extrabold text-[#181A2A]">{study.roiMetric}</p>
                      <span className="font-stat text-xs font-semibold text-[#FF7A1A]">
                        {study.costPerResult}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <AvatarPortrait
                        src={study.avatarUrl}
                        alt={study.studentName}
                        name={study.studentName}
                        sizeClass="h-11 w-11"
                        variant={idx % 2 === 0 ? 'orange' : 'blue'}
                      />
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold text-[#181A2A]">
                          {study.studentName}
                        </h3>
                        <p className="truncate text-sm text-[#475569]">{study.placementOutcome}</p>
                      </div>
                    </div>

                    <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-white/75 py-4 text-xs">
                      <div>
                        <dt className="text-[#475569]">Lab Spend</dt>
                        <dd className="mt-0.5 font-stat text-sm font-bold text-[#181A2A]">
                          {study.adSpend}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#475569]">Cost / Result</dt>
                        <dd className="mt-0.5 font-stat text-sm font-bold text-[#181A2A]">
                          {study.costPerResult}
                        </dd>
                      </div>
                    </dl>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={breakdownId}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-5 space-y-3 rounded-xl border border-white/80 bg-white/60 p-4 backdrop-blur-md"
                        >
                          <p className="text-sm leading-relaxed text-[#475569]">
                            {study.challenge}
                          </p>
                          <ul className="space-y-1.5 border-t border-white/70 pt-3 text-xs leading-relaxed text-[#181A2A]">
                            {study.executionSteps.slice(0, 3).map((step) => (
                              <li key={step} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A1A]"
                                />
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="relative z-10 mt-6 flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={breakdownId}
                      onClick={() => toggleExpand(study.id)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-[#2B7FFF] whitespace-nowrap hover:underline"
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
                      className="btn-glass-orange inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap"
                    >
                      <span>Apply</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
