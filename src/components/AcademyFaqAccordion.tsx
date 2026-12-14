import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { buildWhatsAppUrl } from '../lib/integrations';
import { Reveal } from './MotionPrimitives';

type FaqCategory = 'all' | 'admissions' | 'guarantees' | 'payments';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
}

const FAQ_CATEGORIES: { key: FaqCategory; label: string }[] = [
  { key: 'all', label: 'All Questions' },
  { key: 'admissions', label: 'Admissions' },
  { key: 'guarantees', label: 'Guarantees & Outcomes' },
  { key: 'payments', label: 'Payment Plans' },
];

const ACADEMY_FAQS: FaqItem[] = [
  {
    id: 'faq-batch-cap',
    category: 'admissions',
    categoryLabel: 'Admissions',
    question: 'How many seats are available in Batch 01 and who should apply?',
    answer:
      "Founder's Batch 01 is strictly capped at 20 seats so mentors can review every student's live Meta, Google, and GA4 setups. Students, career switchers, fresh graduates, and SME marketing staff looking for practical campaign skills can apply without prior ad-account experience.",
  },
  {
    id: 'faq-schedule-language',
    category: 'admissions',
    categoryLabel: 'Admissions',
    question: 'What is the weekly schedule and are classes taught in English or Singlish?',
    answer:
      'Live labs run on weekends alongside weekly campaign debugging clinics, making the 12-week Diploma manageable alongside university or full-time work. Sessions are delivered in clear, practical English with bilingual Singlish explanations whenever needed.',
  },
  {
    id: 'faq-no-exams',
    category: 'admissions',
    categoryLabel: 'Admissions',
    question: 'Why are there 0% written exams and how am I evaluated instead?',
    answer:
      'Instead of memorizing textbook definitions, you launch real campaigns during Weeks 5–9 using Academy-funded ad spend (LKR 6,000–8,000), build automated Looker Studio dashboards, and complete a Week 12 Capstone inside a 3-person Agency Pod. Graduates leave with a verified Notion portfolio.',
  },
  {
    id: 'faq-deposit-refund',
    category: 'guarantees',
    categoryLabel: 'Guarantees & Outcomes',
    question: 'Is the LKR 10,000 seat reservation deposit refundable?',
    answer:
      'Yes. Your LKR 10,000 seat deposit is 100% refundable up to 7 days before Batch 01 launches if your plans change. When you proceed with enrollment, the full deposit is deducted directly from your first tuition payment.',
  },
  {
    id: 'faq-pod-placement',
    category: 'guarantees',
    categoryLabel: 'Guarantees & Outcomes',
    question: 'How does the transition into paid Agency Pods and IT hiring work?',
    answer:
      'Students who maintain 80% weekend lab participation and complete their live campaign deliverables qualify for paid 3-person Agency Pod internships (Creative Strategist, Media Buyer, Tracking & Funnel Engineer) or direct candidate matching with Sri Lankan IT firms and global remote teams.',
  },
  {
    id: 'faq-live-budget',
    category: 'guarantees',
    categoryLabel: 'Guarantees & Outcomes',
    question: 'Do I have to pay extra out-of-pocket for live ad testing budgets?',
    answer:
      'No. Every 12-Week Diploma seat includes up to LKR 8,000 in Academy-funded live ad spend unlocked during the campaign execution modules, so you practice media buying with zero personal ad-spend risk.',
  },
  {
    id: 'faq-installments',
    category: 'payments',
    categoryLabel: 'Payment Plans',
    question: 'How do the 2-Installment and 3-Month Easy payment plans work?',
    answer:
      'You can lock your seat with an LKR 10,000 deposit today or choose a split schedule: the 2-Installment Plan (LKR 58,000 total: LKR 30,000 at registration + LKR 28,000 at Week 5) or the 3-Month Easy Plan (LKR 60,000 total: LKR 22,000 at registration + LKR 19,000 at Week 5 + LKR 19,000 at Week 9).',
  },
  {
    id: 'faq-bank-discount',
    category: 'payments',
    categoryLabel: 'Payment Plans',
    question: 'How do I claim the LKR 1,500 Direct Bank Transfer discount?',
    answer:
      'Select Direct Bank Transfer in the tuition toggle or checkout form to receive an instant LKR 1,500 reduction (for example, LKR 43,500 instead of LKR 45,000 on Early-Bird) with 0% gateway fees. Simply transfer to ElevateX Holdings (Pvt) Ltd (Sampath Bank PLC) and upload your slip or share it on WhatsApp.',
  },
  {
    id: 'faq-payhere-corporate',
    category: 'payments',
    categoryLabel: 'Payment Plans',
    question: 'Can I pay online by card or sponsor company employees via corporate invoice?',
    answer:
      'Yes. PayHere Online supports Visa, Mastercard, HelaPay, FriMi, Genie, and eZ Cash. Companies sponsoring staff for the 8-Week B2B Work & Learn track (LKR 45,000/seat, or LKR 40,000/seat for 2+ staff) receive formal corporate invoices and tax receipts.',
  },
];

export const AcademyFaqAccordion: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(ACADEMY_FAQS[0].id);

  const visibleFaqs =
    activeCategory === 'all'
      ? ACADEMY_FAQS
      : ACADEMY_FAQS.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (nextCategory: FaqCategory) => {
    setActiveCategory(nextCategory);
    const nextList =
      nextCategory === 'all'
        ? ACADEMY_FAQS
        : ACADEMY_FAQS.filter((item) => item.category === nextCategory);
    setOpenFaqId(nextList[0]?.id ?? null);
  };

  const toggleItem = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-label="Batch 01 admissions, guarantees, and payment plans FAQ"
      className="border-t border-white/80 bg-white/25 py-20 backdrop-blur-[2px] lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-6">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-stat text-xs font-bold tracking-wide text-[#2B7FFF]">
              Batch 01 Admissions FAQ
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold text-[#181A2A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Common Questions <span className="text-[#FF7A1A]">Answered</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Clear details on admissions eligibility, refund guarantees, live ad budgets, and
              installment options.
            </p>
          </div>
        </Reveal>

        <div
          role="group"
          aria-label="Filter FAQ by topic"
          className="glass-surface mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-xl p-1.5"
        >
          {FAQ_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => handleCategoryChange(cat.key)}
                className={`min-h-[38px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition ${
                  isActive
                    ? 'btn-glass-orange text-white'
                    : 'text-[#475569] hover:text-[#181A2A]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 space-y-4">
          {visibleFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            const panelId = `faq-panel-${faq.id}`;

            return (
              <div
                key={faq.id}
                className={`glass-surface rounded-2xl transition ${
                  isOpen ? 'border-[#FF7A1A]/50' : 'hover:border-white'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(faq.id)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left sm:p-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
                >
                  <div className="space-y-1">
                    <span className="font-stat text-xs font-semibold text-[#2B7FFF]">
                      {faq.categoryLabel}
                    </span>
                    <h3 className="text-base font-bold text-[#181A2A] sm:text-lg">
                      {faq.question}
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
                      className="border-t border-white/75 px-6 pb-6 pt-4 sm:px-7 sm:pb-7"
                    >
                      <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="glass-ice mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-lg font-bold text-[#181A2A]">
              Still have questions about Batch 01?
            </h3>
            <p className="mt-1 text-sm text-[#475569]">
              Message our admissions desk on WhatsApp or lock your seat now.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl(
                'Hi ElevateX Admissions! I have a question about Batch 01 admissions, payment plans, or the syllabus.',
                '/academy'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('WhatsApp_Click', { source: 'academy_faq' })}
              className="btn-glass-secondary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-[#2B7FFF] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 text-[#2B7FFF]" aria-hidden="true" />
              <span>Ask on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() =>
                document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="btn-glass-orange inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white whitespace-nowrap"
            >
              <span>Reserve Seat</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
