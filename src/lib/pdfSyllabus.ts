// Generates a genuine 5-page PDF document (PDF 1.4 specification) in the browser
// so users downloading the 5-Page Academy Syllabus receive a real multi-page PDF.

function escapePdfText(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ');
}

interface PdfLine {
  text: string;
  size: number;
  bold?: boolean;
  gapAfter?: number;
  color?: [number, number, number];
}

function buildPageStream(lines: PdfLine[], pageNum: number): string {
  const commands: string[] = [];
  // Dark Navy header bar
  commands.push('0.015 0.043 0.102 rg');
  commands.push('0 742 595 100 re f');
  // Cyan accent line
  commands.push('0 0.898 1 rg');
  commands.push('0 740 595 2 re f');

  // Header brand text
  commands.push('BT');
  commands.push('/F2 18 Tf 1 1 1 rg 48 796 Td (ElevateX Academy) Tj');
  commands.push('ET');
  commands.push('BT');
  commands.push('/F1 9 Tf 0 0.898 1 rg 48 778 Td (LEARN. BUILD. SCALE.  |  BATCH 01 OFFICIAL 5-PAGE SYLLABUS) Tj');
  commands.push('ET');
  commands.push('BT');
  commands.push(`/F1 9 Tf 0.58 0.64 0.72 rg 490 796 Td (Page ${pageNum} of 5) Tj`);
  commands.push('ET');

  let y = 708;
  for (const line of lines) {
    const font = line.bold ? '/F2' : '/F1';
    const [r, g, b] = line.color || [0.08, 0.12, 0.22];
    commands.push('BT');
    commands.push(`${font} ${line.size} Tf ${r} ${g} ${b} rg 48 ${y} Td (${escapePdfText(line.text)}) Tj`);
    commands.push('ET');
    y -= line.size + (line.gapAfter ?? 8);
    if (y < 60) break;
  }

  // Footer
  commands.push('0.85 0.88 0.93 rg 48 44 499 0.8 re f');
  commands.push('BT');
  commands.push('/F1 8 Tf 0.35 0.42 0.52 rg 48 28 Td (elevatex.lk/academy  |  admissions@elevatex.lk  |  WhatsApp: +94 77 123 4567) Tj');
  commands.push('ET');

  return commands.join('\n');
}

export function downloadSyllabusPdf(): void {
  const pages: PdfLine[][] = [
    // Page 1: Overview & Ecosystem Flywheel
    [
      { text: '01. Program Overview & Ecosystem Advantage', size: 16, bold: true, gapAfter: 12, color: [0, 0.4, 1] },
      { text: 'ElevateX Academy is Sri Lanka\'s first AI-first performance marketing and tech ecosystem.', size: 10.5, gapAfter: 6 },
      { text: 'Instead of outdated textbook theory, students run real campaigns with Academy-funded live ad budgets.', size: 10.5, gapAfter: 14 },
      { text: 'Core Pillars of the Batch 01 Experience:', size: 12, bold: true, gapAfter: 8 },
      { text: '- 0% Written Exams: Graded solely on verified campaign builds, tracking setups, and live ad performance.', size: 10, gapAfter: 6 },
      { text: '- Academy-Funded Live Ad Budgets: Every Diploma student manages LKR 6,000 - 8,000 in live ad spend.', size: 10, gapAfter: 6 },
      { text: '- Bilingual Delivery: Practical instruction in English and Singlish for immediate comprehension.', size: 10, gapAfter: 6 },
      { text: '- Paid Agency Pods: Top graduates transition into 3-person pods inside ElevateX Digital & Talent.', size: 10, gapAfter: 16 },
      { text: 'The Self-Feeding ElevateX Flywheel:', size: 12, bold: true, gapAfter: 8 },
      { text: 'Stage 1 (Academy Lab): 12 weeks of hands-on AI creative, Meta CAPI, Google Ads & Looker Studio.', size: 10, gapAfter: 6 },
      { text: 'Stage 2 (Digital Agency Pods): Paid 3-person teams (Creative, Ads, Tracking) serving SMEs & global brands.', size: 10, gapAfter: 6 },
      { text: 'Stage 3 (IT Talent & Advisory): Direct placement at Sri Lankan IT firms or USD Remote Growth Pods.', size: 10, gapAfter: 14 },
      { text: 'Admissions & Batch 01 Cap:', size: 12, bold: true, gapAfter: 8 },
      { text: 'Founder\'s Batch is strictly capped at 20 seats to ensure weekly live campaign code/ad-account reviews.', size: 10, gapAfter: 6 },
    ],
    // Page 2: Track 1 Modules 1-4
    [
      { text: '02. 12-Week Flagship Diploma (Modules 1 to 4)', size: 16, bold: true, gapAfter: 12, color: [0, 0.4, 1] },
      { text: 'Module 1 (Weeks 1-2): Foundations of Modern Growth & Offer Engineering', size: 11.5, bold: true, gapAfter: 5 },
      { text: 'Topics: TOFU/MOFU/BOFU funnel architecture, customer avatar mapping, media buying vs boosting posts,', size: 9.5, gapAfter: 4 },
      { text: 'lead magnets, and conversion landing page frameworks.', size: 9.5, gapAfter: 4 },
      { text: 'Lab Deliverable: Complete customer avatar blueprint + live mobile-first conversion landing page.', size: 9.5, bold: true, gapAfter: 14, color: [0, 0.45, 0.65] },

      { text: 'Module 2 (Weeks 3-4): AI Creative Studio & Viral Content Production', size: 11.5, bold: true, gapAfter: 5 },
      { text: 'Topics: Direct-response copywriting (PAS, AIDA, Hook-Story-Offer) in English & Singlish with LLMs,', size: 9.5, gapAfter: 4 },
      { text: 'AI static creative variations, and high-retention vertical Reels/TikTok production in CapCut.', size: 9.5, gapAfter: 4 },
      { text: 'Lab Deliverable: 6 AI static ad variations + 3 short-form vertical video ads ready for split testing.', size: 9.5, bold: true, gapAfter: 14, color: [0, 0.45, 0.65] },

      { text: 'Module 3 (Weeks 5-7): Meta Ads Mastery — Facebook & Instagram (Live Budget Lab)', size: 11.5, bold: true, gapAfter: 5 },
      { text: 'Topics: Business Manager security, Domain Verification, Meta Pixel & Conversions API (CAPI),', size: 9.5, gapAfter: 4 },
      { text: 'Advantage+ vs manual CBO/ABO campaign structures, and scaling using Academy ad budget.', size: 9.5, gapAfter: 4 },
      { text: 'Lab Deliverable: Live Meta Lead Gen or Sales campaign with a documented 7-day optimization log.', size: 9.5, bold: true, gapAfter: 14, color: [0, 0.45, 0.65] },

      { text: 'Module 4 (Weeks 8-9): Google Ads & High-Intent Search Capture', size: 11.5, bold: true, gapAfter: 5 },
      { text: 'Topics: Commercial keyword research, match types, negative keyword hygiene, Quality Score,', size: 9.5, gapAfter: 4 },
      { text: 'Responsive Search Ads (RSAs), Performance Max (PMax), YouTube lead ads & Local SEO.', size: 9.5, gapAfter: 4 },
      { text: 'Lab Deliverable: Complete Google Search + Retargeting campaign structure with verified conversions.', size: 9.5, bold: true, gapAfter: 8, color: [0, 0.45, 0.65] },
    ],
    // Page 3: Track 1 Modules 5-7 + Capstone
    [
      { text: '03. 12-Week Flagship Diploma (Modules 5 to 7)', size: 16, bold: true, gapAfter: 12, color: [0, 0.4, 1] },
      { text: 'Module 5 (Week 10): TikTok Ads, LinkedIn B2B & Omnichannel Retargeting', size: 11.5, bold: true, gapAfter: 5 },
      { text: 'Topics: Spark Ads & creative velocity on TikTok Ads Manager, LinkedIn Account-Based Targeting for', size: 9.5, gapAfter: 4 },
      { text: 'B2B SaaS and IT companies, and multi-platform retargeting ladders.', size: 9.5, gapAfter: 4 },
      { text: 'Lab Deliverable: B2B LinkedIn campaign architecture or TikTok Spark Ad creative testing brief.', size: 9.5, bold: true, gapAfter: 14, color: [0, 0.45, 0.65] },

      { text: 'Module 6 (Week 11): Analytics, Attribution & Live Client Reporting', size: 11.5, bold: true, gapAfter: 5 },
      { text: 'Topics: Google Tag Manager (GTM) container setup, firing custom GA4 button/form/purchase events,', size: 9.5, gapAfter: 4 },
      { text: 'UTM naming governance, and building automated live Looker Studio executive dashboards.', size: 9.5, gapAfter: 4 },
      { text: 'Lab Deliverable: Live, shareable Looker Studio dashboard connected to real campaign telemetry.', size: 9.5, bold: true, gapAfter: 14, color: [0, 0.45, 0.65] },

      { text: 'Module 7 (Week 12): Capstone Pod Project, Freelancing & Career Launch', size: 11.5, bold: true, gapAfter: 5 },
      { text: 'Topics: Collaborating in a 3-person Agency Pod to audit a real local SME or global brand,', size: 9.5, gapAfter: 4 },
      { text: 'recording a 3-minute Loom video audit, pitching a 30-day growth roadmap & Notion portfolio.', size: 9.5, gapAfter: 4 },
      { text: 'Lab Deliverable: Verified Notion Portfolio + 3-minute client Loom audit + Pod placement review.', size: 9.5, bold: true, gapAfter: 16, color: [0, 0.45, 0.65] },

      { text: 'Graduation & Certification Requirements:', size: 12, bold: true, gapAfter: 6 },
      { text: '- Minimum 80% attendance in live weekend labs and weekly clinic sessions.', size: 10, gapAfter: 5 },
      { text: '- Completion of all 7 hands-on lab deliverables verified by senior ElevateX mentors.', size: 10, gapAfter: 5 },
    ],
    // Page 4: Bootcamps & B2B Corporate Track
    [
      { text: '04. 4-Week Intensive Bootcamps & 8-Week B2B Track', size: 16, bold: true, gapAfter: 12, color: [0, 0.4, 1] },
      { text: 'Bootcamp A (4 Weeks): Meta & TikTok Paid Acquisition Specialist', size: 11.5, bold: true, gapAfter: 5 },
      { text: 'Week 1: BM security, Pixel + CAPI deduplication. Week 2: AI UGC scripting & 3-sec hook testing.', size: 9.5, gapAfter: 4 },
      { text: 'Week 3: Live CBO scaling & bid strategies. Week 4: Automated ROAS optimization playbooks.', size: 9.5, gapAfter: 4 },
      { text: 'Deliverable: Live scaled Meta/TikTok ad account + creative testing matrix.', size: 9.5, bold: true, gapAfter: 14, color: [0, 0.45, 0.65] },

      { text: 'Bootcamp B (4 Weeks): Google Ads, Technical SEO & GEO', size: 11.5, bold: true, gapAfter: 5 },
      { text: 'Week 1: High-intent search & RSAs. Week 2: Performance Max & YouTube conversion funnels.', size: 9.5, gapAfter: 4 },
      { text: 'Week 3: Technical SEO audits, schema & Core Web Vitals. Week 4: Generative Engine Optimization (GEO).', size: 9.5, gapAfter: 4 },
      { text: 'Deliverable: Technical SEO/GEO audit + live Google Search/PMax campaign.', size: 9.5, bold: true, gapAfter: 14, color: [0, 0.45, 0.65] },

      { text: 'Bootcamp C (4 Weeks): Conversion Tracking, GA4 & Automation', size: 11.5, bold: true, gapAfter: 5 },
      { text: 'Week 1: GTM containers & server-side tagging. Week 2: GA4 custom events & UTM governance.', size: 9.5, gapAfter: 4 },
      { text: 'Week 3: Looker Studio dashboards. Week 4: HubSpot, Brevo & WhatsApp/Zapier lead nurture flows.', size: 9.5, gapAfter: 4 },
      { text: 'Deliverable: Automated CRM lead pipeline + live Looker Studio dashboard.', size: 9.5, bold: true, gapAfter: 14, color: [0, 0.45, 0.65] },

      { text: '8-Week B2B "Work & Learn" Corporate Sponsorship Track', size: 11.5, bold: true, gapAfter: 5 },
      { text: 'Weeks 1-2: Sponsoring company funnel audit. Weeks 3-4: Custom AI creative kit & Pixel/GA4 setup.', size: 9.5, gapAfter: 4 },
      { text: 'Weeks 5-8: Live campaign optimization on the company\'s own ad account + SOP manual handover.', size: 9.5, gapAfter: 4 },
    ],
    // Page 5: Tuition, Installments & Enrollment Steps
    [
      { text: '05. Tuition Plans, Discounts & Seat Reservation', size: 16, bold: true, gapAfter: 12, color: [0, 0.4, 1] },
      { text: 'Instant LKR 1,500 Discount applies automatically when paying via Direct Bank Transfer.', size: 10.5, bold: true, gapAfter: 12, color: [0, 0.45, 0.65] },

      { text: '12-Week Flagship Diploma Tuition Options (Includes LKR 6,000-8,000 Live Ad Spend):', size: 11, bold: true, gapAfter: 6 },
      { text: '- Founder\'s Batch Early-Bird (First 20 Seats): LKR 45,000 (LKR 43,500 via Bank Transfer)', size: 10, gapAfter: 5 },
      { text: '- Standard Full Payment: LKR 55,000 (LKR 53,500 via Bank Transfer)', size: 10, gapAfter: 5 },
      { text: '- 2-Installment Plan: LKR 58,000 total (LKR 30,000 Reg + LKR 28,000 at Week 5)', size: 10, gapAfter: 5 },
      { text: '- 3-Month Easy Plan: LKR 60,000 total (LKR 22,000 Reg + LKR 19,000 Wk 5 + LKR 19,000 Wk 9)', size: 10, gapAfter: 12 },

      { text: 'Bootcamp & Corporate Sponsorship Rates:', size: 11, bold: true, gapAfter: 6 },
      { text: '- 4-Week Specialization Bootcamps (Track A, B, or C): LKR 25,000 (LKR 23,500 Bank Transfer)', size: 10, gapAfter: 5 },
      { text: '- 8-Week B2B Corporate Seat: LKR 45,000 / employee (LKR 40,000 per seat for 2+ staff)', size: 10, gapAfter: 14 },

      { text: 'How to Reserve Your Batch 01 Seat:', size: 11, bold: true, gapAfter: 6 },
      { text: '1. Submit the online seat reservation form at elevatex.lk/academy.', size: 10, gapAfter: 5 },
      { text: '2. Lock your seat with a LKR 10,000 deposit (deducted from your first payment) or full tuition.', size: 10, gapAfter: 5 },
      { text: '3. Pay via Sampath Bank PLC (ElevateX Holdings Pvt Ltd) or PayHere Online Checkout.', size: 10, gapAfter: 5 },
      { text: '4. Receive instant Google Classroom, Notion Syllabus & WhatsApp Cohort onboarding.', size: 10, gapAfter: 5 },
    ],
  ];

  // Build PDF objects cleanly
  const objects: string[] = [];
  const pageObjectIds: number[] = [];
  const contentObjectIds: number[] = [];

  // 1: Catalog, 2: Pages, 3: Font Regular, 4: Font Bold
  const firstPageId = 5;
  pages.forEach((_, i) => {
    pageObjectIds.push(firstPageId + i * 2);
    contentObjectIds.push(firstPageId + i * 2 + 1);
  });

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>\nendobj\n`);
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');

  pages.forEach((lines, i) => {
    const pageId = pageObjectIds[i];
    const contentId = contentObjectIds[i];
    const stream = buildPageStream(lines, i + 1);

    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentId} 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`
    );
  });

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ElevateX_Batch01_5Page_Syllabus.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
