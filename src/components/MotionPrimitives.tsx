import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delayMs = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible ? `${delayMs}ms` : '0ms',
        transitionProperty: 'opacity, transform',
        transitionDuration: '500ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
      }}
      className={className}
    >
      {children}
    </div>
  );
};

interface AnimatedStatProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  durationMs?: number;
  className?: string;
}

export const AnimatedStat: React.FC<AnimatedStatProps> = ({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  durationMs = 950,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState<number>(() => {
    if (typeof window === 'undefined') return value;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? value : 0;
  });
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplayValue(value);
      return;
    }

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setDisplayValue(value * eased);
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          setDisplayValue(value);
        }
      };
      requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'undefined') {
      runAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, durationMs]);

  const formatted =
    decimals > 0 ? displayValue.toFixed(decimals) : String(Math.round(displayValue));

  return (
    <span ref={ref} className={`font-stat tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  onMouseMove,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`glass-surface glow-card ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

interface AvatarPortraitProps {
  src?: string;
  alt: string;
  name?: string;
  sizeClass?: string;
  variant?: 'orange' | 'blue';
  loading?: 'lazy' | 'eager';
  className?: string;
}

const VARIANT_PALETTES = {
  orange: {
    ring: 'ring-4 ring-orange-100/80',
    border: 'from-[#FF7A1A] to-[#FFC233]',
    hoverShadow: 'hover:shadow-[0_10px_24px_-4px_rgba(255,122,26,0.28)]',
    bg1: '#FF7A1A',
    bg2: '#FFC233',
  },
  blue: {
    ring: 'ring-4 ring-blue-100/80',
    border: 'from-[#2B7FFF] to-[#93C5FD]',
    hoverShadow: 'hover:shadow-[0_10px_24px_-4px_rgba(43,127,255,0.25)]',
    bg1: '#2B7FFF',
    bg2: '#93C5FD',
  },
};

export const AvatarPortrait: React.FC<AvatarPortraitProps> = ({
  src,
  alt,
  name = 'ElevateX',
  sizeClass = 'h-14 w-14',
  variant = 'orange',
  loading = 'lazy',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const palette = VARIANT_PALETTES[variant];

  return (
    <div
      className={`relative shrink-0 rounded-full bg-gradient-to-br ${palette.border} p-[2px] ${palette.ring} shadow-sm transition-all duration-300 hover:scale-105 ${palette.hoverShadow} ${sizeClass} ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-full bg-[#FFFDF9]">
        {src && !imgFailed ? (
          <img
            src={src}
            alt={alt}
            loading={loading}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full scale-[1.08] object-cover object-top"
          />
        ) : (
          <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={alt}
            className="h-full w-full"
          >
            <defs>
              <linearGradient id={`geo-${name.replace(/\s+/g, '')}`} x1="0" y1="0" x2="64" y2="64">
                <stop offset="0%" stopColor={palette.bg1} stopOpacity="0.18" />
                <stop offset="100%" stopColor={palette.bg2} stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="#FFFDF9" />
            <rect width="64" height="64" fill={`url(#geo-${name.replace(/\s+/g, '')})`} />
            <circle cx="32" cy="24" r="10" fill={palette.bg1} fillOpacity="0.85" />
            <path
              d="M14 54C14 43.5 22 37 32 37C42 37 50 43.5 50 54"
              fill={palette.bg2}
              fillOpacity="0.75"
            />
          </svg>
        )}
      </div>
    </div>
  );
};

interface HeroAvatarItem {
  readonly src: string;
  readonly alt: string;
  readonly label?: string;
}

interface HeroAvatarStackProps {
  avatars: readonly HeroAvatarItem[];
  caption?: string;
}

export const HeroAvatarStack: React.FC<HeroAvatarStackProps> = ({
  avatars,
  caption = 'Join 120+ Sri Lankan creators & marketers building live portfolios.',
}) => {
  return (
    <div className="flex flex-col items-start gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
      <div className="flex items-center -space-x-3">
        {avatars.map((avatar, idx) => (
          <div
            key={avatar.src}
            title={avatar.label}
            className={`relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#FFFDF9] ${
              idx % 2 === 0 ? 'ring-2 ring-orange-200' : 'ring-2 ring-blue-200'
            } ring-offset-2 ring-offset-[#FFFDF9] shadow-sm transition-all duration-300 hover:z-10 hover:scale-105 hover:shadow-md sm:h-11 sm:w-11`}
          >
            <img
              src={avatar.src}
              alt={avatar.alt}
              className="h-full w-full scale-[1.08] object-cover object-top"
            />
          </div>
        ))}
      </div>
      <p className="max-w-xs text-xs font-semibold leading-snug text-[#475569] sm:text-sm">
        {caption}
      </p>
    </div>
  );
};

export const SectionBackdrop: React.FC = () => (
  <div
    aria-hidden="true"
    className="studio-hero-wash pointer-events-none absolute inset-0 overflow-hidden select-none"
  />
);
