import avatarStudent from '../assets/images/avatar_minimal_student_1797269836624.jpg';
import avatarMentor from '../assets/images/avatar_minimal_mentor_1797269837452.jpg';
import avatarCreative from '../assets/images/avatar_minimal_creative_1797269837130.jpg';
import avatarAnalytics from '../assets/images/avatar_minimal_analytics_1797269837923.jpg';
import avatarTalent from '../assets/images/avatar_minimal_talent_1797269838477.jpg';
import avatarCmo from '../assets/images/avatar_minimal_cmo_1797269837364.jpg';

export type RoutePath = '/' | '/academy' | '/digital' | '/talent' | '/advisory';

export const AVATAR_ASSETS = {
  studentSuccessLead: avatarStudent,
  liveMentor: avatarMentor,
  creativeStrategist: avatarCreative,
  trackingData: avatarAnalytics,
  talentPodLead: avatarTalent,
  cmoAdvisor: avatarCmo,
} as const;

export const HERO_COMMUNITY_AVATARS = [
  {
    src: AVATAR_ASSETS.studentSuccessLead,
    alt: 'Academy student and performance marketing trainee',
    label: 'Academy Student',
  },
  {
    src: AVATAR_ASSETS.creativeStrategist,
    alt: 'Creative strategist and AI content producer',
    label: 'Creative Strategist',
  },
  {
    src: AVATAR_ASSETS.trackingData,
    alt: 'GA4 tracking and analytics specialist',
    label: 'Tracking & GA4',
  },
  {
    src: AVATAR_ASSETS.talentPodLead,
    alt: 'Remote growth pod operator and media buyer',
    label: 'Growth Operator',
  },
] as const;

export interface FlywheelStage {
  id: string;
  step: string;
  shortTitle: string;
  route: RoutePath;
  avatarUrl: string;
  avatarAlt: string;
  tooltipOutcome: string;
  metric: string;
}

export const FLYWHEEL_STAGES: FlywheelStage[] = [
  {
    id: 'academy',
    step: '01',
    shortTitle: 'Academy Student',
    route: '/academy',
    avatarUrl: AVATAR_ASSETS.studentSuccessLead,
    avatarAlt: 'ElevateX Academy cohort student avatar',
    tooltipOutcome: '0% Written Exams · LKR 8,000 Live Ad Spend',
    metric: 'LKR 8,000 Live Spend / Student',
  },
  {
    id: 'digital',
    step: '02',
    shortTitle: 'Agency Pod Lead',
    route: '/digital',
    avatarUrl: AVATAR_ASSETS.liveMentor,
    avatarAlt: 'ElevateX Live Campaign Mentor and Media Buyer avatar',
    tooltipOutcome: '3.8x Avg. Pod ROAS · Paid Internships',
    metric: 'Paid Internships on Graduation',
  },
  {
    id: 'talent',
    step: '03',
    shortTitle: 'IT Talent Specialist',
    route: '/talent',
    avatarUrl: AVATAR_ASSETS.talentPodLead,
    avatarAlt: 'ElevateX IT Talent and Remote Growth Pod Lead avatar',
    tooltipOutcome: '48-Hr Matching · 50%–65% Global Savings',
    metric: 'Zero-Cost Tool Upskilling',
  },
  {
    id: 'advisory',
    step: '04',
    shortTitle: 'Fractional CMO',
    route: '/advisory',
    avatarUrl: AVATAR_ASSETS.cmoAdvisor,
    avatarAlt: 'ElevateX Fractional CMO and Advisory Lead avatar',
    tooltipOutcome: 'LKR 45K–75K/mo Strategy Governance',
    metric: 'LKR 45K–75K/mo Retainers',
  },
];

export interface PodShowcaseRole {
  id: string;
  role: string;
  seatLabel: string;
  avatarUrl: string;
  avatarAlt: string;
  focus: string;
  kpiTarget: string;
}

export const POD_SHOWCASE_ROLES: PodShowcaseRole[] = [
  {
    id: 'pod-creative',
    role: 'Creative Strategist',
    seatLabel: 'Pod Seat 01',
    avatarUrl: AVATAR_ASSETS.creativeStrategist,
    avatarAlt: 'Creative Strategist and AI content lead avatar',
    focus: 'Ad hooks, scripts & AI visuals',
    kpiTarget: '2.4%+ Thumbstop & CTR Lift',
  },
  {
    id: 'pod-mediabuyer',
    role: 'Media Buyer',
    seatLabel: 'Pod Seat 02',
    avatarUrl: AVATAR_ASSETS.liveMentor,
    avatarAlt: 'Live campaign mentor and media buyer avatar',
    focus: 'Meta, TikTok & Google campaign scaling',
    kpiTarget: '3.8x+ Blended Campaign ROAS',
  },
  {
    id: 'pod-tracking',
    role: 'Tracking & Analytics Specialist',
    seatLabel: 'Pod Seat 03',
    avatarUrl: AVATAR_ASSETS.trackingData,
    avatarAlt: 'Tracking, GA4 and Data Specialist avatar',
    focus: 'GA4, Meta Pixel & ROAS reporting',
    kpiTarget: '98%+ Conversion Attribution Match',
  },
];

export interface PillarCardData {
  index: string;
  route: RoutePath;
  domain: string;
  title: string;
  audience: string;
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
    highlights: ['LKR 6K–8K live ad budget included', 'Bilingual English & Singlish labs', 'Direct paid pod transition'],
    ctaLabel: 'Explore Academy',
  },
  {
    index: '02',
    route: '/digital',
    domain: 'digital.elevatex.lk',
    title: 'ElevateX Digital Agency',
    audience: 'Sri Lankan SMEs & Global D2C / SaaS Brands',
    highlights: ['Local LKR & Global USD tiers', '3-minute Loom video ad audits', 'Meta CAPI, PMax & CRO funnels'],
    ctaLabel: 'View Agency Packages',
  },
  {
    index: '03',
    route: '/talent',
    domain: 'talent.elevatex.lk',
    title: 'ElevateX Talent & Pods',
    audience: 'IT Firms & Overseas Founders',
    highlights: ['Full-stack pods from $950/mo', 'Senior strategist QA included', 'Zero-cost AI & MarTech upskilling'],
    ctaLabel: 'Hire Growth Talent',
  },
  {
    index: '04',
    route: '/advisory',
    domain: 'advisory.elevatex.lk',
    title: 'ElevateX Advisory',
    audience: 'Scaling Founders & Corporate Leadership',
    highlights: ['LKR 45K–75K/mo senior retainers', 'Weekly growth sprint reviews', 'Direct Cal.com discovery calls'],
    ctaLabel: 'Book CMO Discovery',
  },
];

export interface CurriculumTrackSummary {
  badge: string;
  title: string;
}

export const CURRICULUM_TRACKS: Record<'bootcamps' | 'b2b', { modules: CurriculumTrackSummary[] }> = {
  bootcamps: {
    modules: [
      { badge: 'Bootcamp A', title: 'Meta & TikTok Paid Acquisition Specialist' },
      { badge: 'Bootcamp B', title: 'Google Ads, Technical SEO & GEO' },
      { badge: 'Bootcamp C', title: 'Conversion Tracking, GA4 & Marketing Automation' },
    ],
  },
  b2b: {
    modules: [
      { badge: 'Phase 01', title: 'Sponsoring Company Growth & Funnel Audit' },
      { badge: 'Phase 02', title: 'Brand AI Creative Kit & Tracking Infrastructure' },
      { badge: 'Phase 03', title: 'Live Campaign Execution & Internal SOP Handover' },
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
  scheduleSummaryPayhere: string;
  scheduleSummaryBank: string;
  installments: { payhere: number; bank: number }[];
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
    scheduleSummaryPayhere: '100% upfront before Week 1 · Save LKR 10,000',
    scheduleSummaryBank: 'Includes LKR 1,500 Bank Transfer discount (Base LKR 45,000)',
    installments: [{ payhere: 45000, bank: 43500 }],
    features: [
      'LKR 8,000 Academy-funded live ad budget',
      'All 7 Diploma modules & live weekend labs',
      'Priority Paid Agency Pod interview track',
    ],
  },
  {
    id: 'standard',
    name: 'Standard Full Payment',
    badge: 'One-Time',
    basePriceLkr: 55000,
    bankDiscountEligible: true,
    scheduleSummaryPayhere: 'Single upfront enrollment payment',
    scheduleSummaryBank: 'Includes LKR 1,500 Bank Transfer discount (Base LKR 55,000)',
    installments: [{ payhere: 55000, bank: 53500 }],
    features: [
      'LKR 8,000 Academy-funded live ad budget',
      'All 7 Diploma modules & live Q&A clinics',
      'Meta, Google, TikTok & GA4 lab reviews',
    ],
  },
  {
    id: 'split-2',
    name: '2-Installment Plan',
    badge: '2 Splits',
    basePriceLkr: 58000,
    bankDiscountEligible: true,
    scheduleSummaryPayhere: 'LKR 30,000 Registration + LKR 28,000 at Week 5',
    scheduleSummaryBank: 'LKR 28,500 Registration + LKR 28,000 at Week 5',
    installments: [{ payhere: 30000, bank: 28500 }],
    features: [
      'Split tuition across 2 monthly paychecks',
      'LKR 10,000 deposit locks seat immediately',
      'Live Ad Budget unlocked at Week 5',
    ],
  },
  {
    id: 'split-3',
    name: '3-Month Easy Plan',
    badge: 'Student Easy',
    basePriceLkr: 60000,
    bankDiscountEligible: true,
    scheduleSummaryPayhere: 'LKR 22,000 Reg + LKR 19,000 Wk 5 + LKR 19,000 Wk 9',
    scheduleSummaryBank: 'LKR 20,500 Reg + LKR 19,000 Wk 5 + LKR 19,000 Wk 9',
    installments: [{ payhere: 22000, bank: 20500 }],
    features: [
      'Lowest upfront barrier for uni students',
      'LKR 10,000 deposit locks seat immediately',
      'Live Ad Budget unlocked at Week 5',
    ],
  },
  {
    id: 'bootcamp',
    name: '4-Week Bootcamps',
    badge: 'Track A / B / C',
    basePriceLkr: 25000,
    bankDiscountEligible: true,
    scheduleSummaryPayhere: 'LKR 25,000 full or LKR 15,000 + LKR 12,000 split',
    scheduleSummaryBank: 'LKR 23,500 via Bank Transfer (Save LKR 1,500)',
    installments: [{ payhere: 25000, bank: 23500 }],
    features: [
      'Choose Meta/TikTok, Google/GEO, or GA4/Automation',
      '4 intensive weekend live labs + critiques',
      'Production-ready live asset deliverable',
    ],
  },
  {
    id: 'b2b-corporate',
    name: 'B2B Corporate Seat',
    badge: '8-Week Work & Learn',
    basePriceLkr: 45000,
    bankDiscountEligible: true,
    scheduleSummaryPayhere: 'LKR 45,000 / staff (LKR 40,000 / seat for 2+ staff)',
    scheduleSummaryBank: 'LKR 43,500 / staff via Corporate Bank Transfer',
    installments: [{ payhere: 45000, bank: 43500 }],
    features: [
      'Employee trains directly on company ad account',
      'Includes company funnel audit & SOP manual',
      'Volume rate LKR 40,000/seat for 2+ staff',
    ],
  },
];

export interface AgencyPackage {
  id: string;
  name: string;
  price: string;
  cadence: string;
  popular?: boolean;
  deliverables: string[];
}

export const AGENCY_LOCAL_PACKAGES: AgencyPackage[] = [
  {
    id: 'lkr-launch',
    name: 'Launch & Lead Gen',
    price: 'LKR 35,000',
    cadence: '/mo',
    deliverables: [
      'Meta Ads management (2 core campaigns)',
      '6 custom AI-enhanced static creatives / mo',
      'Meta Pixel & WhatsApp lead routing setup',
    ],
  },
  {
    id: 'lkr-growth',
    name: 'Growth & Scale',
    price: 'LKR 65,000',
    cadence: '/mo',
    popular: true,
    deliverables: [
      'Meta Ads + Google Search or TikTok Ads',
      '4 edited short-form Reels + 8 static creatives',
      'Conversions API (CAPI) + GA4 event tracking',
    ],
  },
  {
    id: 'lkr-partner',
    name: 'Full-Stack Growth Partner',
    price: 'LKR 120,000+',
    cadence: '/mo',
    deliverables: [
      'Omnichannel ads (Meta, Google PMax, TikTok, LinkedIn)',
      'Landing page CRO & WhatsApp/CRM automation',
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
    deliverables: [
      'Single-channel management (Meta or Google)',
      '8 AI-assisted direct-response creatives / mo',
      'GA4 + Pixel / CAPI conversion hygiene',
    ],
  },
  {
    id: 'usd-scale',
    name: 'Scale Engine',
    price: '$1,450',
    cadence: '/mo',
    popular: true,
    deliverables: [
      'Multi-channel management (Meta + Google + TikTok)',
      '14 static & short-form video ad variations / mo',
      'Real-time Looker Studio attribution dashboard',
    ],
  },
  {
    id: 'usd-partner',
    name: 'Full-Stack Growth Partner',
    price: '$2,500+',
    cadence: '/mo',
    deliverables: [
      'Full-funnel Meta, Google PMax, LinkedIn & SEO/GEO',
      'Custom CRO landing pages & CRM nurture flows',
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
  features: string[];
}

export const TALENT_POD_TIERS: TalentPodTier[] = [
  {
    id: 'pod-parttime',
    name: 'Part-Time Pod',
    price: '$950',
    cadence: '/mo',
    commitment: '20 hrs / week · Senior QA included',
    features: [
      'Pre-vetted from top 15% of Academy graduates',
      'Weekly senior ElevateX strategist QA review',
      'Zero-cost continuous AI & MarTech tool upskilling',
    ],
  },
  {
    id: 'pod-fulltime',
    name: 'Full-Time Solo + Senior Backup',
    price: '$1,650',
    cadence: '/mo',
    featured: true,
    commitment: '40 hrs / week · Dedicated operator',
    features: [
      'Full-time execution across Meta, Google, TikTok & GA4',
      'Senior Strategist escalation & monthly roadmap QA',
      'Free 14-day replacement guarantee',
    ],
  },
  {
    id: 'pod-fullstack',
    name: 'Full-Stack Pod',
    price: '$2,800',
    cadence: '/mo',
    commitment: 'Full-Time Marketer + Part-Time Creative + Senior Lead',
    features: [
      '40 hrs/wk Media Buyer + 20 hrs/wk Video/Design Creative',
      'Dedicated GTM/Looker Studio attribution setup',
      'Bi-weekly Fractional Growth Lead strategy sync',
    ],
  },
];

export const ADVISORY_RETAINERS = [
  {
    id: 'adv-growth',
    name: 'Growth Advisory Retainer',
    price: 'LKR 45,000',
    cadence: '/mo',
    deliverables: [
      'Bi-weekly 60-min CMO strategy & metric review calls',
      'Ad account & funnel teardown audits',
      'Monthly campaign testing & budget allocation roadmap',
    ],
  },
  {
    id: 'adv-scale',
    name: 'Executive Fractional CMO',
    price: 'LKR 75,000',
    cadence: '/mo',
    featured: true,
    deliverables: [
      'Weekly 60-min leadership & growth sprint reviews',
      'Full media-buying governance & agency accountability',
      'Marketing team hiring interviews & KPI scorecards',
    ],
  },
];

export type StoryCategory = 'placement' | 'agency';

export interface SuccessStory {
  id: string;
  category: StoryCategory;
  categoryLabel: string;
  name: string;
  roleAndCompany: string;
  avatarUrl: string;
  headlineMetric: string;
  metricContext: string;
  outcomeSummary: string;
  notionLabel: string;
  verifiedArtifacts: string[];
}

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'story-1',
    category: 'placement',
    categoryLabel: 'Batch 01 Graduate',
    name: 'Nethmi Perera',
    roleAndCompany: 'Brand Strategist & Paid Media · Colombo D2C',
    avatarUrl: AVATAR_ASSETS.creativeStrategist,
    headlineMetric: '4.2x ROAS',
    metricContext: 'LKR 240 CPA · Academy Live Budget Lab',
    outcomeSummary:
      'Built a live Meta CAPI + Looker Studio lead-gen case study with Academy funds and stepped into a Brand Strategist role.',
    notionLabel: 'View Live Portfolio',
    verifiedArtifacts: ['Live Looker Studio ROAS Board', 'Meta CAPI Event Deduplication Log', '3-Min Loom Campaign Audit'],
  },
  {
    id: 'story-2',
    category: 'agency',
    categoryLabel: 'Alumni Agency Win',
    name: 'Kavindu Jayasinghe',
    roleAndCompany: 'Funnel & Landing Page Builder · Ceylon Wellness',
    avatarUrl: AVATAR_ASSETS.studentSuccessLead,
    headlineMetric: '4.1x ROAS',
    metricContext: 'LKR 215 / Sale · Mobile CRO & Paid Funnel',
    outcomeSummary:
      'Rebuilt the mobile checkout funnel with GTM/CAPI deduplication and launched 12 AI static variations, cutting CPL by 44%.',
    notionLabel: 'View Live Portfolio',
    verifiedArtifacts: ['4.1x ROAS Scaling Matrix', 'Mobile Funnel Conversion Audit', 'Server CAPI Attribution Audit'],
  },
  {
    id: 'story-3',
    category: 'placement',
    categoryLabel: 'USD Remote Pod',
    name: 'Shenal Fernando',
    roleAndCompany: 'IT Talent & Remote Growth Pod Lead · UK Brand',
    avatarUrl: AVATAR_ASSETS.talentPodLead,
    headlineMetric: '-51% CPL',
    metricContext: '$1,650/mo Solo Pod · Matched in 48 Hours',
    outcomeSummary:
      'Transitioned into paid media buying and automated GA4 attribution, matching into a UK retail growth team in 48 hours.',
    notionLabel: 'View Live Portfolio',
    verifiedArtifacts: ['UK Apparel Spark Ad Win-Rate Log', 'GA4 UTM Governance Sheet', '14-Day CBO Scaling Brief'],
  },
  {
    id: 'story-4',
    category: 'agency',
    categoryLabel: 'Alumni Agency Win',
    name: 'Dinithi Wickramasinghe',
    roleAndCompany: 'Tracking & GA4 Specialist · Singapore Fintech',
    avatarUrl: AVATAR_ASSETS.trackingData,
    headlineMetric: '+165% Demos',
    metricContext: '-38% CPL · Google Search & LinkedIn B2B',
    outcomeSummary:
      'Installed clean server-side GA4 tracking and paired Google high-intent search with LinkedIn retargeting, dropping CPL by 38%.',
    notionLabel: 'View Live Portfolio',
    verifiedArtifacts: ['Fintech CRO Landing Wireframe', 'Google + LinkedIn Retargeting Map', '90-Day Pipeline Lift Report'],
  },
  {
    id: 'story-5',
    category: 'placement',
    categoryLabel: 'IT Placement',
    name: 'Amaya De Silva',
    roleAndCompany: 'Fractional Strategy Lead · Kandy Hospitality Group',
    avatarUrl: AVATAR_ASSETS.cmoAdvisor,
    headlineMetric: '3.2x Direct',
    metricContext: 'LKR 480 / Booking · Google PMax & AI Hooks',
    outcomeSummary:
      'Trained on the company’s own ad account during Weeks 5–8, launching Google PMax and AI video hooks to drive direct bookings.',
    notionLabel: 'View Live Portfolio',
    verifiedArtifacts: ['Google PMax Direct Booking Setup', 'GEO Travel Prompt Schema', 'Internal Hospitality SOP'],
  },
  {
    id: 'story-6',
    category: 'agency',
    categoryLabel: 'Alumni Agency Win',
    name: 'Tharindu Bandara & Pod 02',
    roleAndCompany: 'Performance Ads Lead · Colombo EdTech Client',
    avatarUrl: AVATAR_ASSETS.liveMentor,
    headlineMetric: '3.8x ROAS',
    metricContext: 'LKR 185 / Lead · Automated Lead Routing',
    outcomeSummary:
      'Connected Meta Lead Forms directly to WhatsApp + Brevo nurture automation with real-time Looker Studio intake tracking.',
    notionLabel: 'View Live Portfolio',
    verifiedArtifacts: ['Zapier + WhatsApp Instant Router', 'GTM Form Event Container', 'Live Admissions Intake Board'],
  },
];

export type CaseStudyCategory = 'paid-social' | 'search-geo' | 'tracking-placement';

export interface StudentCaseStudy {
  id: string;
  category: CaseStudyCategory;
  categoryLabel: string;
  studentName: string;
  avatarUrl: string;
  clientVertical: string;
  roiMetric: string;
  adSpend: string;
  costPerResult: string;
  placementOutcome: string;
  challenge: string;
  executionSteps: string[];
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
    studentName: 'Nethmi Perera',
    avatarUrl: AVATAR_ASSETS.creativeStrategist,
    clientVertical: 'Local Skincare D2C Store',
    roiMetric: '4.2x ROAS',
    adSpend: 'LKR 8,000',
    costPerResult: 'LKR 240 / Order',
    placementOutcome: 'Hired in 48h · Brand Strategist',
    challenge:
      'Store had previously boosted posts with zero purchase tracking and LKR 620+ cost per inquiry.',
    executionSteps: [
      'Configured Meta Pixel + Conversions API purchase event deduplication',
      'Produced 4 AI static variations and 2 Singlish CapCut UGC hooks',
      'Ran Advantage+ Shopping vs. ABO testing structure over 10 days',
    ],
  },
  {
    id: 'cs-2',
    category: 'search-geo',
    categoryLabel: 'Search & GEO ROI',
    studentName: 'Dinithi Wickramasinghe',
    avatarUrl: AVATAR_ASSETS.trackingData,
    clientVertical: 'Colombo Dental & Aesthetic Clinic',
    roiMetric: '318% ROI',
    adSpend: 'LKR 7,500',
    costPerResult: 'LKR 310 / Booking',
    placementOutcome: 'Promoted · Tracking & GA4 Lead',
    challenge:
      'High-intent treatment keywords were missing negative keyword lists, wasting 55% of search spend.',
    executionSteps: [
      'Built exact-match high-intent ad groups with 85+ negative keywords',
      'Optimized mobile booking landing page with WhatsApp click conversion tracking',
      'Added Local SEO schema and Google Business Profile service updates',
    ],
  },
  {
    id: 'cs-3',
    category: 'tracking-placement',
    categoryLabel: 'Tracking & Placement',
    studentName: 'Kavindu Jayasinghe',
    avatarUrl: AVATAR_ASSETS.studentSuccessLead,
    clientVertical: 'Vocational EdTech Institute',
    roiMetric: '-51% CPL',
    adSpend: 'LKR 12,000',
    costPerResult: 'LKR 185 / Lead',
    placementOutcome: 'Placed · Funnel & CRO Builder',
    challenge:
      'Admissions team lost 40% of Meta Lead Form inquiries due to delayed manual CSV downloads.',
    executionSteps: [
      'Installed GTM custom form-submit events synced to GA4 and Meta CAPI',
      'Built Zapier + Brevo + WhatsApp instant auto-responder workflow',
      'Delivered live Looker Studio intake dashboard for weekly admissions calls',
    ],
  },
  {
    id: 'cs-4',
    category: 'paid-social',
    categoryLabel: 'Paid Social ROI',
    studentName: 'Shenal Fernando',
    avatarUrl: AVATAR_ASSETS.talentPodLead,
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
  },
  {
    id: 'cs-5',
    category: 'search-geo',
    categoryLabel: 'Search & GEO ROI',
    studentName: 'Amaya De Silva',
    avatarUrl: AVATAR_ASSETS.cmoAdvisor,
    clientVertical: 'Kandy Boutique Hospitality Group',
    roiMetric: '3.2x Direct',
    adSpend: 'LKR 15,000',
    costPerResult: 'LKR 480 / Booking',
    placementOutcome: 'Retained · Growth Lead',
    challenge:
      'Property paid 18%–22% OTA commissions with minimal direct website reservations.',
    executionSteps: [
      'Launched Google Performance Max + branded search defense campaigns',
      'Embedded GEO FAQ blocks so AI travel assistants cite direct booking perks',
      'Handed over internal SOP manual for weekly seasonal bid adjustments',
    ],
  },
  {
    id: 'cs-6',
    category: 'tracking-placement',
    categoryLabel: 'Tracking & Placement',
    studentName: 'Tharindu Bandara',
    avatarUrl: AVATAR_ASSETS.liveMentor,
    clientVertical: 'Ceylon Wellness E-Commerce',
    roiMetric: '4.1x ROAS',
    adSpend: 'LKR 18,000',
    costPerResult: 'LKR 215 / Sale',
    placementOutcome: 'Paid Media Buyer · ElevateX Digital',
    challenge:
      'iOS attribution loss hid 35% of conversions, causing Meta algorithms to under-deliver.',
    executionSteps: [
      'Deployed server-side CAPI tracking and clean UTM campaign taxonomy',
      'Redesigned above-the-fold product offer bundle on mobile checkout',
      'Recorded 3-minute Loom client audit converting client to monthly retainer',
    ],
  },
];
