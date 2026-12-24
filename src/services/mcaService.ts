/**
 * MCA Company Name Availability API Abstraction
 * -----------------------------------------------------------------------------
 * Ready for production integration with Sandbox.co.in, Karza, or AuthBridge.
 *
 * Production .env variables:
 *   NEXT_PUBLIC_MCA_PROVIDER = "sandbox" | "karza" | "authbridge" | "mock"
 *   SANDBOX_API_KEY          = <your-sandbox-key>
 *   SANDBOX_API_SECRET       = <your-sandbox-secret>
 *   KARZA_API_KEY            = <your-karza-key>
 *   AUTHBRIDGE_API_KEY       = <your-authbridge-key>
 *   AUTHBRIDGE_CLIENT_ID     = <your-authbridge-client-id>
 */

export type EntityType = "Pvt Ltd" | "LLP" | "OPC";
export type AvailabilityStatus = "available" | "taken" | "similar_found";

export interface SimilarCompany {
  name: string;
  cin: string;
  state: string;
  status: "Active" | "Struck Off" | "Under Incorporation";
  reason: string;
}

export interface McaComplianceCheck {
  label: string;
  passed: boolean;
  note?: string;
}

export interface McaSearchResult {
  status: AvailabilityStatus;
  query: string;
  normalizedName: string;
  entityType: EntityType;
  fullProposedName: string;
  summary: string;
  advisoryNote: string;
  similarCompanies: SimilarCompany[];
  complianceChecks: McaComplianceCheck[];
  checkedAt: string;
  provider: "mock" | "sandbox" | "karza" | "authbridge";
}

interface MockRegistryEntry {
  core: string;
  name: string;
  cin: string;
  state: string;
  status: "Active" | "Struck Off" | "Under Incorporation";
}

const MOCK_MCA_REGISTRY: MockRegistryEntry[] = [
  {
    core: "tata",
    name: "Tata Consultancy Services Limited",
    cin: "L22210MH1995PLC084781",
    state: "Maharashtra",
    status: "Active",
  },
  {
    core: "reliance",
    name: "Reliance Industries Limited",
    cin: "L17110MH1973PLC019786",
    state: "Maharashtra",
    status: "Active",
  },
  {
    core: "infosys",
    name: "Infosys Limited",
    cin: "L85110KA1981PLC013115",
    state: "Karnataka",
    status: "Active",
  },
  {
    core: "zomato",
    name: "Zomato Limited",
    cin: "L93030DL2010PLC198141",
    state: "Delhi",
    status: "Active",
  },
  {
    core: "swiggy",
    name: "Swiggy Limited",
    cin: "U74110KA2013PLC096530",
    state: "Karnataka",
    status: "Active",
  },
  {
    core: "razorpay",
    name: "Razorpay Software Private Limited",
    cin: "U72200KA2013PTC097389",
    state: "Karnataka",
    status: "Active",
  },
  {
    core: "flipkart",
    name: "Flipkart Internet Private Limited",
    cin: "U51109KA2012PTC066107",
    state: "Karnataka",
    status: "Active",
  },
  {
    core: "vyaparisathi",
    name: "Vyapari Sathi Advisory Services Private Limited",
    cin: "U74999OR2021PTC038192",
    state: "Odisha",
    status: "Active",
  },
  {
    core: "apex",
    name: "Apex Digital Solutions Private Limited",
    cin: "U72900MH2019PTC321450",
    state: "Maharashtra",
    status: "Active",
  },
  {
    core: "bharat",
    name: "Bharat Fintech Ventures Private Limited",
    cin: "U65990DL2020PTC362811",
    state: "Delhi",
    status: "Active",
  },
  {
    core: "kalinga",
    name: "Kalinga Agro Foods Private Limited",
    cin: "U15400OR2018PTC029412",
    state: "Odisha",
    status: "Active",
  },
  {
    core: "utkal",
    name: "Utkal Logistics & Trade LLP",
    cin: "AAU-4812",
    state: "Odisha",
    status: "Active",
  },
  {
    core: "deccan",
    name: "Deccan Cloud Systems Private Limited",
    cin: "U72200TS2021PTC151092",
    state: "Telangana",
    status: "Active",
  },
  {
    core: "surya",
    name: "Surya Renewable Energy Private Limited",
    cin: "U40106GJ2017PTC098210",
    state: "Gujarat",
    status: "Active",
  },
  {
    core: "nova",
    name: "Nova HealthTech Labs Private Limited",
    cin: "U85100KA2022PTC160321",
    state: "Karnataka",
    status: "Active",
  },
  {
    core: "greenleaf",
    name: "GreenLeaf Organics Private Limited",
    cin: "U01100WB2020PTC239145",
    state: "West Bengal",
    status: "Active",
  },
  {
    core: "skyline",
    name: "Skyline Infra Developers LLP",
    cin: "AAV-9021",
    state: "Rajasthan",
    status: "Active",
  },
  {
    core: "verma",
    name: "Verma Trading Co. Private Limited",
    cin: "U51909UP2015PTC072904",
    state: "Uttar Pradesh",
    status: "Active",
  },
];

const RESTRICTED_WORDS = [
  "bank",
  "reserve",
  "national",
  "india govt",
  "parliament",
  "president",
  "ministry",
  "municipal",
  "statutory",
  "stock exchange",
  "sebi",
  "rbi",
];

const GENERIC_WORDS = new Set([
  "private",
  "limited",
  "pvt",
  "ltd",
  "llp",
  "opc",
  "company",
  "technologies",
  "tech",
  "solutions",
  "services",
  "enterprises",
  "ventures",
  "india",
  "global",
  "digital",
  "systems",
  "group",
  "trading",
  "foods",
  "labs",
  "and",
  "co",
  "the",
]);

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getEntitySuffix(entityType: EntityType): string {
  switch (entityType) {
    case "LLP":
      return "LLP";
    case "OPC":
      return "(OPC) Private Limited";
    default:
      return "Private Limited";
  }
}

function normalizeQueryName(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\b(private limited|pvt\.?\s*ltd\.?|llp|\(opc\)|opc)\b/gi, "")
    .trim();
}

export async function checkCompanyNameAvailability(
  query: string,
  entityType: EntityType = "Pvt Ltd"
): Promise<McaSearchResult> {
  /*
   * Production hook example (route through server /api/mca/name-check):
   * if (process.env.NEXT_PUBLIC_MCA_PROVIDER !== "mock") {
   *   const res = await fetch("/api/mca/name-check", {
   *     method: "POST",
   *     headers: { "Content-Type": "application/json" },
   *     body: JSON.stringify({ query, entityType }),
   *   });
   *   return res.json();
   * }
   */

  await delay(450);

  const normalizedName = normalizeQueryName(query);
  const displayName = normalizedName || query.trim();
  const lower = displayName.toLowerCase();
  const tokens = lower
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 3 && !GENERIC_WORDS.has(t));

  const suffix = getEntitySuffix(entityType);
  const fullProposedName = `${displayName} ${suffix}`;

  const hasRestricted = RESTRICTED_WORDS.some((word) => lower.includes(word));
  const hasProperLength = displayName.length >= 3 && displayName.length <= 60;
  const hasCleanChars = /^[a-zA-Z0-9\s&.,'-]+$/.test(displayName);
  const hasDistinctiveWord = tokens.length > 0;

  const exactMatches: SimilarCompany[] = [];
  const nearMatches: SimilarCompany[] = [];

  for (const entry of MOCK_MCA_REGISTRY) {
    const entryLower = entry.name.toLowerCase();
    const isExact =
      lower === entry.core ||
      entryLower.startsWith(`${lower} `) ||
      entryLower === fullProposedName.toLowerCase();

    if (isExact) {
      exactMatches.push({
        name: entry.name,
        cin: entry.cin,
        state: entry.state,
        status: entry.status,
        reason: "Exact core brand name already registered on MCA.",
      });
      continue;
    }

    const tokenHit = tokens.some(
      (t) => entry.core === t || (t.length >= 4 && entryLower.includes(t))
    );
    if (tokenHit) {
      nearMatches.push({
        name: entry.name,
        cin: entry.cin,
        state: entry.state,
        status: entry.status,
        reason: "Phonetic or prefix similarity with an existing registered entity.",
      });
    }
  }

  const complianceChecks: McaComplianceCheck[] = [
    {
      label: "Length & formatting check (3–60 chars)",
      passed: hasProperLength && hasCleanChars,
      note: hasProperLength
        ? "Clean formatting for SPICe+ Part A"
        : "Use 3–60 alphanumeric characters",
    },
    {
      label: "Distinctive prefix check",
      passed: hasDistinctiveWord,
      note: hasDistinctiveWord
        ? "Includes a unique brand identifier"
        : "Add a distinctive word before generic terms like Tech/Solutions",
    },
    {
      label: "Restricted / Govt keyword check",
      passed: !hasRestricted,
      note: hasRestricted
        ? "Contains restricted word requiring Central Govt approval"
        : "No prohibited statutory terms detected",
    },
    {
      label: "Existing trademark / MCA conflict check",
      passed: exactMatches.length === 0 && nearMatches.length === 0,
      note:
        exactMatches.length > 0
          ? "Direct name conflict found"
          : nearMatches.length > 0
          ? "Similar entity names exist — consider an extra prefix"
          : "No direct conflict in simulated MCA registry",
    },
  ];

  let status: AvailabilityStatus = "available";
  let summary = `"${fullProposedName}" appears available for reservation.`;
  let advisoryNote =
    "Great pick! Our local incorporation expert can verify live MCA & IP India Class databases and file SPICe+ Part A right away.";
  let similarCompanies: SimilarCompany[] = [];

  if (hasRestricted || exactMatches.length > 0) {
    status = "taken";
    similarCompanies = exactMatches.length > 0 ? exactMatches : nearMatches;
    summary = hasRestricted
      ? `"${displayName}" contains a restricted government/regulatory keyword.`
      : `"${fullProposedName}" matches an existing registered company.`;
    advisoryNote =
      "ROC is likely to reject this name as-is. Add a unique coined prefix or message our local CS team on WhatsApp for 3 approval-safe alternatives.";
  } else if (nearMatches.length > 0 || !hasDistinctiveWord) {
    status = "similar_found";
    similarCompanies = nearMatches.slice(0, 4);
    summary = !hasDistinctiveWord
      ? `"${displayName}" is too generic on its own for MCA approval.`
      : `Similar registered names found for "${displayName}".`;
    advisoryNote =
      "MCA often raises resubmission queries when names share prefixes or generic words. Our team can advise a subtle modification before filing.";
  }

  return {
    status,
    query: query.trim(),
    normalizedName: displayName,
    entityType,
    fullProposedName,
    summary,
    advisoryNote,
    similarCompanies,
    complianceChecks,
    checkedAt: new Date().toISOString(),
    provider: "mock",
  };
}
