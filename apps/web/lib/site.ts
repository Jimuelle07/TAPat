// Public facts about the site, shared by the root metadata, robots, sitemap, manifest, social images, and JSON-LD.

/** The public production origin (README "Live website"). Canonical URLs and social cards point here. */
export const SITE_URL = "https://tapat-nine.vercel.app";

export const SITE_NAME = "TAPat";

export const SITE_TAGLINE = "Fuel aid that can say no";

/** Kept under ~160 characters so search results show it whole. */
export const SITE_DESCRIPTION =
  "An AI agent funds, caps, and returns fuel aid for Philippine tricycle drivers: NFC card taps, Noir escrow limits on Stellar, unspent aid back the same day.";

export const REPO_URL = "https://github.com/Jimuelle07/TAPat";

/** Matches `--color-surface` and `--color-primary-deep` in app/globals.css. */
export const BRAND = { surface: "#fbf5e3", deep: "#29664e", text: "#1b2e28", accent: "#f7b93e" } as const;

export const TEAM = [
  { name: "Jimuelle R. Patron", role: "Project Manager", github: "https://github.com/Jimuelle07" },
  { name: "Yancy Allen S. Tiburcio", role: "Developer", github: "https://github.com/yncyyalln" },
  { name: "Wiljean Mae G. Ariola", role: "Researcher", github: "https://github.com/Wiljean-Mae" },
  { name: "Catherine Joyce V. Manuel", role: "Researcher", github: "https://github.com/cinaxinn" },
] as const;

export const KEYWORDS = [
  "fuel subsidy",
  "fuel aid",
  "tricycle drivers",
  "Philippines",
  "TODA",
  "LGU",
  "ghost beneficiaries",
  "AI agent",
  "agentic payments",
  "NFC card",
  "escrow",
  "Stellar",
  "Soroban",
  "Noir",
  "Velo",
];
