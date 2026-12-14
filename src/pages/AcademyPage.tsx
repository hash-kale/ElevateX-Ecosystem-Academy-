import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  FlaskConical,
  Rocket,
  ShieldCheck,
  Star,
  TrendingUp,
  Upload,
  Wallet,
  X,
} from 'lucide-react';
import {
  AVATAR_ASSETS,
  CURRICULUM_TRACKS,
  HERO_COMMUNITY_AVATARS,
  POD_SHOWCASE_ROLES,
  TUITION_PLANS,
  TuitionPlan,
} from '../data/elevatexData';
import { trackEvent } from '../lib/analytics';
import { downloadSyllabusPdf } from '../lib/pdfSyllabus';
import {
  buildPayHereCheckoutPayload,
  buildWhatsAppUrl,
  submitToTallyWebhook,
} from '../lib/integrations';
import {
  AvatarPortrait,
  GlowCard,
  HeroAvatarStack,
  Reveal,
  SectionBackdrop,
} from '../components/MotionPrimitives';
import { SuccessStoriesCarousel } from '../components/SuccessStoriesCarousel';
import { AcademyCaseStudiesGrid } from '../components/AcademyCaseStudiesGrid';
import { AcademyFaqAccordion } from '../components/AcademyFaqAccordion';
import { Logo } from '../components/Logo';

interface AcademyPageProps {
  initialHash?: string;
}

interface CurriculumPhase {
  id: string;
  step: string;
  shortTitle: string;
  shortBlurb: string;
  weeks: string;
  title: string;
  summary: string;
  outcomes: string[];
  deliverable: string;
}

const CURRICULUM_PHASES: CurriculumPhase[] = [
  {
    id: 'phase-1',
    step: '01',
    shortTitle: 'Offer & Funnels',
    shortBlurb: 'Offer engineering, copy & landing pages',
    weeks: 'Weeks 1–2',
    title: 'Phase 1: Foundations',
    summary: 'Funnel architecture, buyer psychology, and conversion landing pages.',
    outcomes: [
      'Map TOFU/MOFU/BOFU customer journeys',
      'Engineer high-converting offer hooks',
      'Build mobile-first conversion landing pages',
    ],
    deliverable: 'Customer avatar blueprint & live landing page',
  },
  {
    id: 'phase-2',
    step: '02',
    shortTitle: 'AI Creative Studio',
    shortBlurb: 'Generative AI assets & vertical short-form video',
    weeks: 'Weeks 3–4',
    title: 'Phase 2: AI & Ads',
    summary: 'AI creative studio workflows, direct-response copy, and short-form video.',
    outcomes: [
      'Script Singlish and English ad copy with AI',
      'Produce AI static ad test variations',
      'Edit high-retention Reels and TikTok hooks',
    ],
    deliverable: '6 AI static creatives & 3 vertical video ads',
  },
  {
    id: 'phase-3',
    step: '03',
    shortTitle: 'Meta & Google Ads',
    shortBlurb: 'CAPI, Search, PMax & live budget execution',
    weeks: 'Weeks 5–9',
    title: 'Phase 3: Live Campaigns',
    summary: 'Academy-funded Meta, Google, and TikTok campaign execution with real budgets.',
    outcomes: [
      'Launch Meta Ads with Pixel & CAPI tracking',
      'Build Google Search & PMax lead funnels',
      'Analyze ROAS and optimize live ad spend',
    ],
    deliverable: 'Live Meta/Google campaigns with 7-day optimization logs',
  },
  {
    id: 'phase-4',
    step: '04',
    shortTitle: 'Paid Agency Pod',
    shortBlurb: 'Paid agency internship & verified portfolio',
    weeks: 'Weeks 10–12',
    title: 'Phase 4: Agency Pod',
    summary: 'GA4 dashboards, client Loom audits, and paid 3-person Agency Pod sprints.',
    outcomes: [
      'Automate Looker Studio client ROAS reporting',
      'Audit a real brand inside a 3-person pod',
      'Graduate with a verified Notion portfolio',
    ],
    deliverable: 'Verified Notion portfolio & paid pod interview',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: '1. Learn',
    desc: 'Master AI creative workflows, funnels, and tracking in weekend live labs.',
  },
  {
    step: '02',
    title: '2. Run Live Ads',
    desc: 'Deploy Meta and Google campaigns using Academy-funded budgets.',
  },
  {
    step: '03',
    title: '3. Join Agency Pod',
    desc: 'Step into paid 3-person client pods or IT hiring pipelines.',
  },
];

const MAIN_PRICING_IDS = ['early-bird', 'split-2', 'split-3'] as const;

const MAIN_PLAN_BULLETS: Record<string, string[]> = {
  'early-bird': [
    'Full 12-Week Curriculum',
    'Academy-Funded Live Ad Budget',
    'Direct Agency Pod Eligibility',
  ],
  'split-2': [
    'Split payment convenience',
    'Live budget included',
    'Notion portfolio review',
  ],
  'split-3': [
    'Student-friendly installments',
    'Complete mentor feedback',
    'Paid internship pathway',
  ],
};

function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString('en-LK')}`;
}

export const AcademyPage: React.FC<AcademyPageProps> = ({ initialHash }) => {
  const [openPhaseId, setOpenPhaseId] = useState<string | null>('phase-1');
  const [syllabusDownloaded, setSyllabusDownloaded] = useState(false);

  const [paymentMode, setPaymentMode] = useState<'bank' | 'payhere'>('bank');
  const [selectedPlanId, setSelectedPlanId] = useState<string>('early-bird');
  const [payDepositOnly, setPayDepositOnly] = useState<boolean>(true);

  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [slipFile, setSlipFile] = useState<File | null>(null);
  const [slipPreviewUrl, setSlipPreviewUrl] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [confirmation, setConfirmation] = useState<{
    refId: string;
    name: string;
    planName: string;
    dueNow: number;
    method: 'bank' | 'payhere';
    payherePayload?: ReturnType<typeof buildPayHereCheckoutPayload>;
  } | null>(null);

  useEffect(() => {
    if (
      initialHash === 'enroll' ||
      initialHash === 'tuition' ||
      initialHash === 'syllabus' ||
      initialHash === 'case-studies' ||
      initialHash === 'faq'
    ) {
      const el = document.getElementById(initialHash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [initialHash]);

  useEffect(() => {
    return () => {
      if (slipPreviewUrl) URL.revokeObjectURL(slipPreviewUrl);
    };
  }, [slipPreviewUrl]);

  const selectedPlan: TuitionPlan =
    TUITION_PLANS.find((p) => p.id === selectedPlanId) || TUITION_PLANS[0];

  const mainPlans = MAIN_PRICING_IDS.map(
    (id) => TUITION_PLANS.find((p) => p.id === id) as TuitionPlan
  ).filter(Boolean);
  const extraPlans = TUITION_PLANS.filter(
    (p) => !MAIN_PRICING_IDS.includes(p.id as (typeof MAIN_PRICING_IDS)[number])
  );

  const bankDiscount = paymentMode === 'bank' && selectedPlan.bankDiscountEligible ? 1500 : 0;
  const firstInstallmentAmount =
    paymentMode === 'bank'
      ? selectedPlan.installments[0].bank
      : selectedPlan.installments[0].payhere;
  const amountDueNow = payDepositOnly ? 10000 : firstInstallmentAmount;

  const handleDownloadSyllabus = () => {
    downloadSyllabusPdf();
    setSyllabusDownloaded(true);
    trackEvent('Syllabus_Download', {
      track: 'diploma',
      file: 'ElevateX_Batch01_5Page_Syllabus.pdf',
    });
    setTimeout(() => setSyllabusDownloaded(false), 3500);
  };

  const handleSelectPlan = (plan: TuitionPlan) => {
    setSelectedPlanId(plan.id);
    document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (slipPreviewUrl) {
      URL.revokeObjectURL(slipPreviewUrl);
      setSlipPreviewUrl(null);
    }
    setSlipFile(file);
    if (file && file.type.startsWith('image/')) {
      setSlipPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (fullName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (whatsapp.trim().length < 8) {
      setFormError('Please enter a valid WhatsApp phone number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!acceptedTerms) {
      setFormError('Please accept the Academy enrollment terms in the policy section below.');
      return;
    }

    setIsSubmitting(true);
    const resolvedEmail = email.trim() || 'admissions@elevatex.lk';
    const totalPlanCost = selectedPlan.basePriceLkr - bankDiscount;

    const result = await submitToTallyWebhook('seat_reservation', {
      fullName: fullName.trim(),
      whatsapp: whatsapp.trim(),
      email: resolvedEmail,
      tuitionPlan: selectedPlan.name,
      paymentMethod: paymentMode === 'bank' ? 'Direct Bank Transfer' : 'PayHere Online',
      payDepositOnly,
      amountDueNowLkr: amountDueNow,
      totalTuitionLkr: totalPlanCost,
      slipFileName: slipFile?.name || null,
    });

    const nameParts = fullName.trim().split(' ');
    const payherePayload =
      paymentMode === 'payhere'
        ? buildPayHereCheckoutPayload({
            orderId: result.referenceId,
            items: `ElevateX Academy - ${selectedPlan.name}`,
            amount: amountDueNow,
            firstName: nameParts[0] || 'Student',
            lastName: nameParts.slice(1).join(' ') || 'ElevateX',
            email: resolvedEmail,
            phone: whatsapp.trim(),
          })
        : undefined;

    trackEvent('Seat_Reservation_Submit', {
      referenceId: result.referenceId,
      plan: selectedPlan.name,
      paymentMethod: paymentMode,
      amountLkr: amountDueNow,
      depositOnly: payDepositOnly,
    });

    setIsSubmitting(false);
    setConfirmation({
      refId: result.referenceId,
      name: fullName.trim(),
      planName: selectedPlan.name,
      dueNow: amountDueNow,
      method: paymentMode,
      payherePayload,
    });
  };

  return (
    <div className="relative z-10">
      <section className="relative overflow-hidden py-16 lg:py-24">
        <SectionBackdrop />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="space-y-7 lg:col-span-6">
              <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
                Batch 01 Admissions Open · 20 Seats Max
              </p>

              <h1
                className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#181A2A] sm:text-5xl lg:text-[56px]"
                style={{ textWrap: 'balance' }}
              >
                Learn AI-First Marketing.{' '}
                <span className="relative inline-block text-[#FF7A1A]">
                  <span>Build Real Campaigns.</span>
                  <svg
                    viewBox="0 0 280 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full"
                  >
                    <path
                      d="M3 10C68 3 164 2 277 9"
                      stroke="url(#acadBrushAccent)"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="acadBrushAccent" x1="0" y1="0" x2="280" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FFC233" />
                        <stop offset="55%" stopColor="#FF7A1A" />
                        <stop offset="100%" stopColor="#2B7FFF" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>

              <p className="max-w-xl text-base leading-[1.7] text-[#475569] sm:text-lg">
                Master performance marketing with live ad budgets, AI tools, and zero written exams.
                Graduate straight into paid agency pods.
              </p>

              <div className="flex flex-col items-stretch gap-4 pt-1 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => {
                    setPayDepositOnly(true);
                    document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-glass-orange inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
                >
                  <span>Reserve Batch 01 Seat</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleDownloadSyllabus}
                  className="btn-glass-secondary inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold text-[#2B7FFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B7FFF]"
                >
                  <Download className="h-4 w-4 text-[#2B7FFF]" aria-hidden="true" />
                  <span>{syllabusDownloaded ? 'Syllabus Downloaded' : 'Download Syllabus'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <HeroAvatarStack avatars={HERO_COMMUNITY_AVATARS} />
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                  <Star className="h-4 w-4 fill-[#FFC233] text-[#FFC233]" aria-hidden="true" />
                  <strong className="text-[#181A2A]">4.9/5</strong>
                  <span>· 120+ alumni &amp; creators</span>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-6">
              <div className="relative mx-auto flex max-w-[480px] items-center justify-center py-4 sm:py-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#FFC233]/35 via-[#FF7A1A]/20 to-[#60A5FA]/35 blur-3xl"
                />

                <div className="glass-surface relative flex h-[300px] w-[300px] items-center justify-center rounded-full p-4 sm:h-[360px] sm:w-[360px]">
                  <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#FFFDF9]">
                    <img
                      src={AVATAR_ASSETS.studentSuccessLead}
                      alt="ElevateX Batch 01 Academy student minimal portrait"
                      loading="eager"
                      referrerPolicy="no-referrer"
                      className="h-full w-full scale-[1.08] object-cover object-top"
                    />
                  </div>
                </div>

                <div className="glass-nav absolute right-0 top-6 z-20 rounded-2xl px-4 py-3 sm:right-2 sm:top-10">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2B7FFF]">
                      <TrendingUp className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-stat text-base font-extrabold leading-none text-[#2B7FFF]">
                        3.8x
                      </p>
                      <p className="mt-1 text-[11px] font-semibold text-[#475569]">Avg. ROAS</p>
                    </div>
                  </div>
                </div>

                <div className="glass-ice absolute -right-1 top-[44%] z-20 rounded-2xl px-4 py-2.5 sm:right-0">
                  <p className="text-xs font-bold text-[#181A2A]">
                    Live Ad Budget
                  </p>
                  <p className="font-stat text-[11px] font-semibold text-[#2B7FFF]">
                    LKR 8,000 Provided
                  </p>
                </div>

                <div className="glass-warm absolute bottom-6 left-0 z-20 rounded-2xl px-4 py-3 sm:bottom-10 sm:left-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/80 text-[#FF7A1A]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-stat text-base font-extrabold leading-none text-[#181A2A]">
                        0%
                      </p>
                      <p className="mt-1 text-[11px] font-semibold text-[#475569]">
                        Written Exams
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <Reveal delayMs={40}>
              <div className="glass-surface flex h-full items-start gap-4 rounded-2xl p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FEF9C3]/80 text-[#D97706]">
                  <Wallet className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#181A2A]">
                    Live Ad Budget
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    Run real Meta &amp; Google campaigns using Academy-funded budgets.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <div className="glass-warm flex h-full items-start gap-4 rounded-2xl p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/80 text-[#FF7A1A]">
                  <TrendingUp className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#181A2A]">
                    Paid Internships
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    Top performers transition into paid 3-person ElevateX Agency Pods.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="glass-ice flex h-full items-start gap-4 rounded-2xl p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/85 text-[#2B7FFF]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#181A2A]">
                    Real Portfolios
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    Graduate with verified client ROAS and live Looker Studio dashboards.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/80 bg-white/20 py-20 backdrop-blur-[2px] lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-xl">
            <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
              Why ElevateX Academy
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Built for <span className="text-[#FF7A1A]">Career ROI</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal delayMs={0} className="lg:col-span-6">
              <GlowCard className="glass-warm flex h-full flex-col justify-between rounded-2xl p-8 lg:p-10">
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/80 bg-white/80 text-[#FF7A1A]">
                      <Rocket className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-stat text-xs font-bold text-[#FF7A1A]">
                      01 · Funded Media Lab
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-[#181A2A]">
                    LKR 8,000 Live Ad Budget Included
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#475569]">
                    Every student manages real ad spend across Meta, Google, and TikTok with zero
                    personal budget risk.
                  </p>

                  <div className="mt-6 space-y-2.5 border-t border-white/75 pt-5">
                    <div className="flex items-center justify-between font-stat text-xs">
                      <span className="font-semibold text-[#181A2A]">Student Lab Spend Split</span>
                      <span className="text-[#2B7FFF]">Weeks 5–9 Live Launch</span>
                    </div>
                    <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/80">
                      <div className="w-[45%] bg-[#FF7A1A]" />
                      <div className="w-[35%] bg-[#2B7FFF]" />
                      <div className="w-[20%] bg-[#FFC233]" />
                    </div>
                    <div className="flex flex-wrap items-center gap-4 font-stat text-[11px] text-[#475569]">
                      <span className="font-semibold text-[#FF7A1A]">Meta Ads 45%</span>
                      <span className="font-semibold text-[#2B7FFF]">Google Search 35%</span>
                      <span className="font-semibold text-[#D97706]">TikTok 20%</span>
                    </div>
                  </div>
                </div>
              </GlowCard>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-3">
              <GlowCard className="glass-ice flex h-full flex-col justify-between rounded-2xl p-8">
                <div className="relative z-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/80 bg-white/85 text-[#2B7FFF]">
                    <Briefcase className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#181A2A]">
                    Paid Agency Pods
                  </h3>
                  <ul className="mt-4 space-y-3 border-t border-white/75 pt-4 text-sm text-[#475569]">
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7FFF]" aria-hidden="true" />
                      <span>Join supervised 3-person pods</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7FFF]" aria-hidden="true" />
                      <span>Work on active client retainers</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7FFF]" aria-hidden="true" />
                      <span>Fast-track to IT &amp; global roles</span>
                    </li>
                  </ul>
                </div>
              </GlowCard>
            </Reveal>

            <Reveal delayMs={160} className="lg:col-span-3">
              <GlowCard className="flex h-full flex-col justify-between rounded-2xl p-8">
                <div className="relative z-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/80 bg-[#FEF9C3]/80 text-[#D97706]">
                    <Award className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#181A2A]">
                    Zero Written Exams
                  </h3>
                  <ul className="mt-4 space-y-3 border-t border-white/75 pt-4 text-sm text-[#475569]">
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A1A]" aria-hidden="true" />
                      <span>Replace theory with live builds</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A1A]" aria-hidden="true" />
                      <span>Verified Looker Studio reports</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A1A]" aria-hidden="true" />
                      <span>Bilingual English &amp; Singlish labs</span>
                    </li>
                  </ul>
                </div>
              </GlowCard>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/80 py-20 lg:py-28">
        <SectionBackdrop />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <Reveal className="max-w-xl">
            <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
              How It Works
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              From Zero Experience to <span className="text-[#FF7A1A]">Agency Pod</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 90}>
                <GlowCard
                  className={`h-full rounded-2xl p-8 ${
                    idx === 0 ? 'glass-warm' : idx === 1 ? 'glass-ice' : ''
                  }`}
                >
                  <span className="font-stat text-sm font-bold text-[#FF7A1A]">
                    Step {item.step}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-[#181A2A]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#475569]">{item.desc}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 border-t border-white/80 pt-12">
            <Reveal className="max-w-xl">
              <span className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
                Paid Internship Pods
              </span>
              <h3 className="mt-2 text-2xl font-extrabold text-[#181A2A]">
                3 Specialized Roles Per Pod
              </h3>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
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
                          <h4 className="text-lg font-bold text-[#181A2A]">
                            {pod.role}
                          </h4>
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
        </div>
      </section>

      <section id="syllabus" className="relative overflow-hidden border-t border-white/80 bg-white/20 py-20 backdrop-blur-[2px] lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-24 h-72 w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#FFAD70]/25 via-[#FFD28A]/20 to-[#93C5FD]/30 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
                Curriculum Timeline · 12-Week Diploma
              </p>
              <h2
                className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                From Zero to <span className="text-[#FF7A1A]">Paid Agency Pod</span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Select any timeline milestone below to inspect weekly builds and deliverables.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownloadSyllabus}
              className="btn-glass-secondary inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl px-5 py-2.5 text-sm font-bold text-[#2B7FFF] lg:self-auto"
            >
              <Download className="h-4 w-4 text-[#2B7FFF]" aria-hidden="true" />
              <span>{syllabusDownloaded ? 'Syllabus Downloaded' : 'Download 5-Page Syllabus'}</span>
            </button>
          </Reveal>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-12 right-12 top-5 hidden h-[1.5px] bg-gradient-to-r from-[#FF7A1A]/40 via-[#2B7FFF]/40 to-[#2B7FFF]/30 md:block"
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
              {CURRICULUM_PHASES.map((phase, idx) => {
                const isSelected = openPhaseId === phase.id;
                return (
                  <div key={phase.id} className="flex flex-col">
                    <div className="mb-3 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setOpenPhaseId(phase.id)}
                        className={`relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full font-stat text-xs font-bold transition ${
                          isSelected
                            ? 'btn-glass-orange text-white'
                            : 'glass-nav text-[#181A2A] hover:border-[#FF7A1A]/50'
                        }`}
                      >
                        {phase.step}
                      </button>
                      <span className="font-stat text-xs font-semibold text-[#2B7FFF]">
                        {phase.weeks}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpenPhaseId(isSelected ? null : phase.id)}
                      className={`h-full rounded-2xl p-6 text-left transition ${
                        isSelected
                          ? 'glass-warm border-[#FF7A1A]/60'
                          : idx === 3
                            ? 'glass-ice hover:border-white'
                            : 'glass-surface hover:border-white'
                      }`}
                    >
                      <h3 className="text-lg font-bold text-[#181A2A]">
                        {phase.shortTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {phase.shortBlurb}
                      </p>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-10 space-y-4">
            {CURRICULUM_PHASES.map((phase) => {
              const isOpen = openPhaseId === phase.id;
              const panelId = `curriculum-panel-${phase.id}`;

              return (
                <div
                  key={phase.id}
                  className={`glass-surface rounded-2xl transition ${
                    isOpen ? 'border-[#FF7A1A]/55' : 'hover:border-white'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenPhaseId(isOpen ? null : phase.id)}
                    className="flex w-full items-center justify-between gap-4 p-7 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
                  >
                    <div>
                      <span className="font-stat text-xs font-bold text-[#2B7FFF]">
                        {phase.weeks}
                      </span>
                      <h3 className="mt-1 text-xl font-bold text-[#181A2A]">
                        {phase.title}
                      </h3>
                    </div>
                    <span className="shrink-0 text-[#FF7A1A]" aria-hidden="true">
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-[#475569]" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-4 border-t border-white/75 px-7 pb-7 pt-5"
                      >
                        <p className="max-w-xl text-base leading-relaxed text-[#475569]">
                          {phase.summary}
                        </p>

                        <ul className="space-y-2.5 text-sm text-[#181A2A]">
                          {phase.outcomes.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A1A]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="glass-ice flex items-center gap-2.5 rounded-xl p-4 text-sm">
                          <FlaskConical
                            className="h-4 w-4 shrink-0 text-[#2B7FFF]"
                            aria-hidden="true"
                          />
                          <span className="font-stat font-bold text-[#2B7FFF]">Deliverable:</span>
                          <span className="text-[#181A2A]">{phase.deliverable}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <details className="glass-surface mt-8 rounded-2xl p-6">
            <summary className="cursor-pointer text-sm font-bold text-[#2B7FFF] hover:underline">
              Explore 4-Week Specialist Bootcamps &amp; 8-Week Corporate Track
            </summary>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="glass-warm rounded-xl p-6">
                <p className="font-stat text-xs font-bold text-[#FF7A1A]">4-Week Bootcamps</p>
                <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                  {CURRICULUM_TRACKS.bootcamps.modules.map((m) => (
                    <li key={m.badge}>
                      <strong className="text-[#181A2A]">{m.badge}:</strong> {m.title}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-ice rounded-xl p-6">
                <p className="font-stat text-xs font-bold text-[#2B7FFF]">
                  8-Week B2B Work &amp; Learn
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                  {CURRICULUM_TRACKS.b2b.modules.map((m) => (
                    <li key={m.badge}>
                      <strong className="text-[#181A2A]">{m.badge}:</strong> {m.title}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </details>
        </div>
      </section>

      <SuccessStoriesCarousel
        title="Where Graduates Go Next"
        subtitle="Verified placement wins and agency pod results."
      />
      <AcademyCaseStudiesGrid />

      <section id="tuition" className="relative overflow-hidden border-t border-white/80 bg-white/25 py-20 backdrop-blur-[2px] lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-20 h-80 w-80 rounded-full bg-[#93C5FD]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-8 bottom-12 h-80 w-80 rounded-full bg-[#FFAD70]/25 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
                Batch 01 Tuition
              </p>
              <h2
                className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Transparent Pricing &amp; <span className="text-[#FF7A1A]">Payment Plans</span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Every Diploma seat includes LKR 8,000 in Academy-funded live ad spend.
              </p>
            </div>

            <div className="glass-surface inline-flex items-center gap-1.5 self-start rounded-xl p-1.5 lg:self-auto">
              <button
                type="button"
                onClick={() => setPaymentMode('bank')}
                className={`min-h-[40px] rounded-lg px-4 py-2 font-stat text-xs font-bold whitespace-nowrap shrink-0 transition ${
                  paymentMode === 'bank'
                    ? 'btn-glass-orange text-white'
                    : 'text-[#475569] hover:text-[#181A2A]'
                }`}
              >
                Bank Transfer (-LKR 1,500)
              </button>
              <button
                type="button"
                onClick={() => setPaymentMode('payhere')}
                className={`min-h-[40px] rounded-lg px-4 py-2 font-stat text-xs font-bold whitespace-nowrap shrink-0 transition ${
                  paymentMode === 'payhere'
                    ? 'bg-[#2B7FFF] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#181A2A]'
                }`}
              >
                PayHere Online
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {mainPlans.map((plan, idx) => {
              const discount =
                paymentMode === 'bank' && plan.bankDiscountEligible ? 1500 : 0;
              const displayedPrice = plan.basePriceLkr - discount;
              const isSelected = selectedPlanId === plan.id;
              const shortBullets = MAIN_PLAN_BULLETS[plan.id] || plan.features.slice(0, 3);

              return (
                <Reveal key={plan.id} delayMs={idx * 90}>
                  <GlowCard
                    className={`flex h-full flex-col justify-between rounded-2xl p-8 ${
                      plan.featured
                        ? 'glass-warm border-[#FF7A1A]/55'
                        : idx === 2
                          ? 'glass-ice'
                          : ''
                    } ${isSelected ? 'ring-2 ring-[#FF7A1A]/30' : ''}`}
                  >
                    <div className="relative z-10">
                      <p
                        className={`font-stat text-xs font-bold ${
                          plan.featured ? 'text-[#FF7A1A]' : 'text-[#2B7FFF]'
                        }`}
                      >
                        {plan.badge}
                      </p>

                      <h3 className="mt-2 text-xl font-bold text-[#181A2A]">
                        {plan.name}
                      </h3>

                      <div
                        key={`${plan.id}-${paymentMode}`}
                        className="price-transition mt-4 flex items-baseline gap-2.5"
                      >
                        <span className="font-stat text-4xl font-extrabold text-[#181A2A]">
                          {formatLkr(displayedPrice)}
                        </span>
                        {discount > 0 && (
                          <span className="font-stat text-sm text-[#475569] line-through">
                            {formatLkr(plan.basePriceLkr)}
                          </span>
                        )}
                      </div>

                      <ul className="mt-6 space-y-3 border-t border-white/75 pt-5 text-sm text-[#475569]">
                        {shortBullets.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A1A]"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectPlan(plan)}
                      className={`relative z-10 mt-8 min-h-[44px] w-full rounded-xl px-4 py-3 text-sm font-bold whitespace-nowrap transition ${
                        plan.featured || isSelected
                          ? 'btn-glass-orange text-white'
                          : 'btn-glass-secondary text-[#2B7FFF]'
                      }`}
                    >
                      {isSelected ? 'Selected Plan' : 'Select Plan'}
                    </button>
                  </GlowCard>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="glass-ice flex flex-col justify-between rounded-2xl p-7 md:col-span-5">
              <div>
                <p className="font-stat text-xs font-bold text-[#2B7FFF]">
                  Included Career Pathway
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-[#181A2A]">
                  Paid Agency Pod
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Top graduates step into paid 3-person Agency Pods managing live client budgets
                  and verified Notion portfolios.
                </p>
              </div>
              <p className="mt-4 font-stat text-xs font-bold text-[#FF7A1A]">
                80% Attendance · Live Capstone Guarantee
              </p>
            </div>

            <div className="glass-surface flex flex-col justify-between rounded-2xl p-7 md:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-bold text-[#181A2A]">
                  Your 3-Person Agency Pod
                </h3>
                <span className="font-stat text-xs font-semibold text-[#2B7FFF]">
                  Weeks 10–12 Sprint
                </span>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                {POD_SHOWCASE_ROLES.map((pod, idx) => (
                  <div key={pod.id} className="flex flex-col items-center gap-2">
                    <AvatarPortrait
                      src={pod.avatarUrl}
                      alt={pod.avatarAlt}
                      name={pod.role}
                      sizeClass="h-14 w-14 sm:h-16 sm:w-16"
                      variant={idx % 2 === 0 ? 'orange' : 'blue'}
                    />
                    <span className="text-xs font-bold text-[#181A2A] sm:text-sm">
                      {idx === 0 ? 'Creative' : idx === 1 ? 'Media Buyer' : 'Analytics'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <details className="glass-surface mt-8 rounded-2xl p-6">
            <summary className="cursor-pointer text-sm font-bold text-[#2B7FFF] hover:underline">
              View Standard Full Payment, 4-Week Bootcamps &amp; B2B Corporate Pricing
            </summary>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {extraPlans.map((plan) => {
                const discount =
                  paymentMode === 'bank' && plan.bankDiscountEligible ? 1500 : 0;
                const price = plan.basePriceLkr - discount;
                return (
                  <div
                    key={plan.id}
                    className="glass-ice flex flex-col justify-between rounded-xl p-6"
                  >
                    <div>
                      <p className="font-stat text-xs font-bold text-[#FF7A1A]">{plan.badge}</p>
                      <h4 className="mt-1 text-lg font-bold text-[#181A2A]">
                        {plan.name}
                      </h4>
                      <p className="mt-2 font-stat text-2xl font-extrabold text-[#181A2A]">
                        {formatLkr(price)}
                      </p>
                      <p className="mt-1 text-xs text-[#475569]">
                        {paymentMode === 'bank'
                          ? plan.scheduleSummaryBank
                          : plan.scheduleSummaryPayhere}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectPlan(plan)}
                      className="btn-glass-secondary mt-4 min-h-[40px] w-full rounded-lg px-3 py-2 text-xs font-bold text-[#2B7FFF]"
                    >
                      Select {plan.name}
                    </button>
                  </div>
                );
              })}
            </div>
          </details>
        </div>
      </section>

      <AcademyFaqAccordion />

      <section id="enroll" className="relative overflow-hidden border-t border-white/80 py-20 lg:py-28">
        <SectionBackdrop />
        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <Reveal className="text-center">
            <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
              Batch 01 Admissions
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Reserve Your <span className="text-[#FF7A1A]">Batch 01 Seat</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#475569]">
              Lock your seat with a refundable LKR 10,000 deposit or pay your selected plan upfront.
            </p>
          </Reveal>

          <form
            onSubmit={handleCheckoutSubmit}
            noValidate
            className="glass-surface cyan-ring mt-10 space-y-6 rounded-3xl p-8"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="acad-fullName"
                  className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                >
                  Full Name *
                </label>
                <input
                  id="acad-fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Kasun Perera"
                  className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] placeholder-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="acad-whatsapp"
                  className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                >
                  WhatsApp Number *
                </label>
                <input
                  id="acad-whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+94 77 123 4567"
                  className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] placeholder-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="acad-plan"
                  className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                >
                  Selected Plan *
                </label>
                <select
                  id="acad-plan"
                  value={selectedPlanId}
                  onChange={(e) => setSelectedPlanId(e.target.value)}
                  className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] focus:outline-none"
                >
                  {TUITION_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} — {formatLkr(plan.basePriceLkr)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="acad-payment"
                  className="mb-2 block font-stat text-xs font-bold text-[#181A2A]"
                >
                  Payment Method *
                </label>
                <select
                  id="acad-payment"
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value as 'bank' | 'payhere')}
                  className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] focus:outline-none"
                >
                  <option value="bank">Direct Bank Transfer (-LKR 1,500)</option>
                  <option value="payhere">PayHere Online (Cards / FriMi / HelaPay)</option>
                </select>
              </div>
            </div>

            <details className="glass-ice rounded-2xl p-5">
              <summary className="cursor-pointer font-stat text-xs font-bold text-[#2B7FFF] hover:underline">
                {paymentMode === 'bank'
                  ? 'Bank Transfer Details, Slip Upload & Optional Preferences'
                  : 'Deposit Toggle, Email Receipt & Policy Details'}
              </summary>

              <div className="mt-4 space-y-4 border-t border-white/75 pt-4 text-sm text-[#475569]">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={payDepositOnly}
                    onChange={(e) => setPayDepositOnly(e.target.checked)}
                    className="h-4 w-4 accent-[#FF7A1A]"
                  />
                  <span>
                    Pay <strong className="font-stat text-[#181A2A]">LKR 10,000</strong> refundable
                    deposit today (instead of full 1st installment)
                  </span>
                </label>

                <div>
                  <label
                    htmlFor="acad-email"
                    className="mb-1.5 block font-stat text-xs font-bold text-[#181A2A]"
                  >
                    Email for Syllabus &amp; Receipt (Optional)
                  </label>
                  <input
                    id="acad-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="kasun@example.com"
                    className="glass-input w-full rounded-xl px-4 py-3.5 text-sm text-[#181A2A] placeholder-slate-400 focus:outline-none"
                  />
                </div>

                {paymentMode === 'bank' ? (
                  <div className="glass-surface space-y-3 rounded-xl p-4 text-xs">
                    <p className="font-stat font-bold text-[#181A2A]">
                      Sampath Bank PLC · ElevateX Holdings (Pvt) Ltd
                    </p>
                    <p>
                      Transfer{' '}
                      <strong className="font-stat text-[#FF7A1A]">
                        {formatLkr(amountDueNow)}
                      </strong>{' '}
                      and attach your slip below or send on WhatsApp.
                    </p>

                    <label
                      htmlFor="acad-slip"
                      className="btn-glass-secondary inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 font-bold text-[#181A2A]"
                    >
                      <Upload className="h-4 w-4 text-[#FF7A1A]" aria-hidden="true" />
                      <span>{slipFile ? 'Replace Slip' : 'Upload Bank Slip (Optional)'}</span>
                    </label>
                    <input
                      id="acad-slip"
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileChange}
                      className="sr-only"
                    />

                    {slipFile && (
                      <div className="flex items-center gap-3 rounded-lg border border-white/80 bg-white/70 p-2.5">
                        {slipPreviewUrl ? (
                          <img
                            src={slipPreviewUrl}
                            alt="Bank slip preview"
                            className="h-10 w-10 rounded object-cover"
                          />
                        ) : (
                          <FileText className="h-5 w-5 text-[#2B7FFF]" aria-hidden="true" />
                        )}
                        <span className="truncate text-[#181A2A]">{slipFile.name}</span>
                        <button
                          type="button"
                          aria-label="Remove slip"
                          onClick={() => {
                            setSlipFile(null);
                            if (slipPreviewUrl) {
                              URL.revokeObjectURL(slipPreviewUrl);
                              setSlipPreviewUrl(null);
                            }
                          }}
                          className="ml-auto p-1 text-[#475569] hover:text-[#181A2A]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#2B7FFF]/30 bg-[#EFF6FF]/85 p-4 text-xs text-[#181A2A]">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#2B7FFF]" aria-hidden="true" />
                    <span>
                      PayHere supports Visa, Mastercard, HelaPay, FriMi, Genie, and eZ Cash.
                    </span>
                  </div>
                )}

                <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#475569]">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#FF7A1A]"
                  />
                  <span>
                    I agree to Academy policies (80% lab attendance; 100% deposit refund up to 7
                    days before launch).
                  </span>
                </label>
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
              <span>
                {isSubmitting
                  ? 'Confirming Reservation...'
                  : `Reserve Batch 01 Seat (${formatLkr(amountDueNow)})`}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      {confirmation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A2A]/25 p-4 backdrop-blur-md"
        >
          <div className="glass-nav w-full max-w-md space-y-5 rounded-3xl p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/80 p-2.5 shadow-sm">
              <Logo idSuffix="acad-modal" variant="mark" size="sm" className="!h-full !w-full" />
            </div>

            <div>
              <p className="font-stat text-xs font-bold text-[#2B7FFF]">Reservation Logged</p>
              <h3
                id="reservation-modal-title"
                className="mt-1 text-2xl font-extrabold text-[#181A2A]"
              >
                Batch 01 Seat Reserved
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-[#475569]">
              Thank you, <strong className="text-[#181A2A]">{confirmation.name}</strong>. Your{' '}
              <strong className="text-[#FF7A1A]">{confirmation.planName}</strong> seat is logged at{' '}
              <strong className="font-stat text-[#181A2A]">{formatLkr(confirmation.dueNow)}</strong>.
            </p>

            <div className="glass-ice rounded-xl p-3 font-stat text-xs text-[#2B7FFF]">
              Reference ID: <span className="font-bold text-[#181A2A]">{confirmation.refId}</span>
            </div>

            {confirmation.method === 'bank' && (
              <div className="glass-surface rounded-xl p-3.5 text-left text-xs text-[#475569]">
                <p className="font-stat font-bold text-[#181A2A]">Sampath Bank PLC</p>
                <p className="mt-1">Account: ElevateX Holdings (Pvt) Ltd · Send slip on WhatsApp.</p>
              </div>
            )}

            {confirmation.payherePayload && (
              <div className="rounded-xl border border-[#2B7FFF]/30 bg-[#EFF6FF]/85 p-3.5 text-left text-xs text-[#475569]">
                <p className="font-stat font-bold text-[#181A2A]">PayHere Session Ready</p>
                <p className="mt-1">
                  Order <span className="font-semibold text-[#2B7FFF]">{confirmation.payherePayload.order_id}</span>{' '}
                  · LKR {confirmation.payherePayload.amount}
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href={buildWhatsAppUrl(
                  `Hi ElevateX Admissions! I reserved my Batch 01 seat.\nRef: ${confirmation.refId}\nName: ${confirmation.name}\nPlan: ${confirmation.planName}\nDue Now: ${formatLkr(confirmation.dueNow)}`,
                  '/academy'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('WhatsApp_Click', {
                    source: 'reservation_modal',
                    refId: confirmation.refId,
                  })
                }
                className="btn-glass-orange inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-bold text-white"
              >
                Confirm on WhatsApp
              </a>

              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="btn-glass-secondary min-h-[44px] w-full rounded-xl px-4 py-2.5 text-xs font-bold text-[#475569] hover:text-[#181A2A]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
