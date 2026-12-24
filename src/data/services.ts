export type ServiceCategoryId =
  | "all"
  | "gst-services"
  | "income-tax-tds"
  | "accounting"
  | "company-registration"
  | "financial-consulting"
  | "licenses-registrations"
  | "trademark"
  | "iso"
  | "digital-web-app"
  | "others";

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  iconName:
    | "LayoutGrid"
    | "ReceiptText"
    | "Calculator"
    | "BookOpenCheck"
    | "Building2"
    | "TrendingUp"
    | "ShieldCheck"
    | "Award"
    | "BadgeCheck"
    | "Globe"
    | "Briefcase";
}

export interface ServiceProcessStep {
  title: string;
  description: string;
  duration: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ComplianceService {
  slug: string;
  title: string;
  category: Exclude<ServiceCategoryId, "all">;
  categoryLabel: string;
  shortDescription: string;
  startingPrice: number;
  priceUnit?: string;
  govtFeeNote: string;
  estimatedTimeline: string;
  turnaroundDays: number;
  popularBadge: boolean;
  badgeText?: string;
  keywords: string[];
  overview: string;
  whatsIncluded: string[];
  documentsRequired: string[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFaq[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "all",
    label: "ALL",
    shortLabel: "ALL",
    description: "Browse all 38 compliance, tax, licensing, and business services.",
    iconName: "LayoutGrid",
  },
  {
    id: "gst-services",
    label: "GST Related Services",
    shortLabel: "GST Services",
    description: "Registration, monthly/quarterly returns, LUT, amendments, and notice replies.",
    iconName: "ReceiptText",
  },
  {
    id: "income-tax-tds",
    label: "Income Tax & TDS Filing",
    shortLabel: "Income Tax & TDS",
    description: "ITR filing, 24Q/26Q TDS compliance, tax audits, and scrutiny notice defense.",
    iconName: "Calculator",
  },
  {
    id: "accounting",
    label: "Accounting",
    shortLabel: "Accounting",
    description: "Tally/Zoho bookkeeping, Balance Sheet, P&L statements, and virtual accountants.",
    iconName: "BookOpenCheck",
  },
  {
    id: "company-registration",
    label: "Company Registration",
    shortLabel: "Company Reg",
    description: "Pvt Ltd, LLP, OPC, Partnership, Proprietorship, and Section 8 NGO setup.",
    iconName: "Building2",
  },
  {
    id: "financial-consulting",
    label: "Financial Consulting & Planning",
    shortLabel: "Financial Consulting",
    description: "Bank loan CMA reports, working capital advisory, and pitch valuations.",
    iconName: "TrendingUp",
  },
  {
    id: "licenses-registrations",
    label: "Licenses & Registrations",
    shortLabel: "Licenses",
    description: "FSSAI, Udyam/MSME, Shop & Establishment, Trade License, IEC, PF & ESIC.",
    iconName: "ShieldCheck",
  },
  {
    id: "trademark",
    label: "Trademark",
    shortLabel: "Trademark",
    description: "Brand search, TM filing, objection replies, and 10-year renewals.",
    iconName: "Award",
  },
  {
    id: "iso",
    label: "ISO",
    shortLabel: "ISO",
    description: "ISO 9001:2015, ISO 14001, and ISO 22000 quality certification assistance.",
    iconName: "BadgeCheck",
  },
  {
    id: "digital-web-app",
    label: "Domain Name, Business Websites & App",
    shortLabel: "Web & App",
    description: "Business domains, responsive websites, e-commerce stores, and mobile apps.",
    iconName: "Globe",
  },
  {
    id: "others",
    label: "Others",
    shortLabel: "Others",
    description: "Class 3 DSC, PAN/TAN applications, and custom legal agreement drafting.",
    iconName: "Briefcase",
  },
];

export const SERVICES: ComplianceService[] = [
  // =========================================================================
  // 1. GST Related Services (5)
  // =========================================================================
  {
    slug: "new-gst-registration",
    title: "New GST Registration",
    category: "gst-services",
    categoryLabel: "GST Related Services",
    shortDescription:
      "End-to-end GSTIN application with HSN/SAC mapping, Aadhaar authentication, and local officer follow-up.",
    startingPrice: 999,
    govtFeeNote: "Govt fee: Nil (Professional filing fee only)",
    estimatedTimeline: "3–7 Working Days",
    turnaroundDays: 5,
    popularBadge: true,
    badgeText: "Most Popular",
    keywords: ["gst", "gstin", "gst reg", "new gst", "tax registration", "indirect tax"],
    overview:
      "Mandatory for businesses exceeding statutory turnover thresholds, inter-state suppliers, and e-commerce sellers. Our local compliance team validates your principal place of business documents, maps the correct HSN/SAC codes, and handles Aadhaar e-KYC and any officer clarification notices until your GSTIN certificate is issued.",
    whatsIncluded: [
      "Eligibility check & HSN/SAC code classification",
      "Preparation & filing of Form GST REG-01",
      "Aadhaar authentication & TRN tracking",
      "Clarification reply support (if queried by officer)",
      "GSTIN Certificate & welcome compliance kit",
    ],
    documentsRequired: [
      "PAN & Aadhaar of Proprietor / Partners / Directors",
      "Passport-size photograph",
      "Electricity bill / Property tax receipt of office",
      "Rent Agreement / Owner NOC (if rented or shared)",
      "Cancelled cheque or bank statement",
      "Certificate of Incorporation / Partnership Deed (if applicable)",
    ],
    processSteps: [
      {
        title: "Document Check on WhatsApp",
        description: "Send photos/PDFs to your matched local service point for quick pre-verification.",
        duration: "Day 1",
      },
      {
        title: "REG-01 Filing & TRN",
        description: "Application submitted on GST portal with accurate state jurisdiction mapping.",
        duration: "Day 1–2",
      },
      {
        title: "Aadhaar Authentication",
        description: "Quick OTP-based e-KYC confirmation by proprietor or authorized signatory.",
        duration: "Day 2",
      },
      {
        title: "GSTIN Approval",
        description: "Department verification, query response (if any), and final certificate delivery.",
        duration: "Day 3–7",
      },
    ],
    faqs: [
      {
        question: "Is there any government fee for GST registration?",
        answer: "No. The Government of India does not charge any statutory fee for applying for a GSTIN. You only pay the transparent professional assistance fee.",
      },
      {
        question: "Can I register using my residential address?",
        answer: "Yes, a residential address can be used as the principal place of business with a recent electricity bill and a simple No Objection Certificate (NOC) from the property owner.",
      },
      {
        question: "Will your local center help if the GST officer asks for clarification?",
        answer: "Yes. Our local center drafts and files REG-04 clarification responses without making you navigate portal notices alone.",
      },
    ],
  },
  {
    slug: "gst-return-filing",
    title: "Monthly/Quarterly GST Return Filing (GSTR-1 & 3B)",
    category: "gst-services",
    categoryLabel: "GST Related Services",
    shortDescription:
      "Accurate GSTR-1, GSTR-3B, and ITC reconciliation against GSTR-2B to prevent late fees and notices.",
    startingPrice: 499,
    priceUnit: "/ month",
    govtFeeNote: "Govt late fees (if overdue) paid directly at actuals",
    estimatedTimeline: "24–48 Hours",
    turnaroundDays: 2,
    popularBadge: true,
    badgeText: "Best Value",
    keywords: ["gstr1", "gstr3b", "gst return", "monthly gst", "qrmp", "itc reconciliation"],
    overview:
      "Stay penalty-free with dedicated monthly or QRMP quarterly GST return filing. We collect your sales and purchase sheets right over WhatsApp, reconcile input tax credit (ITC) with GSTR-2B so you never lose eligible credit, and share filed acknowledgments every cycle.",
    whatsIncluded: [
      "Sales register verification & GSTR-1 preparation",
      "GSTR-2B vs Purchase Register ITC reconciliation",
      "Tax liability calculation & GSTR-3B filing",
      "Challan generation support (PMT-06 if applicable)",
      "Monthly reminder & ARN filing summary on WhatsApp",
    ],
    documentsRequired: [
      "GST Portal login credentials",
      "Sales invoice summary (Excel / Tally / Zoho)",
      "Purchase invoice register for ITC claim",
      "Bank statement (for verification if required)",
      "Credit / Debit note details, if issued",
    ],
    processSteps: [
      {
        title: "Share Monthly Invoices",
        description: "Upload Excel or invoice images via WhatsApp to your local accountant.",
        duration: "Before 7th",
      },
      {
        title: "Reconciliation & Tax Working",
        description: "We match GSTR-2B credits and confirm payable tax before filing.",
        duration: "1 Day",
      },
      {
        title: "GSTR-1 & 3B Submission",
        description: "Returns filed via EVC/DSC with official acknowledgment shared immediately.",
        duration: "Within 48 hrs",
      },
    ],
    faqs: [
      {
        question: "Do I need to file GST returns if I have zero sales?",
        answer: "Yes. Nil GSTR-1 and GSTR-3B returns are mandatory even with zero turnover to avoid daily late fees and GSTIN cancellation.",
      },
      {
        question: "Do you handle QRMP quarterly filing?",
        answer: "Yes, we support both regular monthly filers and QRMP scheme businesses (IFF + quarterly GSTR-1/3B).",
      },
    ],
  },
  {
    slug: "gst-lut-filing",
    title: "GST LUT Filing",
    category: "gst-services",
    categoryLabel: "GST Related Services",
    shortDescription:
      "Annual Letter of Undertaking (Form RFD-11) for exporters & SaaS teams to supply zero-rated without paying IGST.",
    startingPrice: 999,
    govtFeeNote: "Govt fee: Nil",
    estimatedTimeline: "1–2 Working Days",
    turnaroundDays: 2,
    popularBadge: false,
    keywords: ["lut", "export gst", "rfd-11", "zero rated", "saas export"],
    overview:
      "If you export goods, services, IT/SaaS solutions, or supply to SEZ units, filing a Letter of Undertaking (LUT) lets you raise invoices without blocking working capital in upfront IGST payments.",
    whatsIncluded: [
      "Previous year compliance & eligibility check",
      "Form GST RFD-11 preparation with witness details",
      "Online submission via EVC or DSC",
      "LUT ARN acknowledgment certificate delivery",
    ],
    documentsRequired: [
      "Active GSTIN & portal login",
      "Authorized signatory PAN & Aadhaar",
      "Details of two witnesses (Name, Address, Occupation)",
      "Previous financial year LUT copy (if renewed)",
    ],
    processSteps: [
      {
        title: "Submit Basic Details",
        description: "Share witness names and GST access details on WhatsApp.",
        duration: "Day 1",
      },
      {
        title: "Draft & File RFD-11",
        description: "Our tax specialist prepares and submits the undertaking.",
        duration: "Day 1–2",
      },
      {
        title: "ARN Delivered",
        description: "Valid LUT reference number ready for printing on export invoices.",
        duration: "Day 2",
      },
    ],
    faqs: [
      {
        question: "How long is a GST LUT valid?",
        answer: "An LUT is valid for one full financial year (April 1 to March 31) and must be renewed annually before issuing zero-rated invoices.",
      },
    ],
  },
  {
    slug: "gst-amendment-cancellation",
    title: "GST Amendment / Cancellation",
    category: "gst-services",
    categoryLabel: "GST Related Services",
    shortDescription:
      "Update address, trade name, bank details, or close your GST registration cleanly with final GSTR-10.",
    startingPrice: 1199,
    govtFeeNote: "Govt fee: Nil",
    estimatedTimeline: "3–10 Working Days",
    turnaroundDays: 6,
    popularBadge: false,
    keywords: ["gst amendment", "gst cancellation", "gstr-10", "address change gst", "close gst"],
    overview:
      "Whether you moved offices, changed authorized signatories, or shut down business operations, our experts handle both Core and Non-Core GST amendments as well as voluntary cancellation (REG-16) and final return guidance.",
    whatsIncluded: [
      "Core / Non-Core field amendment filing",
      "Address / director / bank update verification",
      "Voluntary cancellation application (Form REG-16)",
      "Stock ITC reversal assessment for closures",
      "Officer query follow-up until approved",
    ],
    documentsRequired: [
      "GST login credentials",
      "Supporting proof for change (new rent agreement / utility bill / board resolution)",
      "Pending return confirmation (for cancellation)",
      "Closing stock & asset valuation summary (for cancellation)",
    ],
    processSteps: [
      {
        title: "Review Change or Closure Reason",
        description: "We confirm core vs non-core impact and pending return obligations.",
        duration: "Day 1",
      },
      {
        title: "Application Filing",
        description: "Submission of amendment or REG-16 cancellation form with proofs.",
        duration: "Day 2",
      },
      {
        title: "Department Order",
        description: "Tracking until revised certificate or cancellation order is issued.",
        duration: "Day 3–10",
      },
    ],
    faqs: [
      {
        question: "Do I need to file GSTR-10 after GST cancellation?",
        answer: "Yes, a final return in Form GSTR-10 must be filed within 3 months of cancellation order to avoid late fees.",
      },
    ],
  },
  {
    slug: "gst-notice-reply",
    title: "GST Notice Reply",
    category: "gst-services",
    categoryLabel: "GST Related Services",
    shortDescription:
      "CA-drafted legal replies for ASMT-10, DRC-01, GSTR-2B mismatch, and registration suspension notices.",
    startingPrice: 2499,
    govtFeeNote: "Govt fee: Nil (Any tax demand payable directly by taxpayer)",
    estimatedTimeline: "2–5 Working Days",
    turnaroundDays: 3,
    popularBadge: false,
    badgeText: "CA Led",
    keywords: ["gst notice", "asmt-10", "drc-01", "gst scrutiny", "itc mismatch"],
    overview:
      "Received a GST notice or mismatch alert? Do not ignore statutory deadlines. Our senior Chartered Accountants and tax advocates examine the notice, reconcile supporting ledgers, and draft legally sound replies backed by GST Act provisions.",
    whatsIncluded: [
      "Detailed notice review & risk assessment call",
      "ITC / turnover reconciliation working sheet",
      "Legal reply drafting by CA / GST specialist",
      "Online portal filing with annexures & proof",
      "Post-filing status tracking on WhatsApp",
    ],
    documentsRequired: [
      "Copy of GST Notice / SCN (PDF)",
      "GST Portal credentials",
      "Relevant period GSTR-1, 3B, 2B & purchase invoices",
      "Tax payment challans / bank proofs",
    ],
    processSteps: [
      {
        title: "Urgent Notice Review",
        description: "Share the notice PDF on WhatsApp; we check the due date immediately.",
        duration: "Within 4 hrs",
      },
      {
        title: "Ledger Reconciliation",
        description: "Verify invoices, HSN codes, and supplier filing status.",
        duration: "Day 1–2",
      },
      {
        title: "Draft & Portal Submission",
        description: "CA-reviewed reply approved by you and filed online before deadline.",
        duration: "Day 2–5",
      },
    ],
    faqs: [
      {
        question: "What happens if I miss a GST notice deadline?",
        answer: "Missing a reply deadline can trigger ex-parte demand orders, interest, penalties, or even suspension of your GSTIN and bank attachment.",
      },
    ],
  },

  // =========================================================================
  // 2. Income Tax & TDS Filing (4)
  // =========================================================================
  {
    slug: "itr-filing",
    title: "ITR Filing (Salaried & Business)",
    category: "income-tax-tds",
    categoryLabel: "Income Tax & TDS Filing",
    shortDescription:
      "Expert-assisted ITR-1 to ITR-4 filing with AIS/26AS verification, deduction planning, and refund tracking.",
    startingPrice: 699,
    govtFeeNote: "Govt fee: Nil (Self-assessment tax, if any, at actuals)",
    estimatedTimeline: "1–3 Working Days",
    turnaroundDays: 2,
    popularBadge: true,
    badgeText: "Popular",
    keywords: ["itr", "income tax", "itr filing", "form 16", "tax return", "salaried itr", "business itr"],
    overview:
      "File your personal, professional, or business Income Tax Return accurately with complete AIS, TIS, and Form 26AS cross-verification. Our tax experts maximize legitimate deductions under the Old or New Tax Regime so you receive maximum eligible refunds quickly.",
    whatsIncluded: [
      "Old vs New Tax Regime comparison",
      "AIS, TIS & Form 26AS reconciliation",
      "Capital gains / rental / business income computation",
      "Return filing & e-Verification guidance",
      "ITR-V acknowledgment PDF delivered on WhatsApp",
    ],
    documentsRequired: [
      "PAN & Aadhaar card",
      "Form 16 / Salary slips (for salaried)",
      "Bank statements for the financial year",
      "80C / 80D / Home loan interest proofs (if Old Regime)",
      "Profit & Loss / sales summary (for business/freelancers)",
    ],
    processSteps: [
      {
        title: "Share Income Documents",
        description: "Send Form 16 or business summary safely to your local tax center.",
        duration: "Day 1",
      },
      {
        title: "Tax Computation Review",
        description: "Approve the final draft and regime comparison before filing.",
        duration: "Day 1–2",
      },
      {
        title: "E-Filing & ITR-V",
        description: "Return filed and e-verified via Aadhaar OTP with confirmation copy.",
        duration: "Day 2–3",
      },
    ],
    faqs: [
      {
        question: "Can you help decide between the Old and New Tax Regime?",
        answer: "Yes! We compute your exact tax payable under both regimes before filing and recommend the lower-tax option.",
      },
    ],
  },
  {
    slug: "tds-return-filing",
    title: "TDS Return Filing (24Q / 26Q)",
    category: "income-tax-tds",
    categoryLabel: "Income Tax & TDS Filing",
    shortDescription:
      "Quarterly TDS deduction verification, FVU validation, Form 24Q/26Q filing, and Form 16/16A issuance.",
    startingPrice: 999,
    priceUnit: "/ quarter",
    govtFeeNote: "Govt fee: Nil (TDS challan deposited by deductor)",
    estimatedTimeline: "2–4 Working Days",
    turnaroundDays: 3,
    popularBadge: false,
    keywords: ["tds", "24q", "26q", "form 16a", "traces", "tds return"],
    overview:
      "Ensure error-free quarterly TDS compliance for employee salaries (24Q) and vendor/professional payments (26Q). Avoid ₹200/day late fees under Section 234E and keep vendor Form 26AS clean.",
    whatsIncluded: [
      "TAN & challan verification (OLTAS)",
      "PAN validation to avoid higher 20% deduction errors",
      "FVU file preparation & e-TDS return filing",
      "Receipt delivery & Form 16/16A generation guidance",
    ],
    documentsRequired: [
      "TAN number & TRACES/IT Portal login",
      "TDS payment challan copies (CIN details)",
      "Deductee list (Name, PAN, Section, Amount, Date)",
      "Previous quarter filing receipt (PRN)",
    ],
    processSteps: [
      {
        title: "Submit Challans & Sheet",
        description: "Share quarterly payment details with our TDS desk.",
        duration: "Day 1",
      },
      {
        title: "Validation & FVU Build",
        description: "We validate PANs and match challan amounts accurately.",
        duration: "Day 2",
      },
      {
        title: "Filing & Receipt",
        description: "Return filed on portal with token number delivered on WhatsApp.",
        duration: "Day 2–4",
      },
    ],
    faqs: [
      {
        question: "What are the quarterly TDS return due dates?",
        answer: "Q1 (Apr–Jun): July 31 | Q2 (Jul–Sep): Oct 31 | Q3 (Oct–Dec): Jan 31 | Q4 (Jan–Mar): May 31.",
      },
    ],
  },
  {
    slug: "tax-audit-support",
    title: "Tax Audit Support",
    category: "income-tax-tds",
    categoryLabel: "Income Tax & TDS Filing",
    shortDescription:
      "Comprehensive Section 44AB tax audit coordination, Form 3CA/3CB-3CD documentation, and ledger review.",
    startingPrice: 7999,
    govtFeeNote: "Govt fee: Nil (Audit fee scales with turnover & transaction volume)",
    estimatedTimeline: "7–15 Working Days",
    turnaroundDays: 10,
    popularBadge: false,
    badgeText: "CA Certified",
    keywords: ["tax audit", "44ab", "3cd", "ca audit", "chartered accountant"],
    overview:
      "If your business turnover or professional receipts cross Section 44AB limits, our empanelled Chartered Accountants help prepare compliant books, verify GST-to-Income Tax reconciliations, and coordinate statutory Form 3CA/3CB & 3CD filings.",
    whatsIncluded: [
      "Turnover threshold & clause applicability review",
      "Tally/Zoho ledger scrutiny & TDS compliance check",
      "GST vs Books revenue reconciliation",
      "Form 3CA/3CB-3CD draft coordination",
      "ITR-3 / ITR-5 / ITR-6 filing support",
    ],
    documentsRequired: [
      "Complete books of accounts (Tally / Zoho backup)",
      "Bank statements for all business accounts",
      "Fixed asset register & loan statements",
      "GST & TDS returns filed during the year",
      "Prior year audit report & balance sheet",
    ],
    processSteps: [
      {
        title: "Scoping & Data Collection",
        description: "Local CA reviews transaction count and shares audit checklist.",
        duration: "Day 1–2",
      },
      {
        title: "Ledger Verification",
        description: "Scrutiny of expenses, cash limits, TDS, and reconciliations.",
        duration: "Day 3–10",
      },
      {
        title: "Report Filing & Sign-off",
        description: "Form 3CD uploaded and accepted with ITR submission.",
        duration: "Day 11–15",
      },
    ],
    faqs: [
      {
        question: "Who requires a tax audit under Section 44AB?",
        answer: "Businesses generally need a tax audit if turnover exceeds ₹1 crore (₹10 crore if 95%+ transactions are digital), or professionals exceeding ₹50 lakh (₹75 lakh for 95%+ digital receipts).",
      },
    ],
  },
  {
    slug: "income-tax-notice-management",
    title: "Income Tax Notice Management",
    category: "income-tax-tds",
    categoryLabel: "Income Tax & TDS Filing",
    shortDescription:
      "Response drafting for Section 143(1), 139(9), 148, and high-value transaction compliance notices.",
    startingPrice: 1999,
    govtFeeNote: "Govt fee: Nil",
    estimatedTimeline: "3–7 Working Days",
    turnaroundDays: 4,
    popularBadge: false,
    keywords: ["income tax notice", "143(1)", "139(9)", "148", "defective return", "ais mismatch"],
    overview:
      "Get calm, expert representation for Income Tax portal notices, defective return alerts, refund mismatches, or high-value transaction queries. Our CA team prepares accurate written submissions supported by bank and ledger proofs.",
    whatsIncluded: [
      "Notice type & legal implication explanation",
      "AIS/26AS & ITR reconciliation audit",
      "Written response / revised return preparation",
      "E-Proceedings portal filing & confirmation",
    ],
    documentsRequired: [
      "Income Tax Notice PDF & DIN number",
      "IT Portal login credentials",
      "Copy of original ITR & computation sheet",
      "Supporting proofs (bank statement, sale deed, Form 16)",
    ],
    processSteps: [
      {
        title: "Notice Triage",
        description: "Send the notice PDF on WhatsApp for quick expert diagnosis.",
        duration: "Within 6 hrs",
      },
      {
        title: "Evidence Compilation",
        description: "Collect supporting documents and verify figures against AIS.",
        duration: "Day 1–3",
      },
      {
        title: "Response Submission",
        description: "File response online through e-Proceedings before due date.",
        duration: "Day 3–7",
      },
    ],
    faqs: [
      {
        question: "What does a Section 143(1) intimation mean?",
        answer: "It is an automated processing summary showing either no demand, a refund, or a minor tax demand due to arithmetic or TDS credit mismatches.",
      },
    ],
  },

  // =========================================================================
  // 3. Accounting (3)
  // =========================================================================
  {
    slug: "monthly-bookkeeping",
    title: "Monthly Bookkeeping & Tally/Zoho Maintenance",
    category: "accounting",
    categoryLabel: "Accounting",
    shortDescription:
      "Day-to-day voucher entry, bank reconciliation, and clean cloud books in Tally Prime or Zoho Books.",
    startingPrice: 1999,
    priceUnit: "/ month",
    govtFeeNote: "Software license (if needed) billed separately at actuals",
    estimatedTimeline: "Monthly Retainer",
    turnaroundDays: 3,
    popularBadge: true,
    keywords: ["bookkeeping", "tally", "zoho books", "accounting", "bank reconciliation"],
    overview:
      "Keep your financial records investor-ready and audit-proof year-round. Our trained accountants record sales, purchases, expenses, and bank entries in Tally Prime or Zoho Books with monthly MIS snapshots delivered on WhatsApp.",
    whatsIncluded: [
      "Sales, purchase & expense voucher entry",
      "Monthly bank & payment gateway reconciliation",
      "Debtors / Creditors ageing report",
      "GST-aligned ledger classification",
      "Monthly summary P&L snapshot on WhatsApp",
    ],
    documentsRequired: [
      "Sales & purchase invoices (WhatsApp / email / Drive)",
      "Monthly bank statements (Excel/PDF)",
      "Expense receipts & petty cash summary",
      "Existing Tally / Zoho access (if migrating)",
    ],
    processSteps: [
      {
        title: "Chart of Accounts Setup",
        description: "Align Tally/Zoho ledgers to your business model and GST rates.",
        duration: "Week 1",
      },
      {
        title: "Regular Data Sync",
        description: "Send bills weekly or monthly via a dedicated WhatsApp group.",
        duration: "Ongoing",
      },
      {
        title: "Monthly Close & MIS",
        description: "Reconciled books and simple profit/expense summary every month.",
        duration: "By 10th",
      },
    ],
    faqs: [
      {
        question: "Can you clean up backlogged books from previous months?",
        answer: "Yes, we offer catch-up bookkeeping for past quarters or full financial years.",
      },
    ],
  },
  {
    slug: "balance-sheet-pnl-preparation",
    title: "Balance Sheet & P&L Preparation",
    category: "accounting",
    categoryLabel: "Accounting",
    shortDescription:
      "Clean, bank-ready Balance Sheet, Profit & Loss, and Trial Balance for loans, tenders, and annual filings.",
    startingPrice: 2999,
    govtFeeNote: "CA certification (if required for bank/tender) quoted transparently",
    estimatedTimeline: "3–5 Working Days",
    turnaroundDays: 4,
    popularBadge: false,
    keywords: ["balance sheet", "profit and loss", "p&l", "financial statements", "trial balance"],
    overview:
      "Need formal financial statements for a bank loan, government tender, visa application, or income tax return? We prepare accurately formatted Balance Sheets, P&L statements, and schedules aligned with Indian accounting standards.",
    whatsIncluded: [
      "Trial Balance finalization & closing entries",
      "Statement of Profit & Loss preparation",
      "Balance Sheet with depreciation & loan schedules",
      "Cash flow summary & ratios (if requested)",
    ],
    documentsRequired: [
      "Full-year bank statements",
      "Sales & purchase summaries / GST returns",
      "Loan sanction & interest certificates",
      "Previous year Balance Sheet (if available)",
    ],
    processSteps: [
      {
        title: "Document Review",
        description: "Verify bank balances, opening balances, and revenue data.",
        duration: "Day 1",
      },
      {
        title: "Draft Financial Statements",
        description: "Prepare Trial Balance, P&L, and Balance Sheet for review.",
        duration: "Day 2–4",
      },
      {
        title: "Final PDF Delivery",
        description: "Deliver clean statements (plus CA certification if opted).",
        duration: "Day 4–5",
      },
    ],
    faqs: [
      {
        question: "Can these statements be used for bank loans?",
        answer: "Yes, we format them strictly as banks expect and coordinate CA attestation/UDIN whenever the lender asks for certified copies.",
      },
    ],
  },
  {
    slug: "virtual-accountant-retainer",
    title: "Virtual Accountant Retainer",
    category: "accounting",
    categoryLabel: "Accounting",
    shortDescription:
      "Dedicated remote accountant + CA supervision handling books, GST, TDS, payroll, and founder MIS.",
    startingPrice: 4999,
    priceUnit: "/ month",
    govtFeeNote: "Custom packages available for high-volume SMEs",
    estimatedTimeline: "Dedicated Ongoing",
    turnaroundDays: 2,
    popularBadge: false,
    badgeText: "All-in-One",
    keywords: ["virtual accountant", "virtual cfo", "retainer", "payroll", "sme accounting"],
    overview:
      "Skip the cost and churn of hiring a full-time in-house accountant. Get a dedicated regional accountant overseen by a Chartered Accountant covering bookkeeping, GST, TDS, basic payroll, and cash flow MIS on one predictable monthly retainer.",
    whatsIncluded: [
      "Dedicated regional accountant on WhatsApp & call",
      "Monthly bookkeeping & reconciliations",
      "GST (GSTR-1 & 3B) + Quarterly TDS coordination",
      "Monthly cash flow & profitability MIS review call",
      "In-person quarterly review option at your local center",
    ],
    documentsRequired: [
      "Business registration & GST/TAN details",
      "Bank & payment gateway statements",
      "Invoices & payroll sheet",
    ],
    processSteps: [
      {
        title: "Onboarding Call",
        description: "Meet your assigned local accountant & map monthly deadlines.",
        duration: "Day 1",
      },
      {
        title: "System Setup",
        description: "Establish WhatsApp document workflow & cloud software access.",
        duration: "Day 2–5",
      },
      {
        title: "Recurring Compliance",
        description: "Hands-free monthly filings and executive financial snapshots.",
        duration: "Every Month",
      },
    ],
    faqs: [
      {
        question: "Can I meet my accountant in person?",
        answer: "Yes! That is our phygital advantage — you can schedule a review at our nearest state service point whenever needed.",
      },
    ],
  },

  // =========================================================================
  // 4. Company Registration (6) — Embeds MCA Name Search Widget!
  // =========================================================================
  {
    slug: "private-limited-company-registration",
    title: "Private Limited (Pvt Ltd) Registration",
    category: "company-registration",
    categoryLabel: "Company Registration",
    shortDescription:
      "Complete MCA incorporation with Name Approval, DIN, DSC, MOA/AOA, PAN, TAN & Incorporation Certificate.",
    startingPrice: 6999,
    govtFeeNote: "Govt fee & state stamp duty vary by state & share capital (shared transparently on WhatsApp)",
    estimatedTimeline: "7–12 Working Days",
    turnaroundDays: 10,
    popularBadge: true,
    badgeText: "Most Popular",
    keywords: ["pvt ltd", "private limited", "company registration", "incorporation", "mca", "startup"],
    overview:
      "The gold-standard structure for high-growth startups, funded ventures, and scalable SMEs in India. Enjoy limited liability, strong investor credibility, and seamless equity issuance. Check your desired company name right below before connecting with your local center.",
    whatsIncluded: [
      "MCA Name availability check & RUN/SPICe+ Part A reservation",
      "2 Class 3 Digital Signature Certificates (DSC)",
      "Director Identification Numbers (DIN) for up to 2 directors",
      "Drafting of MOA, AOA & Incorporation forms (SPICe+ Part B)",
      "Certificate of Incorporation (COI), PAN & TAN",
      "PF, ESIC & Bank account opening assistance",
    ],
    documentsRequired: [
      "PAN & Aadhaar of all Directors (minimum 2)",
      "Passport-size photographs of Directors",
      "Address proof of Directors (Bank statement / Utility bill)",
      "Registered office electricity bill (not older than 2 months)",
      "Rent Agreement & Owner NOC (for rented premises)",
      "Mobile number & email linked to Aadhaar",
    ],
    processSteps: [
      {
        title: "Name Search & Reservation",
        description: "Test unique names using our MCA tool and reserve via SPICe+ Part A.",
        duration: "Day 1–2",
      },
      {
        title: "DSC & Document Drafting",
        description: "Issue Director DSCs and draft customized MOA & AOA objects.",
        duration: "Day 3–5",
      },
      {
        title: "SPICe+ Filing with MCA",
        description: "Submit incorporation package along with state stamp duty.",
        duration: "Day 6–8",
      },
      {
        title: "COI, PAN & TAN Issued",
        description: "Receive your official company kit and bank opening support.",
        duration: "Day 9–12",
      },
    ],
    faqs: [
      {
        question: "How many directors are needed for a Private Limited Company?",
        answer: "A minimum of 2 directors and 2 shareholders are required (the same 2 individuals can hold both roles). At least 1 director must be a resident of India.",
      },
      {
        question: "Is minimum paid-up capital required?",
        answer: "No mandatory minimum capital is prescribed by law. Many startups begin with ₹1,00,000 authorized capital.",
      },
      {
        question: "Why do total incorporation charges vary by state?",
        answer: "Each Indian state levies its own stamp duty on MOA/AOA. Your matched local center shares the exact state stamp duty table before you proceed.",
      },
    ],
  },
  {
    slug: "llp-registration",
    title: "LLP Registration",
    category: "company-registration",
    categoryLabel: "Company Registration",
    shortDescription:
      "Flexible Limited Liability Partnership with low annual compliance — ideal for professionals & bootstrapped firms.",
    startingPrice: 4999,
    govtFeeNote: "Govt fee & LLP agreement stamp duty billed transparently at actuals",
    estimatedTimeline: "8–14 Working Days",
    turnaroundDays: 11,
    popularBadge: true,
    badgeText: "Startup Favorite",
    keywords: ["llp", "limited liability partnership", "llp registration", "mca", "partnership"],
    overview:
      "Combine the operational flexibility of a partnership with limited liability protection. An LLP has lower statutory compliance and audit thresholds than a Pvt Ltd company, making it ideal for agencies, consultancies, and family businesses.",
    whatsIncluded: [
      "Name search & RUN-LLP reservation",
      "2 Designated Partner DSCs & DPINs",
      "FiLLiP incorporation filing",
      "Certificate of Incorporation, PAN & TAN",
      "Custom LLP Agreement drafting (Form 3)",
    ],
    documentsRequired: [
      "PAN & Aadhaar of minimum 2 Designated Partners",
      "Passport-size photo & bank statement of partners",
      "Registered office electricity bill",
      "Rent Agreement / Property NOC",
    ],
    processSteps: [
      {
        title: "Name Reservation (RUN-LLP)",
        description: "Verify and reserve your preferred LLP name with ROC.",
        duration: "Day 1–2",
      },
      {
        title: "Partner DSC & FiLLiP",
        description: "Apply DSCs and file the unified FiLLiP incorporation form.",
        duration: "Day 3–8",
      },
      {
        title: "COI & LLP Agreement",
        description: "Receive COI and execute LLP Agreement within 30 days.",
        duration: "Day 9–14",
      },
    ],
    faqs: [
      {
        question: "Is audit mandatory for an LLP?",
        answer: "An LLP requires statutory audit only if annual turnover exceeds ₹40 lakh or total capital contribution exceeds ₹25 lakh.",
      },
    ],
  },
  {
    slug: "one-person-company-registration",
    title: "One Person Company (OPC)",
    category: "company-registration",
    categoryLabel: "Company Registration",
    shortDescription:
      "Solo founder corporate entity offering limited liability, single ownership, and easy Pvt Ltd conversion.",
    startingPrice: 5999,
    govtFeeNote: "Govt fee & state stamp duty shared transparently on WhatsApp",
    estimatedTimeline: "8–12 Working Days",
    turnaroundDays: 10,
    popularBadge: false,
    keywords: ["opc", "one person company", "solo founder", "company registration", "mca"],
    overview:
      "Designed specifically for solo entrepreneurs who want 100% ownership alongside full limited liability and corporate recognition. Simply appoint one nominee who steps in only in unforeseen circumstances.",
    whatsIncluded: [
      "MCA Name check & reservation",
      "1 Director DSC & DIN",
      "Nominee consent filing (INC-3)",
      "MOA, AOA & SPICe+ filing",
      "COI, PAN & TAN delivery",
    ],
    documentsRequired: [
      "PAN, Aadhaar & photo of the Sole Director",
      "PAN & Aadhaar of 1 Nominee",
      "Registered office electricity bill & Rent Agreement/NOC",
      "Latest bank statement / mobile bill of Director",
    ],
    processSteps: [
      {
        title: "Name Approval",
        description: "Reserve your OPC name ending with '(OPC) Private Limited'.",
        duration: "Day 1–2",
      },
      {
        title: "Nominee & Incorporation Docs",
        description: "Prepare INC-3 nominee consent, MOA, and AOA.",
        duration: "Day 3–6",
      },
      {
        title: "ROC Approval & COI",
        description: "Issue of Certificate of Incorporation, PAN, and TAN.",
        duration: "Day 7–12",
      },
    ],
    faqs: [
      {
        question: "Can an OPC convert to a Private Limited Company later?",
        answer: "Yes, an OPC can convert voluntarily into a Pvt Ltd company at any time as your team or funding grows.",
      },
    ],
  },
  {
    slug: "partnership-firm-registration",
    title: "Partnership Firm Registration",
    category: "company-registration",
    categoryLabel: "Company Registration",
    shortDescription:
      "Custom Partnership Deed drafting, notarization, firm PAN, and Registrar of Firms (ROF) guidance.",
    startingPrice: 2499,
    govtFeeNote: "Stamp paper duty & ROF fees vary by state",
    estimatedTimeline: "4–7 Working Days",
    turnaroundDays: 5,
    popularBadge: false,
    keywords: ["partnership firm", "partnership deed", "rof", "business registration"],
    overview:
      "A quick, affordable structure for 2 or more partners launching a retail shop, trading business, or local venture. We draft a legally watertight Partnership Deed specifying profit ratios, capital, duties, and dispute clauses.",
    whatsIncluded: [
      "Legal drafting of customized Partnership Deed",
      "Profit-sharing & capital clause structuring",
      "Stamp paper & notarization guidance",
      "Firm PAN card application",
      "State ROF registration filing support (optional)",
    ],
    documentsRequired: [
      "PAN & Aadhaar of all partners (2–20)",
      "Business name & office address proof",
      "Rent Agreement / NOC",
      "Capital contribution & profit ratio split",
    ],
    processSteps: [
      {
        title: "Drafting the Deed",
        description: "Our legal team prepares your draft deed on WhatsApp for review.",
        duration: "Day 1–2",
      },
      {
        title: "Execution on Stamp Paper",
        description: "Print on state stamp paper, sign, and notarize locally.",
        duration: "Day 3–4",
      },
      {
        title: "Firm PAN & Optional ROF",
        description: "Apply for Firm PAN and submit ROF filing where required.",
        duration: "Day 5–7",
      },
    ],
    faqs: [
      {
        question: "Is registering with the Registrar of Firms mandatory?",
        answer: "An unregistered partnership can operate, but ROF registration is strongly recommended so the firm can legally enforce contracts against third parties.",
      },
    ],
  },
  {
    slug: "sole-proprietorship-registration",
    title: "Sole Proprietorship Registration",
    category: "company-registration",
    categoryLabel: "Company Registration",
    shortDescription:
      "Fastest single-owner business launch bundle with Udyam MSME, GST/Shop Act guidance & current account kit.",
    startingPrice: 1499,
    govtFeeNote: "Govt fee: Nil for Udyam & GST (Local Shop Act fee varies by state)",
    estimatedTimeline: "2–5 Working Days",
    turnaroundDays: 3,
    popularBadge: true,
    badgeText: "Quick Launch",
    keywords: ["proprietorship", "sole proprietor", "single owner", "current account", "small business"],
    overview:
      "Start trading immediately as a single business owner. Because India has no single central proprietorship certificate, banks require two government registrations — we bundle the fastest compliant proof (Udyam + GST or Shop Act) to open your business current account smoothly.",
    whatsIncluded: [
      "Entity name & current account readiness advisory",
      "Udyam / MSME Registration certificate",
      "GST Registration OR Shop Act guidance",
      "Rubber stamp & letterhead format guidance",
    ],
    documentsRequired: [
      "PAN & Aadhaar of Proprietor",
      "Passport-size photograph",
      "Office/shop address proof (Electricity bill + NOC/Rent Agreement)",
      "Personal savings bank details",
    ],
    processSteps: [
      {
        title: "Select Proof Combination",
        description: "Choose the right combo accepted by your bank branch.",
        duration: "Day 1",
      },
      {
        title: "Online Filings",
        description: "Submit Udyam MSME and GST/local registration applications.",
        duration: "Day 1–3",
      },
      {
        title: "Certificates Ready",
        description: "Receive digital PDFs ready for current account opening.",
        duration: "Day 3–5",
      },
    ],
    faqs: [
      {
        question: "Can I later upgrade my Proprietorship to Pvt Ltd?",
        answer: "Yes! Many founders begin as a Proprietorship and incorporate a Pvt Ltd company once revenue scales.",
      },
    ],
  },
  {
    slug: "section-8-ngo-registration",
    title: "Section 8 NGO Registration",
    category: "company-registration",
    categoryLabel: "Company Registration",
    shortDescription:
      "Incorporate a high-trust non-profit Section 8 Company under MCA with CSR, 12A & 80G readiness.",
    startingPrice: 9999,
    govtFeeNote: "Govt fee & state stamp duty vary by state (quoted upfront)",
    estimatedTimeline: "12–18 Working Days",
    turnaroundDays: 15,
    popularBadge: false,
    badgeText: "NGO / CSR",
    keywords: ["section 8", "ngo", "non profit", "charity", "80g", "12a", "foundation"],
    overview:
      "A Section 8 Company is the most credible legal structure for NGOs, foundations, and social enterprises in India seeking government grants, corporate CSR funding, and donor confidence.",
    whatsIncluded: [
      "MCA Name reservation (Foundation / Forum / Association)",
      "2 DSCs & DINs for founding directors",
      "Charitable object drafting in MOA & AOA (INC-13)",
      "Section 8 License (INC-12) application",
      "Certificate of Incorporation, PAN & TAN",
      "12A / 80G / CSR-1 roadmap consultation",
    ],
    documentsRequired: [
      "PAN & Aadhaar of minimum 2 Directors",
      "Utility bill & Rent Agreement/NOC for registered office",
      "3-year projected income & expenditure estimate",
      "Brief note on proposed charitable activities",
    ],
    processSteps: [
      {
        title: "Name & Charitable Objects",
        description: "Reserve compliant NGO name and finalize social impact objectives.",
        duration: "Day 1–3",
      },
      {
        title: "DSC & License Filing",
        description: "Draft INC-13 MOA/AOA and submit SPICe+ with Section 8 license request.",
        duration: "Day 4–12",
      },
      {
        title: "Approval & COI",
        description: "ROC grants license, COI, PAN, and TAN for your foundation.",
        duration: "Day 13–18",
      },
    ],
    faqs: [
      {
        question: "Can Section 8 NGOs apply for 12A & 80G tax exemptions?",
        answer: "Yes, after incorporation our team helps apply for provisional 12A/80G registration so donors receive tax deductions.",
      },
    ],
  },

  // =========================================================================
  // 5. Financial Consulting & Planning (3)
  // =========================================================================
  {
    slug: "cma-data-project-report",
    title: "CMA Data & Project Report for Bank Loans",
    category: "financial-consulting",
    categoryLabel: "Financial Consulting & Planning",
    shortDescription:
      "Bank-format 5-year financial projections, DSCR/MPBF ratios, and Detailed Project Report (DPR) for Mudra/MSME loans.",
    startingPrice: 3999,
    govtFeeNote: "Govt fee: Nil (CA attestation optional)",
    estimatedTimeline: "3–6 Working Days",
    turnaroundDays: 4,
    popularBadge: true,
    badgeText: "Loan Ready",
    keywords: ["cma data", "project report", "dpr", "bank loan", "mudra loan", "cc limit"],
    overview:
      "Accelerate your MSME loan, Cash Credit (CC) limit, Mudra, PMEGP, or machinery term loan approval with professionally engineered CMA Data and Detailed Project Reports accepted by PSU and private Indian banks.",
    whatsIncluded: [
      "5-year projected P&L, Balance Sheet & Cash Flow",
      "MPBF (Maximum Permissible Bank Finance) working",
      "Key ratios: DSCR, Current Ratio, Debt-Equity, IRR & Break-even",
      "Editable Excel + presentation-ready PDF DPR",
      "1 round of revision per bank credit officer feedback",
    ],
    documentsRequired: [
      "Last 2–3 years Balance Sheet & ITR (for existing businesses)",
      "Loan amount & purpose details (Term Loan / CC / OD)",
      "Machinery / capex quotations (if applicable)",
      "Brief promoter profile & business model note",
    ],
    processSteps: [
      {
        title: "Credit Requirement Call",
        description: "Align loan type, bank format, and realistic growth assumptions.",
        duration: "Day 1",
      },
      {
        title: "Financial Modeling",
        description: "Build linked Excel CMA sheets and narrative DPR document.",
        duration: "Day 2–4",
      },
      {
        title: "Bank Submission Support",
        description: "Final PDF/Excel delivered plus minor tweaks after banker review.",
        duration: "Day 5–6",
      },
    ],
    faqs: [
      {
        question: "Which banks accept this CMA report format?",
        answer: "Our templates align with SBI, HDFC, ICICI, PNB, Bank of Baroda, Canara Bank, and SIDBI credit appraisal standards.",
      },
    ],
  },
  {
    slug: "working-capital-advisory",
    title: "Working Capital Advisory",
    category: "financial-consulting",
    categoryLabel: "Financial Consulting & Planning",
    shortDescription:
      "Optimize cash conversion cycles, debtor collections, CC/OD limits, and liquidity buffers for growing SMEs.",
    startingPrice: 4999,
    govtFeeNote: "Govt fee: Nil",
    estimatedTimeline: "5–7 Working Days",
    turnaroundDays: 6,
    popularBadge: false,
    keywords: ["working capital", "cash flow", "cc limit", "overdraft", "liquidity"],
    overview:
      "Profitable businesses often run short of cash due to delayed receivables or bloated inventory. Our financial advisors diagnose your cash cycle and craft an actionable plan to unlock trapped working capital and lower borrowing costs.",
    whatsIncluded: [
      "Cash conversion cycle & ageing analysis",
      "CC / OD limit sizing & restructuring advice",
      "Monthly rolling 13-week cash flow tracker",
      "Supplier credit & inventory optimization checklist",
    ],
    documentsRequired: [
      "Last 12 months trial balance & bank statements",
      "Current debtors, creditors & inventory summary",
      "Existing loan sanction letters & interest rates",
    ],
    processSteps: [
      {
        title: "Cash Health Diagnostic",
        description: "Review receivables, payables, and current debt servicing.",
        duration: "Day 1–2",
      },
      {
        title: "Advisory Action Plan",
        description: "Deliver cash flow model and credit restructuring recommendations.",
        duration: "Day 3–5",
      },
      {
        title: "Review Session",
        description: "Walkthrough call with founder/finance head at local desk or video.",
        duration: "Day 6–7",
      },
    ],
    faqs: [
      {
        question: "Is this useful for businesses earning ₹50L to ₹20Cr?",
        answer: "Yes, this advisory is tailored specifically for growing Indian MSMEs, distributors, manufacturers, and service agencies.",
      },
    ],
  },
  {
    slug: "business-valuation-pitch-financials",
    title: "Business Valuation & Pitch Financials",
    category: "financial-consulting",
    categoryLabel: "Financial Consulting & Planning",
    shortDescription:
      "DCF & market-multiple financial models, cap-table planning, and investor-ready pitch deck numbers.",
    startingPrice: 9999,
    govtFeeNote: "Registered Valuer statutory certificate (if needed) quoted separately",
    estimatedTimeline: "7–10 Working Days",
    turnaroundDays: 8,
    popularBadge: false,
    badgeText: "Investor Ready",
    keywords: ["valuation", "pitch deck", "financial model", "dcf", "fundraising", "startup"],
    overview:
      "Raising angel or seed capital, welcoming a strategic partner, or buying out a shareholder? We craft defendable financial projections, unit economics tables, and clear valuation summaries investors respect.",
    whatsIncluded: [
      "3-to-5-year dynamic Excel financial model",
      "Unit economics (CAC, LTV, Gross Margin, Burn & Runway)",
      "DCF & Comparable multiple valuation range",
      "Investor pitch deck financial slide pack",
    ],
    documentsRequired: [
      "Historical financials / MIS (if operational)",
      "Pricing, customer funnel & expansion plan",
      "Current cap-table & equity dilution plan",
    ],
    processSteps: [
      {
        title: "Business Model Discovery",
        description: "Deep dive on revenue drivers, margins, and hiring plan.",
        duration: "Day 1–2",
      },
      {
        title: "Model & Valuation Build",
        description: "Construct interactive Excel model with sensitivity toggles.",
        duration: "Day 3–7",
      },
      {
        title: "Founder Walkthrough",
        description: "Rehearse key investor metrics and finalize pitch slides.",
        duration: "Day 8–10",
      },
    ],
    faqs: [
      {
        question: "Can you also coordinate an IBBI Registered Valuer certificate?",
        answer: "Yes, for statutory Companies Act/FEMA share issuance, we coordinate sign-off with an empanelled Registered Valuer.",
      },
    ],
  },

  // =========================================================================
  // 6. Licenses & Registrations (6)
  // =========================================================================
  {
    slug: "fssai-food-license",
    title: "FSSAI Food License (Basic/State/Central)",
    category: "licenses-registrations",
    categoryLabel: "Licenses & Registrations",
    shortDescription:
      "FOSCOS application for cloud kitchens, restaurants, cafes, packaged food brands, and Swiggy/Zoho sellers.",
    startingPrice: 999,
    govtFeeNote: "Govt fee: ₹100/yr (Basic) | ₹2,000–5,000/yr (State) | ₹7,500/yr (Central)",
    estimatedTimeline: "3–10 Working Days",
    turnaroundDays: 6,
    popularBadge: true,
    badgeText: "Popular",
    keywords: ["fssai", "food license", "foscos", "cloud kitchen", "restaurant", "swiggy", "zomato"],
    overview:
      "Every food business operator in India — from home bakers and cloud kitchens to restaurants and food manufacturers — needs a valid 14-digit FSSAI Registration or License. We classify your category accurately and handle FOSCOS filing end-to-end.",
    whatsIncluded: [
      "Category assessment (Basic / State / Central)",
      "Kind of Business (KoB) & product mapping",
      "FOSCOS portal application submission",
      "Query resolution & certificate delivery",
    ],
    documentsRequired: [
      "PAN & Aadhaar of owner/director",
      "Passport-size photo",
      "Kitchen/premises address proof & Rent Agreement/NOC",
      "Food category list (and layout/water test for State/Central)",
    ],
    processSteps: [
      {
        title: "Verify Eligibility Tier",
        description: "Confirm Basic (<₹12L), State (₹12L–₹20Cr), or Central tier.",
        duration: "Day 1",
      },
      {
        title: "FOSCOS Filing",
        description: "Submit Form A/B along with govt challan and premises docs.",
        duration: "Day 1–2",
      },
      {
        title: "Inspection & License",
        description: "Track approval until 14-digit FSSAI certificate is issued.",
        duration: "Day 3–10",
      },
    ],
    faqs: [
      {
        question: "Do I need FSSAI to sell on Swiggy or Zomato?",
        answer: "Yes, all food delivery aggregators require an active FSSAI number before onboarding your kitchen or restaurant.",
      },
    ],
  },
  {
    slug: "udyam-msme-registration",
    title: "Udyam / MSME Registration",
    category: "licenses-registrations",
    categoryLabel: "Licenses & Registrations",
    shortDescription:
      "Official Govt. of India MSME certificate unlocking priority loans, subsidies, and tender benefits.",
    startingPrice: 499,
    govtFeeNote: "Govt fee: Nil (Lifetime validity)",
    estimatedTimeline: "24 Hours",
    turnaroundDays: 1,
    popularBadge: true,
    badgeText: "Same Day",
    keywords: ["udyam", "msme", "udyog aadhaar", "small business", "subsidy"],
    overview:
      "Unlock collateral-free loan schemes, lower interest rates, delayed payment protection, and 50% fee rebates on trademarks & patents with your official Udyam Registration Certificate.",
    whatsIncluded: [
      "NIC activity code mapping for your industry",
      "Official Udyam portal filing & verification",
      "Print-ready Udyam Registration Certificate PDF",
    ],
    documentsRequired: [
      "Aadhaar linked with active mobile number",
      "PAN card of Proprietor / Entity",
      "Bank account number & IFSC code",
      "Approximate investment & turnover details",
    ],
    processSteps: [
      {
        title: "Submit Basic Details",
        description: "Share PAN, business activity, and bank details on WhatsApp.",
        duration: "10 Mins",
      },
      {
        title: "Aadhaar OTP Filing",
        description: "We enter exact NIC codes and complete official submission.",
        duration: "Same Day",
      },
      {
        title: "Certificate Issued",
        description: "Lifetime Udyam PDF sent directly to your WhatsApp.",
        duration: "Within 24 hrs",
      },
    ],
    faqs: [
      {
        question: "Does Udyam Registration expire?",
        answer: "No. Udyam Registration carries lifetime validity with no annual renewal fee.",
      },
    ],
  },
  {
    slug: "shop-and-establishment-gumasta",
    title: "Shop & Establishment (Gumasta)",
    category: "licenses-registrations",
    categoryLabel: "Licenses & Registrations",
    shortDescription:
      "State labour department registration for shops, offices, warehouses, and commercial premises.",
    startingPrice: 1299,
    govtFeeNote: "Govt fee varies by state & employee count",
    estimatedTimeline: "3–7 Working Days",
    turnaroundDays: 5,
    popularBadge: false,
    keywords: ["gumasta", "shop act", "shop and establishment", "labour license", "office registration"],
    overview:
      "Mandatory state-level registration for commercial shops, offices, cafes, and service establishments. Widely accepted as primary business proof by Indian banks for current account opening.",
    whatsIncluded: [
      "State Labour Portal application preparation",
      "Premises & employee headcount compliance mapping",
      "Document upload & officer query follow-up",
      "Official Shop Act Certificate delivery",
    ],
    documentsRequired: [
      "PAN, Aadhaar & photo of owner",
      "Shop/Office electricity bill & Rent Agreement",
      "Front signboard photo (in select states)",
      "Employee count & weekly holiday preference",
    ],
    processSteps: [
      {
        title: "State Portal Verification",
        description: "Local state center confirms exact state Labour Act rules.",
        duration: "Day 1",
      },
      {
        title: "Filing & Fee Payment",
        description: "Submit form with premises photo and address documents.",
        duration: "Day 2",
      },
      {
        title: "Certificate Delivery",
        description: "Receive digital Shop Act / Gumasta certificate.",
        duration: "Day 3–7",
      },
    ],
    faqs: [
      {
        question: "Is Gumasta mandatory even if I have zero employees?",
        answer: "Yes, in most states even solo shopkeepers and freelancers operating from a commercial space must register.",
      },
    ],
  },
  {
    slug: "trade-license",
    title: "Trade License",
    category: "licenses-registrations",
    categoryLabel: "Licenses & Registrations",
    shortDescription:
      "Municipal corporation permission certificate authorizing retail, commercial, or industrial trade activity.",
    startingPrice: 1999,
    govtFeeNote: "Municipal govt fee depends on city, zone & trade category",
    estimatedTimeline: "7–15 Working Days",
    turnaroundDays: 10,
    popularBadge: false,
    keywords: ["trade license", "municipal license", "mc license", "local body license"],
    overview:
      "Avoid municipal fines and closure notices with a valid city Trade License from your local municipal corporation or panchayat. Our local state centers understand exact zonal rules in your city.",
    whatsIncluded: [
      "Municipal zone & trade category verification",
      "Application preparation & filing",
      "Property tax / NOC documentation check",
      "Follow-up until license issuance",
    ],
    documentsRequired: [
      "PAN & Aadhaar of applicant",
      "Premises ownership / Rent Agreement & NOC",
      "Latest property tax receipt & electricity bill",
      "Incorporation / GST / Partnership proof (if entity)",
    ],
    processSteps: [
      {
        title: "Local Ward Check",
        description: "Confirm permitted trade activity and municipal fee slab.",
        duration: "Day 1–2",
      },
      {
        title: "Application Submission",
        description: "File online/offline with municipal corporation.",
        duration: "Day 3–4",
      },
      {
        title: "Inspection & Issue",
        description: "Coordinate municipal verification and deliver certificate.",
        duration: "Day 7–15",
      },
    ],
    faqs: [
      {
        question: "Does a Trade License require annual renewal?",
        answer: "Yes, most municipal corporations require yearly renewal before March 31.",
      },
    ],
  },
  {
    slug: "iec-import-export-code",
    title: "IEC (Import Export Code)",
    category: "licenses-registrations",
    categoryLabel: "Licenses & Registrations",
    shortDescription:
      "DGFT 10-digit Importer-Exporter Code with lifetime validity for global goods & cross-border billing.",
    startingPrice: 1499,
    govtFeeNote: "Govt DGFT fee: ₹500 (paid directly at actuals)",
    estimatedTimeline: "1–3 Working Days",
    turnaroundDays: 2,
    popularBadge: false,
    keywords: ["iec", "dgft", "import export code", "exporter", "importer"],
    overview:
      "Required by every Indian business importing raw materials/products or exporting goods globally. We file your DGFT ANF-2A application rapidly with accurate bank and branch code mapping.",
    whatsIncluded: [
      "DGFT portal profile creation",
      "ANF-2A form filing with Aadhaar/DSC verification",
      "Pre-filled Bank Certificate checklist",
      "Official IEC PDF certificate delivery",
    ],
    documentsRequired: [
      "PAN of individual or business entity",
      "Aadhaar linked with mobile for e-Sign",
      "Business address proof (Utility bill / Rent Agreement)",
      "Cancelled cheque with printed business name",
    ],
    processSteps: [
      {
        title: "Document Verification",
        description: "Confirm entity name consistency across PAN and bank cheque.",
        duration: "Day 1",
      },
      {
        title: "DGFT Filing",
        description: "Submit ANF-2A with ₹500 govt fee and e-Sign verification.",
        duration: "Day 1–2",
      },
      {
        title: "IEC Delivered",
        description: "10-digit DGFT IEC certificate emailed & shared on WhatsApp.",
        duration: "Day 2–3",
      },
    ],
    faqs: [
      {
        question: "Do I need to update IEC every year?",
        answer: "Even though IEC has lifetime validity, DGFT requires a simple annual online confirmation between April and June every year.",
      },
    ],
  },
  {
    slug: "pf-esic-registration",
    title: "PF & ESIC Registration",
    category: "licenses-registrations",
    categoryLabel: "Licenses & Registrations",
    shortDescription:
      "EPFO & ESIC employer registration for growing teams (10–20+ employees) with UAN/IP onboarding guidance.",
    startingPrice: 2499,
    govtFeeNote: "Govt fee: Nil",
    estimatedTimeline: "3–7 Working Days",
    turnaroundDays: 5,
    popularBadge: false,
    keywords: ["pf", "epfo", "esic", "provident fund", "employee insurance", "payroll compliance"],
    overview:
      "Mandatory social security registrations for growing Indian employers (ESIC at 10+ employees, EPFO at 20+ employees — or voluntary earlier). We secure both employer codes smoothly and guide your first monthly ECR.",
    whatsIncluded: [
      "EPFO & ESIC employer registration filing",
      "DSC / e-Sign authorization mapping",
      "Establishment code allotment letters",
      "First-month contribution & UAN walkthrough",
    ],
    documentsRequired: [
      "COI / Partnership Deed / GST Certificate",
      "PAN & Aadhaar of all Directors / Partners",
      "Office address proof & bank cancelled cheque",
      "Employee list with joining dates & salary breakup",
    ],
    processSteps: [
      {
        title: "Eligibility & Threshold Check",
        description: "Confirm state ESIC wage limits and mandatory EPF rules.",
        duration: "Day 1",
      },
      {
        title: "Shram Suvidha Filing",
        description: "Submit unified registration with authorized signatory e-Sign.",
        duration: "Day 2–3",
      },
      {
        title: "Codes Allotted",
        description: "Deliver official PF & ESIC Establishment IDs on WhatsApp.",
        duration: "Day 4–7",
      },
    ],
    faqs: [
      {
        question: "Can a startup with fewer than 20 employees apply voluntarily?",
        answer: "Yes, startups can voluntarily register for PF/ESIC to qualify for specific government tenders and offer stronger employee benefits.",
      },
    ],
  },

  // =========================================================================
  // 7. Trademark (3)
  // =========================================================================
  {
    slug: "trademark-search-registration",
    title: "Trademark Search & Registration",
    category: "trademark",
    categoryLabel: "Trademark",
    shortDescription:
      "Protect your brand name & logo with TM-A filing, class selection, and instant ™ symbol rights.",
    startingPrice: 1499,
    govtFeeNote: "Govt fee: ₹4,500/class (Individual/MSME/Startup) | ₹9,000/class (Others)",
    estimatedTimeline: "1–3 Days to File (™ Ready)",
    turnaroundDays: 2,
    popularBadge: true,
    badgeText: "Brand Shield",
    keywords: ["trademark", "tm", "brand registration", "logo registration", "ip india"],
    overview:
      "Stop copycats before you invest heavily in marketing. We run a phonetic & visual public search across IP India classes, draft your TM-A application, and file it so you can start displaying the ™ symbol within days.",
    whatsIncluded: [
      "Comprehensive wordmark & phonetic trademark search",
      "Nice class identification (1–45)",
      "TM-48 authorization & TM-A drafting",
      "Online IP India filing & receipt delivery",
      "Application status alert tracking",
    ],
    documentsRequired: [
      "Brand name / high-resolution logo image",
      "PAN & Aadhaar of applicant / entity proof",
      "Udyam MSME or DPIIT certificate (for 50% govt fee rebate)",
      "Signed Form TM-48 Power of Attorney",
      "User affidavit & earliest invoice (if already in use)",
    ],
    processSteps: [
      {
        title: "Public Search Report",
        description: "Check conflicting marks and pick the safest class strategy.",
        duration: "Day 1",
      },
      {
        title: "Drafting & Filing TM-A",
        description: "File online with IP India after signing authorization.",
        duration: "Day 1–2",
      },
      {
        title: "Use ™ Symbol Immediately",
        description: "Receive official filing receipt and start using ™ right away.",
        duration: "Day 2–3",
      },
    ],
    faqs: [
      {
        question: "How can I save 50% on Trademark government fees?",
        answer: "Holding a valid Udyam MSME registration or Startup India DPIIT recognition cuts the official govt fee from ₹9,000 to ₹4,500 per class.",
      },
    ],
  },
  {
    slug: "trademark-objection-reply",
    title: "Trademark Objection Reply",
    category: "trademark",
    categoryLabel: "Trademark",
    shortDescription:
      "IP attorney-drafted legal reply to Section 9 / Section 11 examination reports within the 30-day window.",
    startingPrice: 2999,
    govtFeeNote: "Govt fee: Nil",
    estimatedTimeline: "3–5 Working Days",
    turnaroundDays: 4,
    popularBadge: false,
    badgeText: "IP Expert",
    keywords: ["tm objection", "trademark objection", "section 9", "section 11", "examination report"],
    overview:
      "Received a Trademark Examination Report raising Section 9 (distinctiveness) or Section 11 (similarity) objections? Don't let your brand application get abandoned. Our IP attorneys craft persuasive legal replies citing relevant precedents.",
    whatsIncluded: [
      "Detailed analysis of Examination Report",
      "Prior-use & distinctiveness argument strategy",
      "Legal reply drafting by IP attorney",
      "Online filing with evidence annexures",
    ],
    documentsRequired: [
      "Trademark application number & Exam Report PDF",
      "Signed Authorization (if new attorney)",
      "Proof of brand usage (invoices, social links, ads, packaging)",
    ],
    processSteps: [
      {
        title: "Report Diagnosis",
        description: "Share your TM number on WhatsApp to confirm the 30-day deadline.",
        duration: "Day 1",
      },
      {
        title: "Legal Drafting",
        description: "IP counsel drafts reply with supporting case law & usage proof.",
        duration: "Day 2–4",
      },
      {
        title: "Portal Filing",
        description: "Submitted online with official filing acknowledgment.",
        duration: "Day 4–5",
      },
    ],
    faqs: [
      {
        question: "Does a Trademark Objection mean rejection?",
        answer: "No. Roughly 60% of applications receive an initial objection. A well-structured legal reply resolves the majority of them smoothly.",
      },
    ],
  },
  {
    slug: "trademark-renewal",
    title: "Trademark Renewal",
    category: "trademark",
    categoryLabel: "Trademark",
    shortDescription:
      "Extend your registered ® trademark protection for another 10 years with Form TM-R filing.",
    startingPrice: 1999,
    govtFeeNote: "Govt fee: ₹9,000/class (on-time online filing; surcharge if late)",
    estimatedTimeline: "2–4 Working Days",
    turnaroundDays: 3,
    popularBadge: false,
    keywords: ["trademark renewal", "tm-r", "renew brand", "registered trademark"],
    overview:
      "Keep your hard-earned ® brand rights active continuously without risking removal from the IP India register. We handle timely Form TM-R renewal as well as grace-period restoration.",
    whatsIncluded: [
      "Journal & expiry status verification",
      "Form TM-R drafting & filing",
      "Official renewal receipt delivery",
    ],
    documentsRequired: [
      "Registered Trademark Certificate / Number",
      "Applicant PAN & Aadhaar",
      "Signed Form TM-48 authorization",
    ],
    processSteps: [
      {
        title: "Verify Expiry Window",
        description: "Check whether renewal is regular, late, or restoration tier.",
        duration: "Day 1",
      },
      {
        title: "Submit TM-R",
        description: "File renewal online with IP India.",
        duration: "Day 2–3",
      },
      {
        title: "Receipt Issued",
        description: "Receive 10-year renewal tracking receipt.",
        duration: "Day 3–4",
      },
    ],
    faqs: [
      {
        question: "When should I renew my trademark?",
        answer: "You can renew up to 1 year before the 10-year expiry date. Renewing early prevents late surcharges or restoration risks.",
      },
    ],
  },

  // =========================================================================
  // 8. ISO (2)
  // =========================================================================
  {
    slug: "iso-9001-2015-certification",
    title: "ISO 9001:2015 Certification",
    category: "iso",
    categoryLabel: "ISO",
    shortDescription:
      "Quality Management System certification widely needed for B2B contracts, GeM portal & govt tenders.",
    startingPrice: 2999,
    govtFeeNote: "Certification body audit fee depends on IAF vs Non-IAF accreditation",
    estimatedTimeline: "5–10 Working Days",
    turnaroundDays: 7,
    popularBadge: true,
    badgeText: "Tender Ready",
    keywords: ["iso", "iso 9001", "quality certification", "iaf iso", "gem tender"],
    overview:
      "Win government tenders, GeM bids, and enterprise clients with a globally recognized ISO 9001:2015 Quality Management certification. We handle gap analysis, documentation templates, and accredited body coordination.",
    whatsIncluded: [
      "Accreditation guidance (IAF vs Non-IAF for tender needs)",
      "Scope of business drafting",
      "Quality manual & SOP checklist templates",
      "Audit coordination & certificate delivery",
    ],
    documentsRequired: [
      "Company / GST / Udyam registration certificate",
      "Business letterhead & visiting card",
      "Brief overview of products/services & employee count",
      "2–3 sample sales invoices",
    ],
    processSteps: [
      {
        title: "Select Accreditation Tier",
        description: "Match certificate type to your tender or B2B buyer requirement.",
        duration: "Day 1",
      },
      {
        title: "Documentation & Audit",
        description: "Prepare scope and complete certification body audit review.",
        duration: "Day 2–6",
      },
      {
        title: "Certificate Delivery",
        description: "Online-verifiable ISO 9001:2015 certificate issued.",
        duration: "Day 7–10",
      },
    ],
    faqs: [
      {
        question: "How do I choose between IAF and Non-IAF ISO?",
        answer: "Government tenders and large MNCs usually ask for IAF-accredited ISO certificates. Smaller branding needs can opt for Non-IAF. We verify your tender PDF first.",
      },
    ],
  },
  {
    slug: "iso-14001-22000-assistance",
    title: "ISO 14001 / ISO 22000 Assistance",
    category: "iso",
    categoryLabel: "ISO",
    shortDescription:
      "Environmental (ISO 14001) & Food Safety (ISO 22000) certification support for factories & food brands.",
    startingPrice: 4999,
    govtFeeNote: "Accredited audit fee quoted after scope review",
    estimatedTimeline: "7–15 Working Days",
    turnaroundDays: 10,
    popularBadge: false,
    keywords: ["iso 14001", "iso 22000", "food safety", "environmental management", "haccp"],
    overview:
      "Strengthen export credibility and plant compliance with ISO 14001 (Environmental Management Systems) or ISO 22000 (Food Safety Management Systems). Guided seamlessly by our regional compliance team.",
    whatsIncluded: [
      "Standard selection & gap evaluation",
      "HACCP / environmental policy templates",
      "Certification body audit scheduling",
      "Online-verifiable certificate delivery",
    ],
    documentsRequired: [
      "GST / Incorporation / FSSAI (for ISO 22000)",
      "Unit address & manufacturing/process summary",
      "Organization chart & employee headcount",
    ],
    processSteps: [
      {
        title: "Gap Assessment",
        description: "Review facility operations and required standard scope.",
        duration: "Day 1–3",
      },
      {
        title: "Audit & Verification",
        description: "Submit policies and complete independent auditor assessment.",
        duration: "Day 4–12",
      },
      {
        title: "Certification Granted",
        description: "Receive verifiable certificate valid for 3 years (with surveillance).",
        duration: "Day 13–15",
      },
    ],
    faqs: [
      {
        question: "Who needs ISO 22000?",
        answer: "Food manufacturers, packaged spice/dairy exporters, commercial caterers, and cold-chain logistics providers benefit strongly from ISO 22000.",
      },
    ],
  },

  // =========================================================================
  // 9. Domain Name, Business Websites & App (3)
  // =========================================================================
  {
    slug: "domain-name-registration",
    title: "Domain Name Registration",
    category: "digital-web-app",
    categoryLabel: "Domain Name, Business Websites & App",
    shortDescription:
      "Secure your .in, .co.in, or .com domain with DNS setup, SSL readiness, and business email mapping.",
    startingPrice: 799,
    priceUnit: "/ year",
    govtFeeNote: "Registry fee depends on TLD (.in / .com / .org)",
    estimatedTimeline: "Same Day",
    turnaroundDays: 1,
    popularBadge: false,
    keywords: ["domain", ".in domain", ".com domain", "business email", "dns"],
    overview:
      "Lock in your official digital identity immediately after checking your company name. We help register your domain in your own business name with proper DNS configuration and professional Google Workspace / Zoho Mail setup.",
    whatsIncluded: [
      "Availability search across .com, .in & .co.in",
      "Registration registered in client ownership",
      "DNS, SSL & business email record configuration",
      "Annual renewal reminder protection",
    ],
    documentsRequired: [
      "Preferred domain name options (top 3)",
      "Owner/business email & mobile number",
      "Business billing address",
    ],
    processSteps: [
      {
        title: "Check Domain Availability",
        description: "Share top 3 names on WhatsApp to confirm clean pricing.",
        duration: "15 Mins",
      },
      {
        title: "Register & Verify",
        description: "Complete registration under your business contact email.",
        duration: "2 Hours",
      },
      {
        title: "DNS & Email Setup",
        description: "Point records safely to your website or corporate email.",
        duration: "Same Day",
      },
    ],
    faqs: [
      {
        question: "Will I own the domain in my own name?",
        answer: "Always yes. The registrant ownership stays 100% under your business email and name.",
      },
    ],
  },
  {
    slug: "business-website-development",
    title: "Business Website Development",
    category: "digital-web-app",
    categoryLabel: "Domain Name, Business Websites & App",
    shortDescription:
      "Fast, mobile-first corporate websites with WhatsApp lead integration, SEO setup & clean modern design.",
    startingPrice: 7999,
    govtFeeNote: "Domain & hosting billed transparently at actuals",
    estimatedTimeline: "7–14 Working Days",
    turnaroundDays: 10,
    popularBadge: true,
    badgeText: "Digital Ready",
    keywords: ["website", "business website", "web design", "seo website", "landing page"],
    overview:
      "Build instant trust when banks, tenders, and new customers search your business online. We design fast, responsive business websites tailored to Indian SMEs with built-in WhatsApp lead buttons and clean SEO structure.",
    whatsIncluded: [
      "Responsive mobile-first design (up to 5–8 pages)",
      "WhatsApp direct chat & lead inquiry forms",
      "On-page SEO meta tags & Google indexing setup",
      "SSL security & fast cloud deployment",
      "30 days post-launch technical support",
    ],
    documentsRequired: [
      "Business logo & brand colors (if ready)",
      "Service/product list & pricing overview",
      "Office contact details & photos",
    ],
    processSteps: [
      {
        title: "Structure & Wireframe",
        description: "Finalize pages, brand look, and conversion flow on WhatsApp/call.",
        duration: "Day 1–2",
      },
      {
        title: "Design & Build",
        description: "Develop responsive pages and integrate inquiry forms.",
        duration: "Day 3–10",
      },
      {
        title: "Review & Go Live",
        description: "Launch on your domain with speed & mobile checks.",
        duration: "Day 11–14",
      },
    ],
    faqs: [
      {
        question: "Can I update text or products later?",
        answer: "Yes, we offer both easy CMS handoffs and affordable maintenance support.",
      },
    ],
  },
  {
    slug: "ecommerce-mobile-app-development",
    title: "E-Commerce / Custom Mobile App Development",
    category: "digital-web-app",
    categoryLabel: "Domain Name, Business Websites & App",
    shortDescription:
      "Custom online stores, B2B ordering portals, and Android/iOS mobile apps tailored for growth.",
    startingPrice: 19999,
    govtFeeNote: "Custom scope quote shared after discovery call; no obligation",
    estimatedTimeline: "3–8 Weeks",
    turnaroundDays: 21,
    popularBadge: false,
    keywords: ["ecommerce", "mobile app", "android app", "ios app", "online store", "custom app"],
    overview:
      "Sell direct-to-consumer or digitize distributor ordering with custom e-commerce storefronts and cross-platform Android/iOS apps engineered for Indian UPI payments, COD workflows, and logistics.",
    whatsIncluded: [
      "Discovery workshop & clickable UX prototype",
      "Catalog, cart, order tracking & admin panel",
      "UPI / Razorpay / shipping integration readiness",
      "Play Store / App Store submission guidance",
    ],
    documentsRequired: [
      "Product catalog / feature wish-list",
      "Reference apps or competitor examples",
      "Business registration details (for app store & gateway)",
    ],
    processSteps: [
      {
        title: "Scoping Call",
        description: "Clarify MVP features, timeline, and fixed milestone pricing.",
        duration: "Week 1",
      },
      {
        title: "Sprint Development",
        description: "Weekly demo links shared directly on WhatsApp.",
        duration: "Week 2–6",
      },
      {
        title: "Testing & Launch",
        description: "QA verification and deployment to web/app stores.",
        duration: "Week 7–8",
      },
    ],
    faqs: [
      {
        question: "Do you build both Android and iOS apps?",
        answer: "Yes, we build cross-platform apps (Flutter / React Native) as well as responsive progressive web apps to save launch cost.",
      },
    ],
  },

  // =========================================================================
  // 10. Others (3)
  // =========================================================================
  {
    slug: "digital-signature-certificate-dsc",
    title: "Digital Signature Certificate (DSC)",
    category: "others",
    categoryLabel: "Others",
    shortDescription:
      "Class 3 Signing & Encryption DSC (2-year / 3-year) with USB token for MCA, GST, Income Tax & tenders.",
    startingPrice: 999,
    govtFeeNote: "USB crypto token & courier charges included or billed transparently",
    estimatedTimeline: "Same Day – 24 Hours",
    turnaroundDays: 1,
    popularBadge: true,
    badgeText: "Express",
    keywords: ["dsc", "class 3 dsc", "digital signature", "usb token", "e-tender", "mca dsc"],
    overview:
      "Secure your government-approved Class 3 Digital Signature Certificate rapidly for MCA incorporation, GST filings, e-Tenders, DGFT/IEC, and EPFO sign-offs with fast Aadhaar/video e-KYC.",
    whatsIncluded: [
      "Class 3 Individual or Organization DSC",
      "Quick paperless e-KYC & video verification link",
      "Signing / Combo (Signing + Encryption) options",
      "2-Year or 3-Year validity",
      "Token dispatch from nearest state service point",
    ],
    documentsRequired: [
      "PAN & Aadhaar card",
      "Active email ID & mobile number",
      "Live 30-second video verification",
      "Authorization letter (for Organization DSC)",
    ],
    processSteps: [
      {
        title: "Submit e-KYC Details",
        description: "Share PAN, email, and mobile via WhatsApp.",
        duration: "15 Mins",
      },
      {
        title: "Video Verification",
        description: "Complete a quick phone camera verification.",
        duration: "5 Mins",
      },
      {
        title: "DSC Download & Token",
        description: "Token ready for pickup or courier from local hub.",
        duration: "Same Day",
      },
    ],
    faqs: [
      {
        question: "Should I pick Signing only or Combo DSC?",
        answer: "Signing only suffices for GST, MCA, and Income Tax. Choose Combo (Signing + Encryption) if you participate in e-Tenders or GeM bidding.",
      },
    ],
  },
  {
    slug: "pan-tan-application",
    title: "PAN / TAN Application",
    category: "others",
    categoryLabel: "Others",
    shortDescription:
      "New Individual/Company/LLP/Trust PAN, corrections, and TAN allotment for TDS compliance.",
    startingPrice: 399,
    govtFeeNote: "Govt NSDL/UTIITSL fee billed at actuals (₹107 domestic PAN / ₹77 TAN)",
    estimatedTimeline: "2–7 Working Days",
    turnaroundDays: 4,
    popularBadge: false,
    keywords: ["pan", "tan", "new pan", "company pan", "pan correction", "tds tan"],
    overview:
      "Fast, error-free filing for new PAN cards (Individuals, Firms, LLPs, Trusts, Companies), name/DOB corrections, and 10-digit TAN registration needed to deduct TDS legally.",
    whatsIncluded: [
      "Form 49A / 49B accurate preparation",
      "Document pre-check to avoid NSDL objections",
      "Acknowledgment tracking until e-PAN / TAN allotment",
    ],
    documentsRequired: [
      "Aadhaar / Incorporation Certificate / Partnership Deed",
      "Address proof & passport-size photo",
      "Authorized signatory KYC (for entities)",
    ],
    processSteps: [
      {
        title: "Share Basic Docs",
        description: "Send ID & entity proof on WhatsApp for name-match verification.",
        duration: "Day 1",
      },
      {
        title: "Form 49A / 49B Filing",
        description: "Application submitted online to Protean (NSDL) / UTIITSL.",
        duration: "Day 1–2",
      },
      {
        title: "e-PAN / TAN Delivery",
        description: "Digital copy arrives quickly; physical card dispatched to address.",
        duration: "Day 3–7",
      },
    ],
    faqs: [
      {
        question: "How quickly do I get e-PAN?",
        answer: "Digital e-PAN PDFs typically arrive in 2–4 working days once documents pass verification.",
      },
    ],
  },
  {
    slug: "legal-agreements-drafting",
    title: "Legal Agreements & Drafting",
    category: "others",
    categoryLabel: "Others",
    shortDescription:
      "Custom lawyer-drafted NDAs, Founder Agreements, Commercial Rent Agreements, Vendor Contracts & MoUs.",
    startingPrice: 1499,
    govtFeeNote: "Stamp duty & e-stamping (if required) billed at actuals",
    estimatedTimeline: "2–4 Working Days",
    turnaroundDays: 3,
    popularBadge: false,
    badgeText: "Lawyer Drafted",
    keywords: ["legal agreement", "nda", "founder agreement", "rent agreement", "mou", "contract drafting"],
    overview:
      "Protect your business relationships with plain-English, enforceable Indian contracts — not copy-pasted internet templates. Drafted and customized by experienced corporate advocates.",
    whatsIncluded: [
      "Discovery checklist covering key commercial terms",
      "Custom drafting (NDA, Founder, Rent, Employment, MSA, MoU)",
      "2 rounds of clause revisions",
      "Final editable Word + ready-to-sign PDF",
    ],
    documentsRequired: [
      "Full names, PAN/CIN & addresses of both parties",
      "Commercial terms (duration, fees, notice, vesting, deposit)",
      "Special clauses or non-compete expectations",
    ],
    processSteps: [
      {
        title: "Capture Key Terms",
        description: "Share deal points briefly over WhatsApp or phone call.",
        duration: "Day 1",
      },
      {
        title: "First Legal Draft",
        description: "Receive clean lawyer-drafted document for review.",
        duration: "Day 2",
      },
      {
        title: "Revisions & Sign-off",
        description: "Finalize clauses and deliver ready-to-execute copy.",
        duration: "Day 3–4",
      },
    ],
    faqs: [
      {
        question: "Which agreements do you draft most frequently?",
        answer: "NDAs, Co-Founder Vesting Agreements, Commercial Rent/Lease Agreements, Freelancer/Service Agreements, Franchise MoUs, and Employment Offer Letters.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ComplianceService | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByCategory(
  category: ServiceCategoryId
): ComplianceService[] {
  if (category === "all") return SERVICES;
  return SERVICES.filter((s) => s.category === category);
}

export function searchServices(query: string): ComplianceService[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);

  return SERVICES.map((service) => {
    const titleLower = service.title.toLowerCase();
    const catLower = service.categoryLabel.toLowerCase();
    const descLower = service.shortDescription.toLowerCase();
    const kwLower = service.keywords.join(" ").toLowerCase();

    let score = 0;
    for (const term of terms) {
      if (titleLower.includes(term)) score += titleLower.startsWith(term) ? 10 : 6;
      if (kwLower.includes(term)) score += 5;
      if (catLower.includes(term)) score += 3;
      if (descLower.includes(term)) score += 1;
    }

    if (service.popularBadge && score > 0) score += 1;
    return { service, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.service);
}

export function getRelatedServices(
  service: ComplianceService,
  limit = 3
): ComplianceService[] {
  const sameCat = SERVICES.filter(
    (s) => s.category === service.category && s.slug !== service.slug
  );
  if (sameCat.length >= limit) return sameCat.slice(0, limit);
  const popular = SERVICES.filter(
    (s) => s.popularBadge && s.slug !== service.slug && !sameCat.includes(s)
  );
  return [...sameCat, ...popular].slice(0, limit);
}
