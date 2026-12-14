export type RoutePath = '/' | '/academy' | '/digital' | '/talent' | '/advisory';

export interface FlywheelStage {
  id: string;
  step: string;
  title: string;
  route: RoutePath;
  subbrand: string;
  summary: string;
  inputLabel: string;
  outputLabel: string;
  metric: string;
}

export const FLYWHEEL_STAGES: FlywheelStage[] = [
  {
    id: 'academy',
    step: '01',
    title: 'Academy Training Labs',
    route: '/academy',
    subbrand: 'academy.elevatex.lk',
    summary:
      'Students execute live Meta, Google, and TikTok campaigns using Academy-funded ad budgets instead of writing theoretical exams.',
    inputLabel: '12-Week Live Budget Labs',
    outputLabel: 'Verified Campaign Portfolios',
    metric: 'LKR 8,000 Live Spend / Student',
  },
  {
    id: 'digital',
    step: '02',
    title: 'Paid 3-Person Agency Pods',
    route: '/digital',
    subbrand: 'digital.elevatex.lk',
    summary:
      'Top graduates pair up into supervised Creative, Media Buying, and Tracking pods to deliver ROI campaigns for Sri Lankan SMEs and global brands.',
    inputLabel: 'Creative + Ads + GA4 Pods',
    outputLabel: 'Measurable Client Pipeline',
    metric: 'Paid Internships on Graduation',
  },
  {
    id: 'talent',
    step: '03',
    title: 'IT Talent & Global Growth Pods',
    route: '/talent',
    subbrand: 'talent.elevatex.lk',
    summary:
      'Proven pod operators transition into direct full-time roles at Sri Lankan IT companies or dedicated USD remote growth pods for overseas founders.',
    inputLabel: '48-Hour Vetted Matching',
    outputLabel: '50%–65% Overseas Cost Savings',
    metric: 'Zero-Cost Tool Upskilling',
  },
  {
    id: 'advisory',
    step: '04',
    title: 'Fractional CMO Advisory',
    route: '/advisory',
    subbrand: 'advisory.elevatex.lk',
    summary:
      'Senior growth strategists guide corporate sponsors, high-growth startups, and pod operations—feeding real briefs back into the Academy.',
    inputLabel: 'Board-Level Growth Strategy',
    outputLabel: 'Sponsor Tracks & Pod Briefs',
    metric: 'LKR 45K–75K/mo Retainers',
  },
];

export interface PillarCardData {
  index: string;
  route: RoutePath;
  domain: string;
  title: string;
  audience: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
}

export const PILLAR_CARDS: PillarCardData[] = [
  {
    index: '01',
    route: '/academy',
    domain: 'academy.elevatex.lk',
    title: 'ElevateX Academy',
    audience: 'Students, Career Switchers & SME Teams',
    description:
      '12-week AI-first performance marketing diploma, 4-week specialist bootcamps, and 8-week B2B corporate sponsorship tracks with zero written exams.',
    highlights: ['LKR 6K–8K live ad budget included', 'Bilingual English & Singlish labs', 'Direct paid pod transition'],
    ctaLabel: 'Explore Academy',
  },
  {
    index: '02',
    route: '/digital',
    domain: 'digital.elevatex.lk',
    title: 'ElevateX Digital Agency',
    audience: 'Sri Lankan SMEs & Global D2C / SaaS Brands',
    description:
      'ROI-engineered paid acquisition, AI creative velocity, conversion tracking, and automated Looker Studio reporting built to scale pipeline.',
    highlights: ['Local LKR & Global USD tiers', '3-minute Loom video ad audits', 'Meta CAPI, PMax & CRO funnels'],
    ctaLabel: 'View Agency Packages',
  },
  {
    index: '03',
    route: '/talent',
    domain: 'talent.elevatex.lk',
    title: 'ElevateX Talent & Pods',
    audience: 'IT Firms & Overseas Founders',
    description:
      'Hire pre-vetted, AI-trained performance marketers in 48 hours via direct placement, staff augmentation, or supervised USD Remote Growth Pods.',
    highlights: ['Full-stack pods from $950/mo', 'Senior strategist QA included', 'Zero-cost AI & MarTech upskilling'],
    ctaLabel: 'Hire Growth Talent',
  },
  {
    index: '04',
    route: '/advisory',
    domain: 'advisory.elevatex.lk',
    title: 'ElevateX Advisory',
    audience: 'Scaling Founders & Corporate Leadership',
    description:
      'Fractional CMO oversight, funnel teardowns, media-buying governance, and quarterly revenue roadmaps without full-time executive overhead.',
    highlights: ['LKR 45K–75K/mo senior retainers', 'Weekly growth sprint reviews', 'Direct Cal.com discovery calls'],
    ctaLabel: 'Book CMO Discovery',
  },
];

export interface CurriculumModule {
  badge: string;
  title: string;
  duration: string;
  topics: string;
  deliverable: string;
  tools: string[];
}

export type TrackKey = 'diploma' | 'bootcamps' | 'b2b';

export const CURRICULUM_TRACKS: Record<
  TrackKey,
  {
    label: string;
    subtitle: string;
    modules: CurriculumModule[];
  }
> = {
  diploma: {
    label: '12-Week Flagship Diploma',
    subtitle: 'AI-First Performance Marketing · 7 Modules · Academy-Funded Ad Spend',
    modules: [
      {
        badge: 'Module 01',
        duration: 'Weeks 1–2',
        title: 'Foundations of Modern Growth & Offer Engineering',
        topics:
          'TOFU/MOFU/BOFU funnel architecture, customer avatar mapping, why boosting posts fails versus objective media buying, irresistible lead magnets, and high-converting mobile landing pages.',
        deliverable: 'Customer avatar blueprint + live mobile-first conversion landing page.',
        tools: ['Framer / Carrd', 'Funnel Mapping', 'Offer Matrix'],
      },
      {
        badge: 'Module 02',
        duration: 'Weeks 3–4',
        title: 'AI Creative Studio & Viral Content Production',
        topics:
          'Direct-response ad copywriting (PAS, AIDA, Hook-Story-Offer) in English and Singlish using LLMs, AI static ad generation, and high-retention vertical Reels/TikTok editing in CapCut.',
        deliverable: '6 AI static ad variations + 3 short-form vertical video ads ready for split testing.',
        tools: ['ChatGPT / Claude', 'Midjourney / Flux', 'CapCut Pro'],
      },
      {
        badge: 'Module 03',
        duration: 'Weeks 5–7',
        title: 'Meta Ads Mastery — Facebook & Instagram (Live Budget Lab)',
        topics:
          'Business Manager security, Domain Verification, Meta Pixel and Conversions API (CAPI) setup, Advantage+ vs. manual CBO/ABO campaign structures, and launching live campaigns using Academy funds.',
        deliverable: 'Live Meta Lead Gen or Sales campaign with a documented 7-day optimization log.',
        tools: ['Meta Ads Manager', 'Meta CAPI', 'Academy Ad Budget'],
      },
      {
        badge: 'Module 04',
        duration: 'Weeks 8–9',
        title: 'Google Ads & High-Intent Search Capture',
        topics:
          'Commercial keyword research, match types, negative keyword hygiene, Quality Score, Responsive Search Ads (RSAs), Performance Max (PMax), YouTube lead ads, and Google Business Profile local SEO.',
        deliverable: 'Complete Google Search + Retargeting campaign build with verified conversion actions.',
        tools: ['Google Ads', 'Keyword Planner', 'Performance Max'],
      },
      {
        badge: 'Module 05',
        duration: 'Week 10',
        title: 'TikTok Ads, LinkedIn B2B & Omnichannel Retargeting',
        topics:
          'Spark Ads and creative velocity on TikTok Ads Manager, LinkedIn Ads account-based targeting for B2B SaaS and IT firms, and multi-channel retargeting ladders.',
        deliverable: 'B2B LinkedIn campaign architecture or TikTok Spark Ad creative testing brief.',
        tools: ['TikTok Ads Manager', 'LinkedIn Campaign Manager'],
      },
      {
        badge: 'Module 06',
        duration: 'Week 11',
        title: 'Analytics, Attribution & Live Client Reporting',
        topics:
          'Installing Google Tag Manager (GTM), firing custom button, form, and purchase events in GA4, UTM naming governance, and building automated live Looker Studio client dashboards.',
        deliverable: 'Live, shareable Looker Studio dashboard connected to active campaign metrics.',
        tools: ['Google Tag Manager', 'GA4', 'Looker Studio'],
      },
      {
        badge: 'Module 07',
        duration: 'Week 12',
        title: 'Capstone Pod Project, Freelancing & Career Launch',
        topics:
          'Collaborating inside a 3-person Agency Pod to audit a real Sri Lankan SME or international brand, recording a 3-minute Loom video audit, pitching a 30-day growth proposal, and finalizing your portfolio.',
        deliverable: 'Verified Notion Portfolio + 3-minute client Loom audit + ElevateX Pod placement review.',
        tools: ['Notion Portfolio', 'Loom', 'Agency Pod Brief'],
      },
    ],
  },
  bootcamps: {
    label: '4-Week Intensive Bootcamps',
    subtitle: '3 Focused Specialist Tracks · Fast-Track Execution',
    modules: [
      {
        badge: 'Bootcamp A',
        duration: '4 Weeks',
        title: 'Meta & TikTok Paid Acquisition Specialist',
        topics:
          'Week 1: BM security, Pixel + CAPI event deduplication & testing matrices. Week 2: AI UGC scripting & 3-second hook testing. Week 3: Live budget CBO scaling & bid caps. Week 4: Automated ROAS optimization playbooks.',
        deliverable: 'Live scaled Meta/TikTok ad account + creative testing matrix.',
        tools: ['Meta CAPI', 'TikTok Ads', 'CapCut'],
      },
      {
        badge: 'Bootcamp B',
        duration: '4 Weeks',
        title: 'Google Ads, Technical SEO & GEO',
        topics:
          'Week 1: Search intent mapping & RSAs. Week 2: Performance Max & YouTube conversion funnels. Week 3: Technical SEO audits, Core Web Vitals & Schema. Week 4: Generative Engine Optimization (GEO) for ChatGPT, Gemini & Perplexity.',
        deliverable: 'Technical SEO/GEO audit + live Google Search/PMax campaign.',
        tools: ['Google Ads', 'Search Console', 'GEO Frameworks'],
      },
      {
        badge: 'Bootcamp C',
        duration: '4 Weeks',
        title: 'Conversion Tracking, GA4 & Marketing Automation',
        topics:
          'Week 1: GTM containers, triggers & server-side tagging foundations. Week 2: GA4 custom events & UTM governance. Week 3: Executive Looker Studio dashboards. Week 4: HubSpot, Brevo & WhatsApp/Zapier lead nurture flows.',
        deliverable: 'End-to-end automated CRM lead pipeline + live Looker Studio dashboard.',
        tools: ['GTM', 'GA4', 'Looker Studio', 'Zapier / HubSpot'],
      },
    ],
  },
  b2b: {
    label: '8-Week B2B Work & Learn',
    subtitle: 'Corporate Sponsorship Track · Train Staff on Live Company Campaigns',
    modules: [
      {
        badge: 'Phase 01',
        duration: 'Weeks 1–2',
        title: 'Sponsoring Company Growth & Funnel Audit',
        topics:
          'Auditing the sponsoring SME or enterprise team\'s existing social channels, ad account history, conversion leaks, offer positioning, and competitor ad libraries.',
        deliverable: 'Full company digital growth audit & 60-day execution roadmap.',
        tools: ['Meta Ad Library', 'Funnel Audit Sheet'],
      },
      {
        badge: 'Phase 02',
        duration: 'Weeks 3–4',
        title: 'Brand AI Creative Kit & Tracking Infrastructure',
        topics:
          'Building repeatable AI creative templates aligned to company brand guidelines, alongside verified Meta Pixel, Conversions API, GTM, and GA4 conversion tracking.',
        deliverable: 'Verified Pixel/GA4 tracking + branded AI ad creative kit.',
        tools: ['GTM / GA4', 'Meta CAPI', 'Brand AI Prompts'],
      },
      {
        badge: 'Phase 03',
        duration: 'Weeks 5–8',
        title: 'Live Campaign Execution & Internal SOP Handover',
        topics:
          'Launching, split-testing, and optimizing the company\'s live lead-generation or e-commerce campaigns under senior ElevateX mentor supervision, ending with a documented SOP manual.',
        deliverable: 'Live company Looker Studio dashboard + internal marketing SOP playbook.',
        tools: ['Live Ad Account', 'Looker Studio', 'Notion SOP'],
      },
    ],
  },
};

export interface TuitionPlan {
  id: string;
  name: string;
  badge: string;
  basePriceLkr: number;
  bankDiscountEligible: boolean;
  featured?: boolean;
  category: 'diploma' | 'bootcamp' | 'corporate';
  checkoutValue: string;
  scheduleSummaryPayhere: string;
  scheduleSummaryBank: string;
  installments: { label: string; payhere: number; bank: number }[];
  features: string[];
}

export const TUITION_PLANS: TuitionPlan[] = [
  {
    id: 'early-bird',
    name: "Founder's Batch Early-Bird",
    badge: 'First 20 Seats',
    basePriceLkr: 45000,
    bankDiscountEligible: true,
    featured: true,
    category: 'diploma',
    checkoutValue: "Founder's Early-Bird (LKR 45,000)",
    scheduleSummaryPayhere: '100% upfront before Week 1 · Save LKR 10,000',
    scheduleSummaryBank: 'Includes LKR 1,500 Bank Transfer discount (Base LKR 45,000)',
    installments: [{ label: 'Full Upfront Tuition', payhere: 45000, bank: 43500 }],
    features: [
      'LKR 8,000 Academy-funded live ad budget',
      'All 7 Diploma modules & live weekend labs',
      'Priority Paid Agency Pod interview track',
      'Verified Notion portfolio & certification',
    ],
  },
  {
    id: 'standard',
    name: 'Standard Full Payment',
    badge: 'One-Time',
    basePriceLkr: 55000,
    bankDiscountEligible: true,
    category: 'diploma',
    checkoutValue: 'Standard Full Payment (LKR 55,000)',
    scheduleSummaryPayhere: 'Single upfront enrollment payment',
    scheduleSummaryBank: 'Includes LKR 1,500 Bank Transfer discount (Base LKR 55,000)',
    installments: [{ label: 'Full Upfront Tuition', payhere: 55000, bank: 53500 }],
    features: [
      'LKR 8,000 Academy-funded live ad budget',
      'All 7 Diploma modules & live Q&A clinics',
      'Meta, Google, TikTok & GA4 lab reviews',
      'Verified Notion portfolio & certification',
    ],
  },
  {
    id: 'split-2',
    name: '2-Installment Plan',
    badge: '2 Splits',
    basePriceLkr: 58000,
    bankDiscountEligible: true,
    category: 'diploma',
    checkoutValue: '2-Installment Plan (LKR 58,000)',
    scheduleSummaryPayhere: 'LKR 30,000 Registration + LKR 28,000 at Week 5',
    scheduleSummaryBank: 'LKR 28,500 Registration + LKR 28,000 at Week 5',
    installments: [
      { label: 'Installment 1 (Registration)', payhere: 30000, bank: 28500 },
      { label: 'Installment 2 (Week 5)', payhere: 28000, bank: 28000 },
    ],
    features: [
      'Split tuition across 2 monthly paychecks',
      'LKR 10,000 deposit locks seat immediately',
      'Live Ad Budget unlocked at Week 5',
      'Full Pod & Talent placement access',
    ],
  },
  {
    id: 'split-3',
    name: '3-Month Easy Plan',
    badge: 'Student Easy',
    basePriceLkr: 60000,
    bankDiscountEligible: true,
    category: 'diploma',
    checkoutValue: '3-Month Easy Plan (LKR 60,000)',
    scheduleSummaryPayhere: 'LKR 22,000 Reg + LKR 19,000 Wk 5 + LKR 19,000 Wk 9',
    scheduleSummaryBank: 'LKR 20,500 Reg + LKR 19,000 Wk 5 + LKR 19,000 Wk 9',
    installments: [
      { label: 'Month 1 (Registration)', payhere: 22000, bank: 20500 },
      { label: 'Month 2 (Week 5)', payhere: 19000, bank: 19000 },
      { label: 'Month 3 (Week 9)', payhere: 19000, bank: 19000 },
    ],
    features: [
      'Lowest upfront barrier for uni students',
      'LKR 10,000 deposit locks seat immediately',
      'Live Ad Budget unlocked at Week 5',
      'Full Diploma certification & portfolio',
    ],
  },
  {
    id: 'bootcamp',
    name: '4-Week Bootcamps',
    badge: 'Track A / B / C',
    basePriceLkr: 25000,
    bankDiscountEligible: true,
    category: 'bootcamp',
    checkoutValue: '4-Week Bootcamp (LKR 25,000)',
    scheduleSummaryPayhere: 'LKR 25,000 full or LKR 15,000 + LKR 12,000 split',
    scheduleSummaryBank: 'LKR 23,500 via Bank Transfer (Save LKR 1,500)',
    installments: [{ label: '4-Week Specialist Tuition', payhere: 25000, bank: 23500 }],
    features: [
      'Choose Meta/TikTok, Google/GEO, or GA4/Automation',
      '4 intensive weekend live labs + critiques',
      'Production-ready live asset deliverable',
      'Credit toward Full Diploma upgrade',
    ],
  },
  {
    id: 'b2b-corporate',
    name: 'B2B Corporate Seat',
    badge: '8-Week Work & Learn',
    basePriceLkr: 45000,
    bankDiscountEligible: true,
    category: 'corporate',
    checkoutValue: 'B2B Corporate Seat (LKR 45,000)',
    scheduleSummaryPayhere: 'LKR 45,000 / staff (LKR 40,000 / seat for 2+ staff)',
    scheduleSummaryBank: 'LKR 43,500 / staff via Corporate Bank Transfer',
    installments: [{ label: 'Corporate Sponsorship Seat', payhere: 45000, bank: 43500 }],
    features: [
      'Employee trains directly on company ad account',
      'Includes company funnel audit & SOP manual',
      'Volume rate LKR 40,000/seat for 2+ staff',
      'Corporate invoice & tax receipt issued',
    ],
  },
];

export interface AgencyPackage {
  id: string;
  name: string;
  price: string;
  cadence: string;
  popular?: boolean;
  bestFor: string;
  deliverables: string[];
}

export const AGENCY_LOCAL_PACKAGES: AgencyPackage[] = [
  {
    id: 'lkr-launch',
    name: 'Launch & Lead Gen',
    price: 'LKR 35,000',
    cadence: '/mo',
    bestFor: 'Local SMEs & service businesses starting structured lead generation.',
    deliverables: [
      'Meta Ads management (2 core campaigns)',
      '6 custom AI-enhanced static creatives / mo',
      'Meta Pixel & WhatsApp lead routing setup',
      'Monthly ROI & CPL summary report',
    ],
  },
  {
    id: 'lkr-growth',
    name: 'Growth & Scale',
    price: 'LKR 65,000',
    cadence: '/mo',
    popular: true,
    bestFor: 'Growing Sri Lankan brands scaling multi-channel sales and inbound leads.',
    deliverables: [
      'Meta Ads + Google Search or TikTok Ads',
      '4 edited short-form Reels + 8 static creatives',
      'Conversions API (CAPI) + GA4 event tracking',
      'Live Looker Studio client dashboard',
    ],
  },
  {
    id: 'lkr-partner',
    name: 'Full-Stack Growth Partner',
    price: 'LKR 120,000+',
    cadence: '/mo',
    bestFor: 'Established SMEs & e-commerce stores needing end-to-end acquisition.',
    deliverables: [
      'Omnichannel ads (Meta, Google PMax, TikTok, LinkedIn)',
      'Landing page CRO & WhatsApp/CRM automation',
      'SEO content engine + weekly strategist syncs',
      'Dedicated 3-person Pod + Senior Strategist',
    ],
  },
];

export const AGENCY_USD_PACKAGES: AgencyPackage[] = [
  {
    id: 'usd-starter',
    name: 'Growth Starter',
    price: '$750',
    cadence: '/mo',
    bestFor: 'Seed startups & boutique D2C brands validating paid acquisition.',
    deliverables: [
      'Single-channel management (Meta or Google)',
      '8 AI-assisted direct-response creatives / mo',
      'GA4 + Pixel / CAPI conversion hygiene',
      'Bi-weekly Loom optimization breakdowns',
    ],
  },
  {
    id: 'usd-scale',
    name: 'Scale Engine',
    price: '$1,450',
    cadence: '/mo',
    popular: true,
    bestFor: 'Scaling B2B SaaS, e-commerce, and service brands seeking predictable ROAS.',
    deliverables: [
      'Multi-channel management (Meta + Google + TikTok)',
      '14 static & short-form video ad variations / mo',
      'Weekly creative hook testing & bid scaling',
      'Real-time Looker Studio attribution dashboard',
    ],
  },
  {
    id: 'usd-partner',
    name: 'Full-Stack Growth Partner',
    price: '$2,500+',
    cadence: '/mo',
    bestFor: 'High-velocity international teams needing full funnel, CRO & CMO oversight.',
    deliverables: [
      'Full-funnel Meta, Google PMax, LinkedIn & SEO/GEO',
      'Custom CRO landing pages & CRM nurture flows',
      'Weekly Fractional CMO growth sprints',
      'Dedicated ElevateX Senior Pod',
    ],
  },
];

export const AGENCY_USD_ADDONS = [
  {
    id: 'addon-tracking',
    title: 'Tracking Overhaul (GTM + GA4 + CAPI)',
    price: '$350',
    note: 'One-time audit & server/client event repair in 5 business days.',
  },
  {
    id: 'addon-funnel',
    title: 'Landing Page + Conversion Funnel',
    price: '$600',
    note: 'One-time mobile-first conversion page + copy + lead magnet flow.',
  },
  {
    id: 'addon-pilot',
    title: '30-Day Low-Risk Growth Pilot',
    price: '20%–25% Off',
    note: 'First-month pilot rate for international retainers to prove ROI velocity.',
  },
];

export interface TalentPodTier {
  id: string;
  name: string;
  price: string;
  cadence: string;
  featured?: boolean;
  commitment: string;
  composition: string;
  idealFor: string;
  features: string[];
}

export const TALENT_POD_TIERS: TalentPodTier[] = [
  {
    id: 'pod-parttime',
    name: 'Part-Time Pod',
    price: '$950',
    cadence: '/mo',
    commitment: '20 hrs / week · Senior QA included',
    composition: '1 Vetted AI-Trained Performance Marketer',
    idealFor: 'Founders who need consistent weekly campaign management, creative testing, and reporting.',
    features: [
      'Pre-vetted from top 15% of Academy graduates',
      'Weekly senior ElevateX strategist QA review',
      'Zero-cost continuous AI & MarTech tool upskilling',
      '48-hour matching & Slack/Asana onboarding',
    ],
  },
  {
    id: 'pod-fulltime',
    name: 'Full-Time Solo + Senior Backup',
    price: '$1,650',
    cadence: '/mo',
    featured: true,
    commitment: '40 hrs / week · Dedicated operator',
    composition: '1 Full-Time Growth Specialist + Senior Strategist Oversight',
    idealFor: 'Growing SaaS and D2C teams replacing $4,500+ US/UK junior marketing hires.',
    features: [
      'Full-time execution across Meta, Google, TikTok & GA4',
      'Senior Strategist escalation & monthly roadmap QA',
      'Zero-cost ongoing AI workflow & CAPI upskilling',
      'Free 14-day replacement guarantee',
    ],
  },
  {
    id: 'pod-fullstack',
    name: 'Full-Stack Pod',
    price: '$2,800',
    cadence: '/mo',
    commitment: 'Full-Time Marketer + Part-Time Creative + Senior Lead',
    composition: 'Complete 3-Function Remote Growth Department',
    idealFor: 'High-velocity brands scaling creative output, paid media, and CRO simultaneously.',
    features: [
      '40 hrs/wk Media Buyer + 20 hrs/wk Video/Design Creative',
      'Dedicated GTM/Looker Studio attribution setup',
      'Bi-weekly Fractional Growth Lead strategy sync',
      'Zero-cost tool & platform upskilling included',
    ],
  },
];

export const ADVISORY_RETAINERS = [
  {
    id: 'adv-growth',
    name: 'Growth Advisory Retainer',
    price: 'LKR 45,000',
    cadence: '/mo',
    scope: 'For founders with an internal junior marketer or agency needing senior direction.',
    deliverables: [
      'Bi-weekly 60-min CMO strategy & metric review calls',
      'Ad account & funnel teardown audits',
      'Monthly campaign testing & budget allocation roadmap',
      'Async WhatsApp/Slack executive counsel',
    ],
  },
  {
    id: 'adv-scale',
    name: 'Executive Fractional CMO',
    price: 'LKR 75,000',
    cadence: '/mo',
    featured: true,
    scope: 'For scaling Sri Lankan SMEs & tech firms building an internal revenue engine.',
    deliverables: [
      'Weekly 60-min leadership & growth sprint reviews',
      'Full media-buying governance & agency accountability',
      'Marketing team hiring interviews & KPI scorecards',
      'Quarterly revenue & channel expansion blueprint',
    ],
  },
];

export type StoryCategory = 'placement' | 'agency';

export interface SuccessStory {
  id: string;
  category: StoryCategory;
  categoryLabel: string;
  cohort: string;
  name: string;
  roleAndCompany: string;
  headlineMetric: string;
  metricContext: string;
  beforeState: string;
  outcomeSummary: string;
  stack: string;
}

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'story-1',
    category: 'placement',
    categoryLabel: 'IT Placement',
    cohort: '12-Week Flagship Diploma',
    name: 'Kavindu Jayasinghe',
    roleAndCompany: 'Performance Marketing Analyst · Colombo SaaS Firm',
    headlineMetric: '48 Hours',
    metricContext: 'Placed after graduation portfolio review',
    beforeState: 'Final-year undergrad with zero live ad-account access',
    outcomeSummary:
      'Built a live Meta CAPI + Looker Studio lead-gen case study with Academy funds and secured a full-time SaaS growth role in 2 days.',
    stack: 'Meta CAPI · Google Ads · Looker Studio',
  },
  {
    id: 'story-2',
    category: 'agency',
    categoryLabel: 'Alumni Agency Win',
    cohort: '3-Person Pod · ElevateX Digital',
    name: 'Nethmi Perera & Pod 04',
    roleAndCompany: 'Lead Media Buyer · Ceylon Wellness D2C Account',
    headlineMetric: '4.1x ROAS',
    metricContext: 'Scaled in 60 days from LKR 1.8x baseline',
    beforeState: 'Client relied on boosted Instagram posts with broken Pixel tracking',
    outcomeSummary:
      'Repaired GTM/CAPI deduplication and launched 12 AI static + CapCut Reels variations, cutting cost-per-purchase by 44%.',
    stack: 'Meta Ads · CapCut Reels · Server CAPI',
  },
  {
    id: 'story-3',
    category: 'placement',
    categoryLabel: 'USD Remote Pod',
    cohort: 'Bootcamp A + Tracking Lab',
    name: 'Shenal Fernando',
    roleAndCompany: 'Remote Paid Acquisition Specialist · UK E-Commerce Brand',
    headlineMetric: '$1,650/mo',
    metricContext: 'Full-Time Solo Pod with senior strategist QA',
    beforeState: 'Freelance social media coordinator managing organic calendars',
    outcomeSummary:
      'Transitioned into paid media buying and automated GA4 attribution, matching into a UK retail growth team within 10 days.',
    stack: 'TikTok Spark Ads · Meta CBO · GA4',
  },
  {
    id: 'story-4',
    category: 'agency',
    categoryLabel: 'Alumni Agency Win',
    cohort: 'B2B Pod · Global SaaS',
    name: 'Dinithi Wickramasinghe',
    roleAndCompany: 'Growth Strategist · Singapore Fintech Pilot',
    headlineMetric: '+165% Demos',
    metricContext: 'Qualified pipeline lift in 90-day pilot',
    beforeState: 'High-CPC LinkedIn campaigns with unsegmented landing pages',
    outcomeSummary:
      'Rebuilt the conversion landing page and paired Google high-intent search with LinkedIn retargeting, dropping CPL by 38%.',
    stack: 'Google Search · LinkedIn B2B · CRO Funnel',
  },
  {
    id: 'story-5',
    category: 'placement',
    categoryLabel: 'IT Placement',
    cohort: 'B2B Work & Learn Track',
    name: 'Tharindu Bandara',
    roleAndCompany: 'Digital Growth Lead · Kandy Hospitality Group',
    headlineMetric: '3.2x Direct',
    metricContext: 'Direct booking volume growth in 8 weeks',
    beforeState: 'Heavy reliance on third-party OTA commissions',
    outcomeSummary:
      'Trained on the company’s own ad account during Weeks 5–8, launching Google PMax and Meta retargeting to drive direct bookings.',
    stack: 'Google PMax · Local SEO · WhatsApp CRM',
  },
  {
    id: 'story-6',
    category: 'agency',
    categoryLabel: 'Alumni Agency Win',
    cohort: '3-Person Pod · ElevateX Digital',
    name: 'Amaya De Silva & Pod 02',
    roleAndCompany: 'Tracking & Creative Pod · Colombo EdTech Client',
    headlineMetric: '-51% CPL',
    metricContext: 'Reduced cost per qualified inquiry in 45 days',
    beforeState: 'Manual spreadsheet lead handling with 24-hour response lag',
    outcomeSummary:
      'Connected Meta Lead Forms directly to WhatsApp + Brevo nurture automation with real-time Looker Studio intake tracking.',
    stack: 'GTM · Zapier · Brevo · Looker Studio',
  },
];

export type CaseStudyCategory = 'paid-social' | 'search-geo' | 'tracking-placement';

export interface StudentCaseStudy {
  id: string;
  category: CaseStudyCategory;
  categoryLabel: string;
  studentName: string;
  track: string;
  clientVertical: string;
  roiMetric: string;
  adSpend: string;
  costPerResult: string;
  placementOutcome: string;
  challenge: string;
  executionSteps: string[];
  tools: string;
}

export const ACADEMY_PLACEMENT_STATS = [
  { label: 'Median Live-Lab ROAS', value: '3.6x', detail: 'Across Meta & Google student labs' },
  { label: 'Avg. Funded Ad Spend', value: 'LKR 7,500', detail: 'Allocated per Diploma graduate' },
  { label: 'Placement Within 30 Days', value: '88%', detail: 'IT firms, agencies & remote pods' },
  { label: 'Avg. CPL Reduction', value: '-43%', detail: 'In Week 12 Capstone Pod audits' },
];

export const ACADEMY_CASE_STUDIES: StudentCaseStudy[] = [
  {
    id: 'cs-1',
    category: 'paid-social',
    categoryLabel: 'Paid Social ROI',
    studentName: 'Kavindu Jayasinghe',
    track: '12-Week Flagship Diploma · Module 03 Lab',
    clientVertical: 'Local Skincare D2C Store',
    roiMetric: '4.2x ROAS',
    adSpend: 'LKR 8,000',
    costPerResult: 'LKR 240 / Order',
    placementOutcome: 'Hired in 48h · SaaS Marketing Analyst',
    challenge:
      'Store had previously boosted posts with zero purchase tracking and LKR 620+ cost per inquiry.',
    executionSteps: [
      'Configured Meta Pixel + Conversions API purchase event deduplication',
      'Produced 4 AI static variations and 2 Singlish CapCut UGC hooks',
      'Ran Advantage+ Shopping vs. ABO testing structure over 10 days',
    ],
    tools: 'Meta CAPI · CapCut · Looker Studio',
  },
  {
    id: 'cs-2',
    category: 'search-geo',
    categoryLabel: 'Search & GEO ROI',
    studentName: 'Dinithi Wickramasinghe',
    track: '12-Week Flagship Diploma · Module 04 Lab',
    clientVertical: 'Colombo Dental & Aesthetic Clinic',
    roiMetric: '318% ROI',
    adSpend: 'LKR 7,500',
    costPerResult: 'LKR 310 / Booking',
    placementOutcome: 'Promoted to Pod Lead · Global SaaS',
    challenge:
      'High-intent treatment keywords were missing negative keyword lists, wasting 55% of search spend.',
    executionSteps: [
      'Built exact-match high-intent ad groups with 85+ negative keywords',
      'Optimized mobile booking landing page with WhatsApp click conversion tracking',
      'Added Local SEO schema and Google Business Profile service updates',
    ],
    tools: 'Google Search Ads · GTM · Local Schema',
  },
  {
    id: 'cs-3',
    category: 'tracking-placement',
    categoryLabel: 'Tracking & Placement',
    studentName: 'Amaya De Silva',
    track: 'Bootcamp C + Capstone Pod',
    clientVertical: 'Vocational EdTech Institute',
    roiMetric: '-51% CPL',
    adSpend: 'LKR 12,000',
    costPerResult: 'LKR 185 / Lead',
    placementOutcome: 'Placed · Colombo Tech Agency',
    challenge:
      'Admissions team lost 40% of Meta Lead Form inquiries due to delayed manual CSV downloads.',
    executionSteps: [
      'Installed GTM custom form-submit events synced to GA4 and Meta CAPI',
      'Built Zapier + Brevo + WhatsApp instant auto-responder workflow',
      'Delivered live Looker Studio intake dashboard for weekly admissions calls',
    ],
    tools: 'GTM · GA4 · Zapier · Looker Studio',
  },
  {
    id: 'cs-4',
    category: 'paid-social',
    categoryLabel: 'Paid Social ROI',
    studentName: 'Shenal Fernando',
    track: 'Bootcamp A · Meta & TikTok',
    clientVertical: 'UK Streetwear Apparel Brand',
    roiMetric: '3.8x ROAS',
    adSpend: '$180 Pilot',
    costPerResult: '$9.40 / Purchase',
    placementOutcome: 'Matched · $1,650/mo UK Remote Pod',
    challenge:
      'Creative fatigue after day 5 caused CPM spikes and declining click-through rates.',
    executionSteps: [
      'Structured 3-second visual hook split-tests using TikTok Spark Ads',
      'Paired dynamic catalog retargeting with urgency-backed Meta carousel ads',
      'Documented 14-day creative win-rate scorecard in Notion portfolio',
    ],
    tools: 'TikTok Ads · Meta CBO · Notion Portfolio',
  },
  {
    id: 'cs-5',
    category: 'search-geo',
    categoryLabel: 'Search & GEO ROI',
    studentName: 'Tharindu Bandara',
    track: '8-Week B2B Work & Learn',
    clientVertical: 'Kandy Boutique Hospitality Group',
    roiMetric: '3.2x Direct',
    adSpend: 'LKR 15,000',
    costPerResult: 'LKR 480 / Booking',
    placementOutcome: 'Retained · Internal Growth Lead',
    challenge:
      'Property paid 18%–22% OTA commissions with minimal direct website reservations.',
    executionSteps: [
      'Launched Google Performance Max + branded search defense campaigns',
      'Embedded GEO FAQ blocks so AI travel assistants cite direct booking perks',
      'Handed over internal SOP manual for weekly seasonal bid adjustments',
    ],
    tools: 'Google PMax · GEO · WhatsApp CRM',
  },
  {
    id: 'cs-6',
    category: 'tracking-placement',
    categoryLabel: 'Tracking & Placement',
    studentName: 'Nethmi Perera',
    track: '12-Week Flagship Diploma · Pod 04',
    clientVertical: 'Ceylon Wellness E-Commerce',
    roiMetric: '4.1x ROAS',
    adSpend: 'LKR 18,000',
    costPerResult: 'LKR 215 / Sale',
    placementOutcome: 'Paid Agency Pod Lead · ElevateX Digital',
    challenge:
      'iOS attribution loss hid 35% of conversions, causing Meta algorithms to under-deliver.',
    executionSteps: [
      'Deployed server-side CAPI tracking and clean UTM campaign taxonomy',
      'Redesigned above-the-fold product offer bundle on mobile checkout',
      'Recorded 3-minute Loom client audit converting client to monthly retainer',
    ],
    tools: 'Server CAPI · CRO Funnel · Loom Audit',
  },
];


