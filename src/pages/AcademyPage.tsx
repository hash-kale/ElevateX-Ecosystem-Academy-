import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Download,
  FileText,
  FlaskConical,
  Landmark,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import {
  CURRICULUM_TRACKS,
  TUITION_PLANS,
  TrackKey,
  TuitionPlan,
} from '../data/elevatexData';
import { trackEvent } from '../lib/analytics';
import { downloadSyllabusPdf } from '../lib/pdfSyllabus';
import {
  buildPayHereCheckoutPayload,
  buildWhatsAppUrl,
  submitToTallyWebhook,
} from '../lib/integrations';
import { SuccessStoriesCarousel } from '../components/SuccessStoriesCarousel';
import { AcademyCaseStudiesGrid } from '../components/AcademyCaseStudiesGrid';

interface AcademyPageProps {
  initialHash?: string;
}

const PROGRAM_TRACK_OPTIONS = [
  '12-Week AI-First Digital Marketing Diploma',
  'Bootcamp A: Meta & TikTok Paid Acquisition (4 Wks)',
  'Bootcamp B: Google Ads, Technical SEO & GEO (4 Wks)',
  'Bootcamp C: GA4, Tracking & Automation (4 Wks)',
  'B2B Work & Learn Corporate Track (8 Wks)',
];

function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString('en-LK')}`;
}

export const AcademyPage: React.FC<AcademyPageProps> = ({ initialHash }) => {
  // Curriculum state
  const [activeTrack, setActiveTrack] = useState<TrackKey>('diploma');
  const [openModuleIdx, setOpenModuleIdx] = useState<number | null>(0);
  const [syllabusDownloaded, setSyllabusDownloaded] = useState(false);

  // Tuition & payment calculator state
  const [paymentMode, setPaymentMode] = useState<'bank' | 'payhere'>('bank');
  const [selectedPlanId, setSelectedPlanId] = useState<string>('early-bird');
  const [payDepositOnly, setPayDepositOnly] = useState<boolean>(true);

  // Checkout form state
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [programTrack, setProgramTrack] = useState(PROGRAM_TRACK_OPTIONS[0]);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [slipFile, setSlipFile] = useState<File | null>(null);
  const [slipPreviewUrl, setSlipPreviewUrl] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Confirmation modal state
  const [confirmation, setConfirmation] = useState<{
    refId: string;
    name: string;
    track: string;
    planName: string;
    dueNow: number;
    method: 'bank' | 'payhere';
    payherePayload?: ReturnType<typeof buildPayHereCheckoutPayload>;
  } | null>(null);

  useEffect(() => {
    if (initialHash === 'enroll') {
      const el = document.getElementById('enroll');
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

  const bankDiscount = paymentMode === 'bank' && selectedPlan.bankDiscountEligible ? 1500 : 0;
  const totalPlanCost = selectedPlan.basePriceLkr - bankDiscount;
  const firstInstallmentAmount =
    paymentMode === 'bank'
      ? selectedPlan.installments[0].bank
      : selectedPlan.installments[0].payhere;
  const amountDueNow = payDepositOnly ? 10000 : firstInstallmentAmount;
  const remainingAfterToday = Math.max(0, totalPlanCost - amountDueNow);

  const handleDownloadSyllabus = () => {
    downloadSyllabusPdf();
    setSyllabusDownloaded(true);
    trackEvent('Syllabus_Download', {
      track: activeTrack,
      file: 'ElevateX_Batch01_5Page_Syllabus.pdf',
    });
    setTimeout(() => setSyllabusDownloaded(false), 3500);
  };

  const handleTrackSwitch = (key: TrackKey) => {
    setActiveTrack(key);
    setOpenModuleIdx(0);
  };

  const handleSelectPlan = (plan: TuitionPlan, scrollToEnroll = true) => {
    setSelectedPlanId(plan.id);
    if (plan.category === 'bootcamp') {
      setProgramTrack(PROGRAM_TRACK_OPTIONS[1]);
    } else if (plan.category === 'corporate') {
      setProgramTrack(PROGRAM_TRACK_OPTIONS[4]);
    } else {
      setProgramTrack(PROGRAM_TRACK_OPTIONS[0]);
    }
    if (scrollToEnroll) {
      document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' });
    }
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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!acceptedTerms) {
      setFormError('Please accept the Academy enrollment terms to proceed.');
      return;
    }

    setIsSubmitting(true);

    const result = await submitToTallyWebhook('seat_reservation', {
      fullName: fullName.trim(),
      whatsapp: whatsapp.trim(),
      email: email.trim(),
      programTrack,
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
            items: `${programTrack} - ${selectedPlan.name}`,
            amount: amountDueNow,
            firstName: nameParts[0] || 'Student',
            lastName: nameParts.slice(1).join(' ') || 'ElevateX',
            email: email.trim(),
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
      track: programTrack,
      planName: selectedPlan.name,
      dueNow: amountDueNow,
      method: paymentMode,
      payherePayload,
    });
  };

  const currentTrackData = CURRICULUM_TRACKS[activeTrack];

  return (
    <div className="relative z-10">
      {/* 1. ACADEMY HERO SECTION */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-stat font-medium text-[#00E5FF]">
                <span>academy.elevatex.lk</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-white">Batch 01 Admissions</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-[#94A3B8]">Founder&apos;s Cohort Cap: 20 Seats</span>
              </div>

              <h1
                className="font-[Plus_Jakarta_Sans] text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                Don&apos;t Just Learn.{' '}
                <span className="bg-gradient-to-r from-[#00E5FF] to-[#0066FF] bg-clip-text text-transparent">
                  Earn.
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                Master AI-first Meta, Google, and TikTok performance marketing in{' '}
                <strong className="font-semibold text-white">12 practical weeks</strong>. Launch real
                campaigns with{' '}
                <strong className="font-semibold text-[#00E5FF]">
                  Academy-funded live ad budgets
                </strong>
                , graduate with{' '}
                <strong className="font-semibold text-white">0% written exams</strong>, and step
                directly into{' '}
                <strong className="font-semibold text-white">paid agency internships</strong>.
              </p>

              {/* Bilingual Sinhala Micro-Hook (no thick left bar) */}
              <div className="rounded-xl border border-white/10 bg-[#0B162C]/90 p-4 text-sm leading-relaxed text-slate-200">
                පොත්වල තියෙන පරණ Theory වෙනුවට,{' '}
                <strong className="text-[#00E5FF]">Academy එකෙන් දෙන සැබෑ Ad Budgets</strong> සහ{' '}
                <strong className="text-white">AI Tools</strong> සමඟ ප්‍රායෝගිකව ඉගෙන ගෙන Paid
                Internship එකකට යොමු වන්න.
              </div>

              {/* Dual Hero CTAs */}
              <div className="flex flex-col items-stretch gap-3.5 pt-2 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => {
                    setPayDepositOnly(true);
                    document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0066FF] px-6 py-3.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-white whitespace-nowrap shrink-0 royal-glow transition hover:bg-[#1a75ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
                >
                  <span>Reserve Batch 01 Seat — LKR 10,000</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleDownloadSyllabus}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-[#0B162C] px-6 py-3.5 font-[Plus_Jakarta_Sans] text-sm font-bold text-white whitespace-nowrap shrink-0 transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
                >
                  <Download className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                  <span>
                    {syllabusDownloaded
                      ? '5-Page Syllabus Downloaded'
                      : 'Download 5-Page Syllabus PDF'}
                  </span>
                </button>
              </div>
            </div>

            {/* Right Outcome Card */}
            <div className="lg:col-span-5">
              <div className="glass-surface cyan-ring flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
                <div>
                  <p className="font-stat text-xs font-bold text-[#00E5FF]">
                    Batch 01 Career Outcomes
                  </p>
                  <h2 className="mt-1 font-[Plus_Jakarta_Sans] text-xl font-bold text-white">
                    What Replaces Written Exams
                  </h2>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-xl border border-white/10 bg-[#040B1A]/85 p-4">
                      <p className="font-stat text-xs font-bold text-[#00E5FF]">
                        01. Academy-Funded Ad Spend
                      </p>
                      <p className="mt-1 text-sm text-slate-200">
                        Manage <span className="font-stat font-bold text-white">LKR 6,000–8,000</span>{' '}
                        in real campaign budget on Meta &amp; Google during Weeks 5–9.
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#040B1A]/85 p-4">
                      <p className="font-stat text-xs font-bold text-[#00E5FF]">
                        02. Paid 3-Person Agency Pods
                      </p>
                      <p className="mt-1 text-sm text-slate-200">
                        Graduate into supervised Creative, Media Buying, and Tracking pods servicing
                        real local and global retainers.
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#040B1A]/85 p-4">
                      <p className="font-stat text-xs font-bold text-[#00E5FF]">
                        03. Bilingual English &amp; Singlish Clinics
                      </p>
                      <p className="mt-1 text-sm text-slate-200">
                        Weekend live labs plus weekly ad-account debugging sessions in clear,
                        practical Singlish and English.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="text-[#94A3B8]">
                    Early-Bird Tuition:{' '}
                    <strong className="font-stat text-white">LKR 45,000</strong>
                  </span>
                  <a
                    href="#tuition"
                    className="font-stat font-bold text-[#00E5FF] hover:underline"
                  >
                    Calculate Plan →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Proof Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
            <div>
              <p className="font-stat text-2xl font-bold text-white sm:text-3xl">0% Exams</p>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                Graded on live campaign builds
              </p>
            </div>
            <div>
              <p className="font-stat text-2xl font-bold text-[#00E5FF] sm:text-3xl">12 Weeks</p>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                7 progressive lab modules
              </p>
            </div>
            <div>
              <p className="font-stat text-2xl font-bold text-white sm:text-3xl">20 Seats</p>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                Strict Founder&apos;s Batch cap
              </p>
            </div>
            <div>
              <p className="font-stat text-2xl font-bold text-white sm:text-3xl">LKR 10,000</p>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                Refundable seat lock deposit
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE CURRICULUM EXPLORER */}
      <section id="syllabus" className="border-t border-white/10 bg-[#081226]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-stat text-xs font-bold text-[#00E5FF]">
                Interactive Curriculum Explorer
              </p>
              <h2 className="mt-1 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl">
                Three Tracks Built Around Live Deliverables
              </h2>
              <p className="mt-2 text-sm text-[#94A3B8]">
                {currentTrackData.subtitle}
              </p>
            </div>

            {/* Track Switcher */}
            <div
              role="tablist"
              aria-label="Academy curriculum tracks"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#040B1A] p-1.5"
            >
              {(Object.keys(CURRICULUM_TRACKS) as TrackKey[]).map((key) => {
                const isActive = activeTrack === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleTrackSwitch(key)}
                    className={`min-h-[40px] rounded-lg px-4 py-2 font-[Plus_Jakarta_Sans] text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition ${
                      isActive
                        ? 'bg-[#0066FF] text-white'
                        : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {CURRICULUM_TRACKS[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expandable Module Accordion */}
          <div className="mt-8 space-y-3.5">
            {currentTrackData.modules.map((mod, idx) => {
              const isOpen = openModuleIdx === idx;
              const panelId = `module-panel-${activeTrack}-${idx}`;
              return (
                <div
                  key={`${activeTrack}-${mod.badge}`}
                  className={`glass-surface rounded-2xl transition ${
                    isOpen ? 'border-[#00E5FF]/40' : ''
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenModuleIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-stat">
                        <span className="font-bold text-[#00E5FF]">{mod.badge}</span>
                        <span aria-hidden="true" className="text-white/30">·</span>
                        <span className="text-[#94A3B8]">{mod.duration}</span>
                      </div>
                      <h3 className="mt-1 font-[Plus_Jakarta_Sans] text-lg font-bold text-white sm:text-xl">
                        {mod.title}
                      </h3>
                    </div>
                    <span className="shrink-0 text-[#00E5FF]" aria-hidden="true">
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-[#94A3B8]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="border-t border-white/10 px-6 pb-6 pt-4 space-y-4"
                    >
                      <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                        {mod.topics}
                      </p>

                      <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#00E5FF]/25 bg-[#040B1A] p-4 sm:flex-row sm:items-center">
                        <div className="flex items-start gap-2.5 text-sm">
                          <FlaskConical
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]"
                            aria-hidden="true"
                          />
                          <div>
                            <span className="font-stat font-bold text-[#00E5FF]">
                              Lab Deliverable:{' '}
                            </span>
                            <span className="text-white">{mod.deliverable}</span>
                          </div>
                        </div>
                        <div className="text-xs font-stat text-[#94A3B8] shrink-0">
                          {mod.tools.join(' · ')}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2B. GRADUATE PLACEMENTS & ALUMNI POD WINS CAROUSEL */}
      <SuccessStoriesCarousel
        title="Where Graduates Go Next"
        subtitle="Real placement timelines and 3-person agency pod campaign wins from our recent cohorts."
      />

      {/* 2C. DEDICATED FILTERABLE CASE STUDIES GRID */}
      <AcademyCaseStudiesGrid />

      {/* 3. DYNAMIC TUITION & PAYMENT PLAN CALCULATOR */}
      <section id="tuition" className="border-t border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-stat text-xs font-bold text-[#00E5FF]">
                Dynamic Tuition &amp; Installment Calculator
              </p>
              <h2 className="mt-1 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl">
                Transparent Batch 01 Fees &amp; Payment Plans
              </h2>
              <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
                Every Diploma plan includes{' '}
                <strong className="text-white">LKR 6,000–8,000 in Academy-funded live ad spend</strong>.
                Switch payment methods below to apply the instant bank transfer discount.
              </p>
            </div>

            {/* Direct Bank Transfer vs PayHere Toggle */}
            <div className="inline-flex items-center gap-1.5 self-start rounded-xl border border-white/10 bg-[#0B162C] p-1.5 lg:self-auto">
              <button
                type="button"
                onClick={() => setPaymentMode('bank')}
                className={`min-h-[40px] rounded-lg px-4 py-2 font-stat text-xs font-bold whitespace-nowrap shrink-0 transition ${
                  paymentMode === 'bank'
                    ? 'bg-[#00E5FF] text-[#040B1A]'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Direct Bank Transfer (-LKR 1,500)
              </button>
              <button
                type="button"
                onClick={() => setPaymentMode('payhere')}
                className={`min-h-[40px] rounded-lg px-4 py-2 font-stat text-xs font-bold whitespace-nowrap shrink-0 transition ${
                  paymentMode === 'payhere'
                    ? 'bg-[#0066FF] text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                PayHere Online
              </button>
            </div>
          </div>

          {/* Interactive Calculator Summary Bar */}
          <div className="mt-8 rounded-2xl border border-[#00E5FF]/30 bg-[#0B162C]/90 p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="font-stat text-xs font-bold text-[#00E5FF]">
                  Selected Plan Calculator
                </p>
                <h3 className="mt-1 font-[Plus_Jakarta_Sans] text-xl font-bold text-white">
                  {selectedPlan.name}
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  {paymentMode === 'bank'
                    ? selectedPlan.scheduleSummaryBank
                    : selectedPlan.scheduleSummaryPayhere}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-4 lg:col-span-5 lg:border-y-0 lg:border-x lg:px-6 lg:py-0">
                <div>
                  <p className="text-xs text-[#94A3B8]">Net Total</p>
                  <p className="font-stat text-lg font-bold text-white sm:text-xl">
                    {formatLkr(totalPlanCost)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#94A3B8]">
                    {payDepositOnly ? 'Seat Deposit Now' : 'Due Today'}
                  </p>
                  <p className="font-stat text-lg font-bold text-[#00E5FF] sm:text-xl">
                    {formatLkr(amountDueNow)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#94A3B8]">Balance Later</p>
                  <p className="font-stat text-lg font-bold text-white sm:text-xl">
                    {formatLkr(remainingAfterToday)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 lg:col-span-2">
                <button
                  type="button"
                  onClick={() => setPayDepositOnly((prev) => !prev)}
                  className="min-h-[40px] rounded-lg border border-white/15 bg-[#040B1A] px-3 py-2 font-stat text-xs font-bold text-white transition hover:border-[#00E5FF]"
                >
                  {payDepositOnly ? 'Mode: LKR 10K Deposit' : 'Mode: Full 1st Payment'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="min-h-[40px] rounded-lg bg-[#0066FF] px-3 py-2 font-[Plus_Jakarta_Sans] text-xs font-bold text-white transition hover:bg-[#1a75ff]"
                >
                  Lock This Rate →
                </button>
              </div>
            </div>
          </div>

          {/* All 6 Pricing Cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TUITION_PLANS.map((plan) => {
              const discount =
                paymentMode === 'bank' && plan.bankDiscountEligible ? 1500 : 0;
              const displayedPrice = plan.basePriceLkr - discount;
              const isSelected = selectedPlanId === plan.id;

              return (
                <div
                  key={plan.id}
                  className={`glass-surface flex flex-col justify-between rounded-2xl p-6 transition ${
                    isSelected
                      ? 'cyan-ring border-[#00E5FF]'
                      : plan.featured
                        ? 'border-[#0066FF]/50'
                        : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-stat">
                      <span className="font-bold text-[#00E5FF]">{plan.badge}</span>
                      {discount > 0 && (
                        <span className="text-emerald-400 font-bold">
                          -LKR 1,500 Bank Discount
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-[Plus_Jakarta_Sans] text-xl font-bold text-white">
                      {plan.name}
                    </h3>

                    <div className="mt-3 flex items-baseline gap-2.5">
                      <span className="font-stat text-3xl font-bold text-white">
                        {formatLkr(displayedPrice)}
                      </span>
                      {discount > 0 && (
                        <span className="font-stat text-sm text-[#94A3B8] line-through">
                          {formatLkr(plan.basePriceLkr)}
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 text-xs text-[#94A3B8]">
                      {paymentMode === 'bank'
                        ? plan.scheduleSummaryBank
                        : plan.scheduleSummaryPayhere}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm text-slate-200">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan, true)}
                    className={`mt-6 min-h-[44px] w-full rounded-xl px-4 py-3 font-[Plus_Jakarta_Sans] text-sm font-bold whitespace-nowrap transition ${
                      isSelected
                        ? 'bg-[#00E5FF] text-[#040B1A]'
                        : 'bg-[#0066FF] text-white hover:bg-[#1a75ff]'
                    }`}
                  >
                    {isSelected ? 'Selected — Proceed to Checkout' : `Select ${plan.name}`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BATCH 01 SEAT RESERVATION CHECKOUT */}
      <section id="enroll" className="border-t border-white/10 bg-[#081226]/70 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-stat text-xs font-bold text-[#00E5FF]">
              Batch 01 Seat Reservation Checkout · Tally.so &amp; PayHere Ready
            </p>
            <h2 className="mt-2 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl">
              Lock In Your Batch 01 Seat
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
              Reserve your seat today with a{' '}
              <strong className="text-white">LKR 10,000 deposit</strong> (deducted from your first
              installment) or pay your first installment directly.
            </p>
          </div>

          <form
            onSubmit={handleCheckoutSubmit}
            noValidate
            className="glass-surface cyan-ring mt-10 space-y-6 rounded-2xl p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="acad-fullName"
                  className="mb-2 block font-stat text-xs font-bold text-slate-200"
                >
                  Full Name *
                </label>
                <input
                  id="acad-fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Kasun Perera"
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="acad-whatsapp"
                  className="mb-2 block font-stat text-xs font-bold text-slate-200"
                >
                  WhatsApp Number (+94) *
                </label>
                <input
                  id="acad-whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+94 77 123 4567"
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="acad-email"
                  className="mb-2 block font-stat text-xs font-bold text-slate-200"
                >
                  Email Address *
                </label>
                <input
                  id="acad-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="kasun@example.com"
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="acad-track"
                  className="mb-2 block font-stat text-xs font-bold text-slate-200"
                >
                  Course Track *
                </label>
                <select
                  id="acad-track"
                  value={programTrack}
                  onChange={(e) => setProgramTrack(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white focus:border-[#00E5FF] focus:outline-none"
                >
                  {PROGRAM_TRACK_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tuition Plan + Deposit Option */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="acad-plan"
                  className="mb-2 block font-stat text-xs font-bold text-slate-200"
                >
                  Tuition Plan *
                </label>
                <select
                  id="acad-plan"
                  value={selectedPlanId}
                  onChange={(e) => setSelectedPlanId(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white focus:border-[#00E5FF] focus:outline-none"
                >
                  {TUITION_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} ({formatLkr(plan.basePriceLkr)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col justify-end">
                <label className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border border-white/15 bg-[#040B1A] px-4 py-3 text-sm text-white">
                  <input
                    type="checkbox"
                    checked={payDepositOnly}
                    onChange={(e) => setPayDepositOnly(e.target.checked)}
                    className="h-4 w-4 accent-[#00E5FF]"
                  />
                  <span>
                    Pay <strong className="font-stat text-[#00E5FF]">LKR 10,000</strong> Seat
                    Reservation Deposit Today
                  </span>
                </label>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div>
              <span className="mb-3 block font-stat text-xs font-bold text-slate-200">
                Payment Method *
              </span>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPaymentMode('bank')}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                    paymentMode === 'bank'
                      ? 'border-[#00E5FF] bg-[#040B1A]'
                      : 'border-white/15 bg-[#040B1A]/60 hover:border-white/30'
                  }`}
                >
                  <Landmark
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      paymentMode === 'bank' ? 'text-[#00E5FF]' : 'text-[#94A3B8]'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-[Plus_Jakarta_Sans] text-sm font-bold text-white">
                      Direct Bank Transfer
                    </p>
                    <p className="mt-0.5 font-stat text-xs text-emerald-400">
                      Instant LKR 1,500 discount · 0% gateway fee
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMode('payhere')}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                    paymentMode === 'payhere'
                      ? 'border-[#0066FF] bg-[#040B1A]'
                      : 'border-white/15 bg-[#040B1A]/60 hover:border-white/30'
                  }`}
                >
                  <CreditCard
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      paymentMode === 'payhere' ? 'text-[#00E5FF]' : 'text-[#94A3B8]'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-[Plus_Jakarta_Sans] text-sm font-bold text-white">
                      PayHere Online Checkout
                    </p>
                    <p className="mt-0.5 font-stat text-xs text-[#94A3B8]">
                      Visa, Mastercard, HelaPay, FriMi &amp; eZ Cash
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Dynamic Payment Box */}
            {paymentMode === 'bank' ? (
              <div className="space-y-4 rounded-xl border border-white/10 bg-[#040B1A] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-stat text-xs">
                  <span className="font-bold text-[#00E5FF]">
                    Sampath Bank PLC · Corporate Account
                  </span>
                  <span className="text-white">ElevateX Holdings (Pvt) Ltd</span>
                </div>
                <p className="text-xs leading-relaxed text-[#94A3B8]">
                  Transfer{' '}
                  <strong className="font-stat text-white">{formatLkr(amountDueNow)}</strong> and
                  attach your bank slip screenshot or PDF receipt below for immediate cohort
                  verification.
                </p>

                <div>
                  <label
                    htmlFor="acad-slip"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-white/15 bg-[#0B162C] px-4 py-2.5 text-xs font-bold text-white transition hover:border-[#00E5FF]"
                  >
                    <Upload className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                    <span>
                      {slipFile ? 'Replace Transfer Slip' : 'Upload Bank Transfer Slip (Optional)'}
                    </span>
                  </label>
                  <input
                    id="acad-slip"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="sr-only"
                  />

                  {slipFile && (
                    <div className="mt-3 flex items-center gap-4 rounded-xl border border-white/10 bg-[#0B162C] p-3">
                      {slipPreviewUrl ? (
                        <img
                          src={slipPreviewUrl}
                          alt="Uploaded bank transfer receipt preview"
                          className="h-14 w-14 rounded-lg object-cover border border-white/10"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#040B1A] text-[#00E5FF]">
                          <FileText className="h-6 w-6" aria-hidden="true" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-white">{slipFile.name}</p>
                        <p className="font-stat text-[11px] text-emerald-400">
                          {(slipFile.size / 1024).toFixed(1)} KB · Ready for verification
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="Remove uploaded slip"
                        onClick={() => {
                          setSlipFile(null);
                          if (slipPreviewUrl) {
                            URL.revokeObjectURL(slipPreviewUrl);
                            setSlipPreviewUrl(null);
                          }
                        }}
                        className="p-2 text-[#94A3B8] hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-[#0066FF]/40 bg-[#040B1A] p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#00E5FF]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-[Plus_Jakarta_Sans] text-sm font-bold text-white">
                      PayHere Secure Checkout Trigger ({formatLkr(amountDueNow)})
                    </p>
                    <p className="text-xs leading-relaxed text-[#94A3B8]">
                      Submitting prepares your encrypted PayHere checkout session supporting Visa,
                      Mastercard, HelaPay, FriMi, Genie, and eZ Cash.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Terms & Submit */}
            <label className="flex cursor-pointer items-start gap-3 text-xs sm:text-sm text-[#94A3B8]">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#00E5FF]"
              />
              <span>
                I agree to the ElevateX Academy terms (80% weekend lab participation for
                certification; full deposit refund available up to 7 days before Batch 01 launch).
              </span>
            </label>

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
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#0066FF] px-6 py-4 font-[Plus_Jakarta_Sans] text-base font-extrabold text-white royal-glow transition hover:bg-[#1a75ff] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
            >
              <span>
                {isSubmitting
                  ? 'Logging Reservation...'
                  : paymentMode === 'payhere'
                    ? `Reserve Seat & Launch PayHere (${formatLkr(amountDueNow)})`
                    : `Complete Batch 01 Reservation (${formatLkr(amountDueNow)})`}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      {/* CONFIRMATION MODAL */}
      {confirmation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="glass-surface cyan-ring w-full max-w-md space-y-5 rounded-2xl p-6 text-center sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/20 text-emerald-400">
              <Check className="h-6 w-6" aria-hidden="true" />
            </div>

            <div>
              <p className="font-stat text-xs font-bold text-[#00E5FF]">Reservation Confirmed</p>
              <h3
                id="reservation-modal-title"
                className="mt-1 font-[Plus_Jakarta_Sans] text-2xl font-extrabold text-white"
              >
                Batch 01 Seat Reserved
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-[#94A3B8]">
              Thank you, <strong className="text-white">{confirmation.name}</strong>. Your
              enrollment for <strong className="text-[#00E5FF]">{confirmation.track}</strong> (
              {confirmation.planName}) is logged at{' '}
              <strong className="font-stat text-white">{formatLkr(confirmation.dueNow)}</strong>{' '}
              due now.
            </p>

            <div className="rounded-xl border border-white/10 bg-[#040B1A] p-3 font-stat text-xs text-[#00E5FF]">
              Reference ID: <span className="font-bold text-white">{confirmation.refId}</span>
            </div>

            {confirmation.payherePayload && (
              <div className="rounded-xl border border-[#0066FF]/40 bg-[#040B1A] p-3 text-left text-xs text-[#94A3B8]">
                <p className="font-stat font-bold text-white">PayHere Gateway Session Prepared</p>
                <p className="mt-1">
                  Order <span className="text-[#00E5FF]">{confirmation.payherePayload.order_id}</span>{' '}
                  · Amount{' '}
                  <span className="text-white">
                    LKR {confirmation.payherePayload.amount}
                  </span>
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href={buildWhatsAppUrl(
                  `Hi ElevateX Admissions! I just reserved my Batch 01 seat.\nRef: ${confirmation.refId}\nName: ${confirmation.name}\nTrack: ${confirmation.track}\nPlan: ${confirmation.planName}\nDue Now: ${formatLkr(confirmation.dueNow)}`,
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
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-emerald-500 px-4 py-3 font-[Plus_Jakarta_Sans] text-sm font-bold text-[#040B1A] transition hover:bg-emerald-400"
              >
                Send Instant WhatsApp Confirmation
              </a>

              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#040B1A] px-4 py-2.5 font-[Plus_Jakarta_Sans] text-xs font-bold text-[#94A3B8] transition hover:text-white"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
