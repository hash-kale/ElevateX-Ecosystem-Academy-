import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
  X,
} from 'lucide-react';
import {
  RoutePath,
  SUCCESS_STORIES,
  StoryCategory,
  SuccessStory,
} from '../data/elevatexData';
import { AvatarPortrait, GlowCard, Reveal } from './MotionPrimitives';

interface SuccessStoriesCarouselProps {
  onNavigate?: (route: RoutePath, hash?: string) => void;
  title?: string;
  subtitle?: string;
}

type FilterKey = 'all' | StoryCategory;

const AUTO_PLAY_INTERVAL_MS = 5500;

const slideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 40 : -40,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -40 : 40,
  }),
};

export const SuccessStoriesCarousel: React.FC<SuccessStoriesCarouselProps> = ({
  onNavigate,
  title = 'Alumni Placements & Agency Wins',
  subtitle = 'Verified outcomes from graduates placed in IT firms and agency pods.',
}) => {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [portfolioStory, setPortfolioStory] = useState<SuccessStory | null>(null);

  const filteredStories =
    filter === 'all'
      ? SUCCESS_STORIES
      : SUCCESS_STORIES.filter((story) => story.category === filter);

  const totalStories = filteredStories.length;
  const isAutoPlaying =
    !isPausedByHover && !isUserPaused && !portfolioStory && totalStories > 1;

  useEffect(() => {
    setDirection(1);
    setActiveIndex(0);
  }, [filter]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % totalStories);
    }, AUTO_PLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, totalStories]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + totalStories) % totalStories);
  }, [totalStories]);

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % totalStories);
  }, [totalStories]);

  const handleSelectDot = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      handleNext();
    }
  };

  const visibleCount = Math.min(3, totalStories);
  const visibleStories = Array.from({ length: visibleCount }, (_, offset) => {
    return filteredStories[(activeIndex + offset) % totalStories];
  });

  return (
    <section
      aria-label="Alumni placements and agency wins"
      onMouseEnter={() => setIsPausedByHover(true)}
      onMouseLeave={() => setIsPausedByHover(false)}
      onKeyDown={handleKeyDown}
      className="relative overflow-hidden border-t border-white/80 bg-white/25 py-20 backdrop-blur-[2px] lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
              Verified Alumni &amp; Agency Outcomes
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter stories"
              className="glass-surface inline-flex items-center gap-1 rounded-xl p-1"
            >
              {(
                [
                  { key: 'all', label: 'All' },
                  { key: 'placement', label: 'Placements' },
                  { key: 'agency', label: 'Agency Wins' },
                ] as { key: FilterKey; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition ${
                    filter === tab.key
                      ? 'btn-glass-orange text-white'
                      : 'text-[#475569] hover:text-[#181A2A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={isUserPaused ? 'Resume auto-play' : 'Pause auto-play'}
                onClick={() => setIsUserPaused((prev) => !prev)}
                className="glass-surface inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#2B7FFF] transition hover:border-[#2B7FFF]/50"
              >
                {isUserPaused ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                aria-label="Previous story"
                onClick={handlePrev}
                className="glass-surface inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#181A2A] transition hover:border-[#FF7A1A]/50 hover:text-[#FF7A1A]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next story"
                onClick={handleNext}
                className="glass-surface inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#181A2A] transition hover:border-[#FF7A1A]/50 hover:text-[#FF7A1A]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 overflow-hidden py-1">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={`${filter}-${activeIndex}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {visibleStories.map((story, idx) => {
                const isSpotlight = idx === 0;
                const responsiveVisibility =
                  idx === 1 ? 'hidden md:block' : idx === 2 ? 'hidden lg:block' : 'block';

                return (
                  <div
                    key={story.id}
                    className={`${responsiveVisibility} group relative`}
                  >
                    <div
                      className={`glowing-gradient-frame h-full shadow-sm transition-all duration-300 hover:shadow-md ${
                        isSpotlight
                          ? 'glowing-gradient-frame-active'
                          : 'opacity-95 hover:opacity-100'
                      }`}
                    >
                      <GlowCard
                        className={`relative z-10 flex h-full flex-col justify-between rounded-[15px] border-0 p-8 ${
                          idx === 1 ? 'glass-ice' : 'glass-surface'
                        }`}
                      >
                        <div className="relative z-10">
                          <div className="flex items-center gap-2 font-stat text-xs font-semibold text-[#2B7FFF]">
                            <span>{story.categoryLabel}</span>
                            <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                            <span className="text-[#FF7A1A]">{story.metricContext}</span>
                          </div>

                          <p className="mt-4 font-stat text-3xl font-extrabold text-[#181A2A] sm:text-4xl">
                            {story.headlineMetric}
                          </p>

                          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#475569]">
                            {story.outcomeSummary}
                          </p>
                        </div>

                        <div className="relative z-10 mt-6 border-t border-white/75 pt-5">
                          <div className="flex items-center gap-3.5">
                            <AvatarPortrait
                              src={story.avatarUrl}
                              alt={`${story.name} — ${story.roleAndCompany}`}
                              name={story.name}
                              sizeClass="h-12 w-12"
                              variant={idx % 2 === 0 ? 'orange' : 'blue'}
                            />
                            <div className="min-w-0">
                              <p className="truncate text-base font-bold text-[#181A2A]">
                                {story.name}
                              </p>
                              <p className="truncate text-xs text-[#475569]">
                                {story.roleAndCompany}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setPortfolioStory(story)}
                            className="mt-5 inline-flex items-center gap-1.5 font-stat text-xs font-bold text-[#2B7FFF] hover:underline"
                          >
                            <span>{story.notionLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </GlowCard>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Slide selector">
            {filteredStories.map((story, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={story.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Story ${idx + 1}: ${story.name}`}
                  onClick={() => handleSelectDot(idx)}
                  className={`relative h-2 overflow-hidden rounded-full transition-all ${
                    isActive ? 'w-12 bg-white/75' : 'w-2.5 bg-white/70 hover:bg-[#94A3B8]'
                  }`}
                >
                  {isActive && (
                    <span
                      key={`prog-${activeIndex}-${isAutoPlaying}`}
                      className={`absolute inset-0 rounded-full bg-gradient-to-r from-[#FF7A1A] to-[#FFC233] ${
                        isAutoPlaying ? 'carousel-progress-fill' : ''
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('/academy', 'enroll')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FF7A1A] whitespace-nowrap hover:text-[#E86508]"
            >
              <span>Join Batch 01</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {portfolioStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="notion-portfolio-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A2A]/25 p-4 backdrop-blur-md"
        >
          <div className="glass-nav w-full max-w-lg rounded-3xl p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/75 pb-4">
              <div className="flex items-center gap-3.5">
                <AvatarPortrait
                  src={portfolioStory.avatarUrl}
                  alt={portfolioStory.name}
                  name={portfolioStory.name}
                  sizeClass="h-14 w-14"
                  variant="orange"
                />
                <div>
                  <p className="font-stat text-xs font-bold text-[#2B7FFF]">
                    Verified Notion Portfolio
                  </p>
                  <h3
                    id="notion-portfolio-title"
                    className="text-xl font-bold text-[#181A2A]"
                  >
                    {portfolioStory.name}
                  </h3>
                  <p className="text-xs text-[#475569]">{portfolioStory.roleAndCompany}</p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close portfolio preview"
                onClick={() => setPortfolioStory(null)}
                className="rounded-lg p-1.5 text-[#475569] hover:bg-white/60 hover:text-[#181A2A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <p className="text-sm leading-relaxed text-[#475569]">
                {portfolioStory.outcomeSummary}
              </p>
              <ul className="space-y-2 text-sm text-[#181A2A]">
                {portfolioStory.verifiedArtifacts.map((artifact) => (
                  <li
                    key={artifact}
                    className="flex items-center gap-2.5 rounded-xl border border-white/80 bg-white/65 px-3.5 py-2.5"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#FF7A1A]" aria-hidden="true" />
                    <span>{artifact}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setPortfolioStory(null);
                  if (onNavigate) {
                    onNavigate('/academy', 'enroll');
                  } else {
                    document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="btn-glass-orange inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white"
              >
                <span>Reserve Batch 01 Seat</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setPortfolioStory(null)}
                className="btn-glass-secondary min-h-[44px] rounded-xl px-4 py-2.5 text-xs font-bold text-[#475569] hover:text-[#181A2A]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
