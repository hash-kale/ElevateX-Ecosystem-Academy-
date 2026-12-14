import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Compass,
  GraduationCap,
  Layers,
} from 'lucide-react';
import {
  ACADEMY_PLACEMENT_STATS,
  ADVISORY_RETAINERS,
  AGENCY_LOCAL_PACKAGES,
  FLYWHEEL_STAGES,
  HERO_COMMUNITY_AVATARS,
  PILLAR_CARDS,
  RoutePath,
  TALENT_POD_TIERS,
  TUITION_PLANS,
} from '../data/elevatexData';
import {
  AvatarPortrait,
  GlowCard,
  HeroAvatarStack,
  Reveal,
  SectionBackdrop,
} from '../components/MotionPrimitives';
import { SuccessStoriesCarousel } from '../components/SuccessStoriesCarousel';
import { Logo } from '../components/Logo';

interface HubPageProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
}

interface NodePosition {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  translate: string;
}

type OfferingDivision = 'academy' | 'digital' | 'talent' | 'advisory';

const NODE_POSITIONS: NodePosition[] = [
  { top: '6%', left: '50%', translate: '-translate-x-1/2' },
  { top: '50%', right: '4%', translate: '-translate-y-1/2' },
  { bottom: '6%', left: '50%', translate: '-translate-x-1/2' },
  { top: '50%', left: '4%', translate: '-translate-y-1/2' },
];

const PILLAR_ICONS: Record<
  RoutePath,
  React.ComponentType<{ className?: string; 'aria-hidden'?: React.AriaAttributes['aria-hidden'] }>
> = {
  '/': Layers,
  '/academy': GraduationCap,
  '/digital': Layers,
  '/talent': Briefcase,
  '/advisory': Compass,
};

const OFFERING_TABS: { key: OfferingDivision; label: string; route: RoutePath; cta: string }[] = [
  { key: 'academy', label: 'Academy Tracks', route: '/academy', cta: 'View All Academy Plans' },
  { key: 'digital', label: 'Digital Agency', route: '/digital', cta: 'Explore Agency Retainers' },
  { key: 'talent', label: 'Talent & Pods', route: '/talent', cta: 'Request 48-Hr Shortlist' },
  { key: 'advisory', label: 'CMO Advisory', route: '/advisory', cta: 'Book Discovery Call' },
];

export const HubPage: React.FC<HubPageProps> = ({ onNavigate }) => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [activeOffering, setActiveOffering] = useState<OfferingDivision>('academy');
  const activeStage = FLYWHEEL_STAGES[activeStageIndex];

  const renderOfferingCards = () => {
    if (activeOffering === 'academy') {
      const plans = TUITION_PLANS.filter((p) =>
        ['early-bird', 'bootcamp', 'b2b-corporate'].includes(p.id)
      );
      return plans.map((plan, idx) => (
        <GlowCard
          key={plan.id}
          className={`flex h-full flex-col justify-between rounded-2xl p-8 ${
            plan.featured ? 'glass-warm border-[#FF7A1A]/50' : idx === 2 ? 'glass-ice' : ''
          }`}
        >
          <div className="relative z-10">
            <p
              className={`font-stat text-xs font-bold ${
                plan.featured ? 'text-[#FF7A1A]' : 'text-[#2B7FFF]'
              }`}
            >
              {plan.badge}
            </p>
            <h3 className="mt-2 text-2xl font-bold text-[#181A2A]">
              {plan.name}
            </h3>
            <p className="mt-3 font-stat text-3xl font-extrabold text-[#181A2A]">
              LKR {plan.basePriceLkr.toLocaleString('en-LK')}
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-white/75 pt-5 text-sm text-[#475569]">
              {plan.features.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A1A]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/academy', 'enroll')}
            className={`relative z-10 mt-8 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${
              plan.featured ? 'btn-glass-orange text-white' : 'btn-glass-secondary text-[#2B7FFF]'
            }`}
          >
            <span>Reserve Seat</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </GlowCard>
      ));
    }

    if (activeOffering === 'digital') {
      return AGENCY_LOCAL_PACKAGES.map((pkg, idx) => (
        <GlowCard
          key={pkg.id}
          className={`flex h-full flex-col justify-between rounded-2xl p-8 ${
            pkg.popular ? 'glass-warm border-[#FF7A1A]/50' : idx === 2 ? 'glass-ice' : ''
          }`}
        >
          <div className="relative z-10">
            <p
              className={`font-stat text-xs font-bold ${
                pkg.popular ? 'text-[#FF7A1A]' : 'text-[#2B7FFF]'
              }`}
            >
              {pkg.popular ? 'Most Selected · Agency Pod' : 'Monthly Retainer'}
            </p>
            <h3 className="mt-2 text-2xl font-bold text-[#181A2A]">
              {pkg.name}
            </h3>
            <p className="mt-3 font-stat text-3xl font-extrabold text-[#181A2A]">
              {pkg.price}
              <span className="text-sm font-normal text-[#475569]">{pkg.cadence}</span>
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-white/75 pt-5 text-sm text-[#475569]">
              {pkg.deliverables.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7FFF]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/digital', 'audit')}
            className={`relative z-10 mt-8 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${
              pkg.popular ? 'btn-glass-orange text-white' : 'btn-glass-secondary text-[#2B7FFF]'
            }`}
          >
            <span>Request Loom Audit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </GlowCard>
      ));
    }

    if (activeOffering === 'talent') {
      return TALENT_POD_TIERS.map((tier, idx) => (
        <GlowCard
          key={tier.id}
          className={`flex h-full flex-col justify-between rounded-2xl p-8 ${
            tier.featured ? 'glass-warm border-[#FF7A1A]/50' : idx === 2 ? 'glass-ice' : ''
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
            <p className="mt-3 font-stat text-3xl font-extrabold text-[#181A2A]">
              {tier.price}
              <span className="text-sm font-normal text-[#475569]">{tier.cadence}</span>
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-white/75 pt-5 text-sm text-[#475569]">
              {tier.features.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7FFF]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/talent', 'talent-request')}
            className={`relative z-10 mt-8 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${
              tier.featured ? 'btn-glass-orange text-white' : 'btn-glass-secondary text-[#2B7FFF]'
            }`}
          >
            <span>Select Pod</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </GlowCard>
      ));
    }

    return ADVISORY_RETAINERS.map((tier, idx) => (
      <GlowCard
        key={tier.id}
        className={`flex h-full flex-col justify-between rounded-2xl p-8 ${
          tier.featured ? 'glass-warm border-[#FF7A1A]/50' : idx === 0 ? 'glass-ice' : ''
        }`}
      >
        <div className="relative z-10">
          <p
            className={`font-stat text-xs font-bold ${
              tier.featured ? 'text-[#FF7A1A]' : 'text-[#2B7FFF]'
            }`}
          >
            {tier.featured ? 'Executive Leadership' : 'Advisory Retainer'}
          </p>
          <h3 className="mt-2 text-2xl font-bold text-[#181A2A]">
            {tier.name}
          </h3>
          <p className="mt-3 font-stat text-3xl font-extrabold text-[#181A2A]">
            {tier.price}
            <span className="text-sm font-normal text-[#475569]">{tier.cadence}</span>
          </p>
          <ul className="mt-5 space-y-2.5 border-t border-white/75 pt-5 text-sm text-[#475569]">
            {tier.deliverables.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A1A]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/advisory', 'scheduler')}
          className={`relative z-10 mt-8 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${
            tier.featured ? 'btn-glass-orange text-white' : 'btn-glass-secondary text-[#2B7FFF]'
          }`}
        >
          <span>Schedule Call</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </GlowCard>
    ));
  };

  const activeTabMeta = OFFERING_TABS.find((t) => t.key === activeOffering)!;

  return (
    <div className="relative z-10">
      <section className="relative overflow-hidden py-16 lg:py-24">
        <SectionBackdrop />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <Reveal className="space-y-7 lg:col-span-6">
              <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
                Learn · Build · Scale — Sri Lanka &amp; Global
              </p>

              <h1
                className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#181A2A] sm:text-5xl lg:text-[56px]"
                style={{ textWrap: 'balance' }}
              >
                Learn AI-First Marketing.{' '}
                <span className="relative inline-block text-[#FF7A1A]">
                  <span>Scale Real Brands.</span>
                  <svg
                    viewBox="0 0 280 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full"
                  >
                    <path
                      d="M3 10C68 3 164 2 277 9"
                      stroke="url(#heroBrushAccent)"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="heroBrushAccent" x1="0" y1="0" x2="280" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FFC233" />
                        <stop offset="55%" stopColor="#FF7A1A" />
                        <stop offset="100%" stopColor="#2B7FFF" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>

              <p className="max-w-xl text-base leading-[1.7] text-[#475569] sm:text-lg">
                One practical studio uniting live-budget marketing labs, paid 3-person agency pods,
                vetted IT talent, and Fractional CMO advisory.
              </p>

              <div className="flex flex-col items-stretch gap-4 pt-1 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onNavigate('/academy')}
                  className="btn-glass-orange inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
                >
                  <span>Explore Academy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/digital', 'audit')}
                  className="btn-glass-secondary inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold text-[#2B7FFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B7FFF]"
                >
                  <span>Book Growth Audit</span>
                  <ArrowUpRight className="h-4 w-4 text-[#2B7FFF]" aria-hidden="true" />
                </button>
              </div>

              <HeroAvatarStack avatars={HERO_COMMUNITY_AVATARS} />
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="glass-surface cyan-ring relative overflow-hidden rounded-3xl p-8">
                <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/80 pb-4 font-stat text-xs">
                  <span className="font-bold text-[#181A2A]">
                    01–04 · Self-Feeding Studio Flywheel
                  </span>
                  <span className="text-[#2B7FFF]">Select stage</span>
                </div>

                <div className="relative mx-auto h-[310px] w-full max-w-[390px] sm:h-[330px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#FFC233]/30 via-[#FF7A1A]/20 to-[#60A5FA]/30 blur-2xl"
                  />

                  <svg
                    viewBox="0 0 360 320"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <defs>
                      <linearGradient id="flywheelPathGrad" x1="40" y1="20" x2="320" y2="300">
                        <stop offset="0%" stopColor="#FFC233" />
                        <stop offset="50%" stopColor="#FF7A1A" />
                        <stop offset="100%" stopColor="#2B7FFF" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="180"
                      cy="160"
                      r="106"
                      stroke="rgba(255,255,255,0.85)"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="180"
                      cy="160"
                      r="106"
                      stroke="url(#flywheelPathGrad)"
                      strokeWidth="2.5"
                      strokeDasharray="16 10"
                      className="animate-orbit-dash"
                      strokeOpacity="0.88"
                    />
                    <circle
                      cx="180"
                      cy="160"
                      r="106"
                      stroke="#FF7A1A"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeDasharray="166 500"
                      strokeDashoffset={-activeStageIndex * 166 + 40}
                      className="transition-all duration-300"
                    />
                  </svg>

                  <div className="glass-nav absolute left-1/2 top-1/2 w-[166px] -translate-x-1/2 -translate-y-1/2 rounded-2xl p-3.5 text-center">
                    <div className="mx-auto mb-1 flex justify-center">
                      <Logo idSuffix="flywheel-mark" variant="mark" size="sm" className="!h-6 !w-6" />
                    </div>
                    <p className="font-stat text-[11px] font-bold text-[#FF7A1A]">
                      Stage {activeStage.step}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#181A2A]">
                      {activeStage.shortTitle}
                    </p>
                    <p className="mt-1 font-stat text-[11px] leading-snug text-[#475569]">
                      {activeStage.metric}
                    </p>
                  </div>

                  {FLYWHEEL_STAGES.map((stage, idx) => {
                    const isSelected = idx === activeStageIndex;
                    const pos = NODE_POSITIONS[idx];
                    const posStyle: React.CSSProperties = {
                      top: pos.top,
                      bottom: pos.bottom,
                      left: pos.left,
                      right: pos.right,
                    };

                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setActiveStageIndex(idx)}
                        onMouseEnter={() => setActiveStageIndex(idx)}
                        aria-pressed={isSelected}
                        style={posStyle}
                        className={`group absolute ${pos.translate} flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A1A]`}
                      >
                        <div
                          className={`relative rounded-full transition-transform duration-200 ${
                            isSelected ? 'scale-110' : 'opacity-90 hover:scale-105 hover:opacity-100'
                          }`}
                        >
                          <AvatarPortrait
                            src={stage.avatarUrl}
                            alt={stage.avatarAlt}
                            name={stage.shortTitle}
                            sizeClass="h-14 w-14 sm:h-16 sm:w-16"
                            variant={idx % 2 === 0 ? 'orange' : 'blue'}
                            loading="eager"
                          />
                        </div>
                        <span
                          className={`mt-1.5 rounded-lg px-2.5 py-0.5 font-stat text-[11px] font-bold whitespace-nowrap transition ${
                            isSelected
                              ? 'btn-glass-orange text-white'
                              : 'glass-nav text-[#475569] group-hover:text-[#181A2A]'
                          }`}
                        >
                          {stage.shortTitle}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/80 pt-5">
                  <p className="max-w-xs text-sm font-medium text-[#475569]">
                    {activeStage.tooltipOutcome}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(activeStage.route)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2B7FFF] whitespace-nowrap hover:underline"
                  >
                    <span>Open {activeStage.shortTitle}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/80 py-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="glass-surface grid grid-cols-1 divide-y divide-white/80 rounded-2xl sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {ACADEMY_PLACEMENT_STATS.map((stat, idx) => (
              <div key={stat.label} className="p-8">
                <p
                  className={`font-stat text-3xl font-extrabold tabular-nums ${
                    idx === 0
                      ? 'text-[#FF7A1A]'
                      : idx === 1
                        ? 'text-[#2B7FFF]'
                        : idx === 2
                          ? 'text-[#E86508]'
                          : 'text-[#181A2A]'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-bold text-[#181A2A]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-[#475569]">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/80 bg-white/20 py-20 backdrop-blur-[2px] lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
                Four Specialized Divisions
              </p>
              <h2
                className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Built as One <span className="text-[#2B7FFF]">Connected Ecosystem</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-[#475569]">
              Every Academy lab feeds live campaign talent straight into Agency retainers and global
              IT hiring pipelines.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {PILLAR_CARDS.map((card, idx) => {
              const Icon = PILLAR_ICONS[card.route] || Layers;
              const isWarm = idx % 2 === 0;
              const colSpanClass =
                idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';

              return (
                <Reveal key={card.route} delayMs={idx * 80} className={colSpanClass}>
                  <GlowCard
                    className={`flex h-full flex-col justify-between rounded-2xl p-8 lg:p-10 ${
                      idx === 0 ? 'glass-warm' : idx === 1 || idx === 3 ? 'glass-ice' : ''
                    }`}
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-stat text-xs font-bold text-[#2B7FFF]">
                          {card.index} · {card.domain}
                        </p>
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 shadow-xs ${
                            isWarm
                              ? 'bg-[#FFF7ED]/85 text-[#FF7A1A]'
                              : 'bg-[#EFF6FF]/85 text-[#2B7FFF]'
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>

                      <div className="mt-4">
                        <h3 className="text-2xl font-bold text-[#181A2A]">
                          {card.title}
                        </h3>
                        <p className="mt-2 max-w-md text-base leading-relaxed text-[#475569]">
                          {card.audience}
                        </p>
                      </div>

                      {idx === 1 && (
                        <div className="mt-6 space-y-2 border-t border-white/75 pt-5">
                          <div className="flex items-center justify-between font-stat text-xs">
                            <span className="font-semibold text-[#181A2A]">Pod Channel Allocation</span>
                            <span className="text-[#FF7A1A]">3.8x Avg. ROAS</span>
                          </div>
                          <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/70">
                            <div className="w-[45%] bg-[#FF7A1A]" />
                            <div className="w-[35%] bg-[#2B7FFF]" />
                            <div className="w-[20%] bg-[#FFC233]" />
                          </div>
                          <div className="flex items-center gap-4 font-stat text-[11px] text-[#475569]">
                            <span>Meta 45%</span>
                            <span>Google 35%</span>
                            <span>TikTok 20%</span>
                          </div>
                        </div>
                      )}

                      <ul className="mt-6 space-y-2.5 border-t border-white/75 pt-5 text-sm text-[#475569]">
                        {card.highlights.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-center gap-2.5">
                            <Check
                              className={`h-4 w-4 shrink-0 ${
                                isWarm ? 'text-[#FF7A1A]' : 'text-[#2B7FFF]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-10 mt-8">
                      <button
                        type="button"
                        onClick={() => onNavigate(card.route)}
                        className="btn-glass-orange inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
                      >
                        <span>{card.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </GlowCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-white/80 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
                Transparent Programs &amp; Retainers
              </p>
              <h2
                className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Core Services &amp; <span className="text-[#FF7A1A]">Offerings</span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Browse offerings by division"
              className="glass-surface inline-flex flex-wrap items-center gap-1 rounded-xl p-1"
            >
              {OFFERING_TABS.map((tab) => {
                const isActive = activeOffering === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveOffering(tab.key)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition ${
                      isActive
                        ? 'btn-glass-orange text-white'
                        : 'text-[#475569] hover:text-[#181A2A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div
            className={`mt-10 grid grid-cols-1 gap-8 ${
              activeOffering === 'advisory' ? 'md:grid-cols-2' : 'lg:grid-cols-3'
            }`}
          >
            {renderOfferingCards()}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate(activeTabMeta.route)}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#2B7FFF] hover:underline"
            >
              <span>{activeTabMeta.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <SuccessStoriesCarousel onNavigate={onNavigate} />

      <section className="relative overflow-hidden border-t border-white/80 py-20 lg:py-28">
        <SectionBackdrop />
        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <div className="glass-warm cyan-ring rounded-3xl p-8 text-center sm:p-14">
            <div className="mb-5 flex justify-center">
              <Logo idSuffix="hub-cta" tone="light" size="lg" />
            </div>
            <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
              Batch 01 Admissions · Growth Audits
            </p>
            <h2
              className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold text-[#181A2A] sm:text-4xl lg:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Launch Your Career or Scale Your Brand With{' '}
              <span className="text-[#FF7A1A]">ElevateX</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#475569]">
              Join Batch 01 with Academy-funded live ad budgets or book a free 3-minute Loom audit
              for your business.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() => onNavigate('/academy', 'enroll')}
                className="btn-glass-orange inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-bold text-white whitespace-nowrap"
              >
                <span>Reserve Batch 01 Seat</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/digital', 'audit')}
                className="btn-glass-secondary inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-bold text-[#2B7FFF] whitespace-nowrap"
              >
                <span>Request Free Loom Audit</span>
                <ArrowUpRight className="h-4 w-4 text-[#2B7FFF]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
