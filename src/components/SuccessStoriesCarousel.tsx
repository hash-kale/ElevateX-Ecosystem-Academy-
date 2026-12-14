import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { RoutePath, SUCCESS_STORIES, StoryCategory } from '../data/elevatexData';

interface SuccessStoriesCarouselProps {
  onNavigate?: (route: RoutePath, hash?: string) => void;
  title?: string;
  subtitle?: string;
}

type FilterKey = 'all' | StoryCategory;

export const SuccessStoriesCarousel: React.FC<SuccessStoriesCarouselProps> = ({
  onNavigate,
  title = 'Student Placements & Alumni Agency Wins',
  subtitle = 'Verified outcomes from Academy graduates placed in IT firms, USD Remote Pods, and 3-person ElevateX Digital client pods.',
}) => {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  const filteredStories =
    filter === 'all'
      ? SUCCESS_STORIES
      : SUCCESS_STORIES.filter((story) => story.category === filter);

  const totalStories = filteredStories.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  useEffect(() => {
    if (!isAutoPlaying || isPausedByHover || totalStories <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalStories);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isPausedByHover, totalStories]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalStories) % totalStories);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalStories);
  };

  // Compute the 3 visible stories cleanly in circular order so desktop always displays a full 3-card row
  const visibleCount = Math.min(3, totalStories);
  const visibleStories = Array.from({ length: visibleCount }, (_, offset) => {
    return filteredStories[(activeIndex + offset) % totalStories];
  });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      aria-label="Student placement success stories and alumni agency wins"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPausedByHover(true)}
      onMouseLeave={() => setIsPausedByHover(false)}
      className="relative overflow-hidden border-t border-white/10 bg-[#040B1A] py-16 sm:py-20"
    >
      {/* Subtle Ambient Glow Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#0066FF]/12 via-[#00E5FF]/10 to-[#0066FF]/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-stat text-xs font-bold text-[#00E5FF]">
              Proven Flywheel Outcomes
            </p>
            <h2
              className="mt-1.5 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter Segmented Control */}
            <div
              role="group"
              aria-label="Filter success stories"
              className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#0B162C] p-1"
            >
              {(
                [
                  { key: 'all', label: 'All Stories' },
                  { key: 'placement', label: 'IT Placements' },
                  { key: 'agency', label: 'Agency Wins' },
                ] as { key: FilterKey; label: string }[]
              ).map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 font-[Plus_Jakarta_Sans] text-xs font-bold whitespace-nowrap shrink-0 transition ${
                      active
                        ? 'bg-[#0066FF] text-white'
                        : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Carousel Step & Auto-Play Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={isAutoPlaying ? 'Pause story carousel' : 'Play story carousel'}
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#0B162C] text-[#94A3B8] transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
              >
                {isAutoPlaying ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                aria-label="Previous success story"
                onClick={handlePrev}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#0B162C] text-white transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Next success story"
                onClick={handleNext}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#0B162C] text-white transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Glowing Gradient Cards Track */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleStories.map((story, idx) => {
            const isSpotlight = idx === 0;
            const responsiveVisibility =
              idx === 1 ? 'hidden md:block' : idx === 2 ? 'hidden lg:block' : 'block';

            return (
              <div
                key={`${story.id}-${activeIndex}`}
                className={`${responsiveVisibility} group relative rounded-2xl p-[1px] transition duration-200 ${
                  isSpotlight
                    ? 'bg-gradient-to-br from-[#00E5FF]/70 via-[#0066FF]/55 to-[#00E5FF]/20 shadow-[0_0_38px_-10px_rgba(0,229,255,0.45)]'
                    : 'bg-gradient-to-br from-[#0066FF]/35 via-white/12 to-[#00E5FF]/25 hover:from-[#00E5FF]/60 hover:to-[#0066FF]/50 hover:shadow-[0_0_32px_-10px_rgba(0,102,255,0.45)]'
                }`}
              >
                {/* Inner Dark Slate Surface with Subtle Gradient Sheen */}
                <article className="relative flex h-full flex-col justify-between rounded-[15px] bg-gradient-to-b from-[#0E1D3B] via-[#0B162C] to-[#081226] p-6 sm:p-7">
                  <div>
                    {/* Unboxed Metadata Row */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-stat">
                      <span
                        className={
                          story.category === 'agency'
                            ? 'font-bold text-[#00E5FF]'
                            : 'font-bold text-sky-400'
                        }
                      >
                        {story.categoryLabel}
                      </span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span className="text-[#94A3B8]">{story.cohort}</span>
                    </div>

                    {/* Hero Quantified Outcome */}
                    <div className="mt-4">
                      <p className="font-stat text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        <span className="bg-gradient-to-r from-white via-[#00E5FF] to-[#0066FF] bg-clip-text text-transparent">
                          {story.headlineMetric}
                        </span>
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#00E5FF]">
                        {story.metricContext}
                      </p>
                    </div>

                    {/* Concrete Before -> Outcome Narrative */}
                    <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm leading-relaxed">
                      <p className="text-xs text-[#94A3B8]">
                        <span className="font-semibold text-slate-300">Before:</span>{' '}
                        {story.beforeState}
                      </p>
                      <p className="text-slate-200">{story.outcomeSummary}</p>
                    </div>
                  </div>

                  {/* Attributable Graduate / Pod Lead Footer */}
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-[Plus_Jakarta_Sans] text-base font-bold text-white">
                      {story.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#94A3B8]">{story.roleAndCompany}</p>
                    <p className="mt-2 font-stat text-[11px] font-medium text-[#00E5FF]/90">
                      {story.stack}
                    </p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Bottom Progress Indicators & Direct CTA */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <div className="flex items-center gap-2" role="tablist" aria-label="Story slide selector">
            {filteredStories.map((story, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={story.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show story ${idx + 1}: ${story.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] ${
                    active
                      ? 'w-8 bg-gradient-to-r from-[#00E5FF] to-[#0066FF]'
                      : 'w-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              );
            })}
            <span className="ml-2 font-stat text-xs text-[#94A3B8]">
              {activeIndex + 1} / {totalStories}
            </span>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('/academy', 'enroll')}
              className="inline-flex min-h-[42px] items-center gap-2 font-[Plus_Jakarta_Sans] text-sm font-bold text-[#00E5FF] whitespace-nowrap transition hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF]"
            >
              <span>Join Batch 01 to Build Your Case Study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
