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

export const HACKATHON = "Velo x Noir Agentic Payment Hackathon";

/** From the certificate of achievement in `public/team/hackathon-certificate.jpg`. */
export const HACKATHON_AWARD = `2nd place, ${HACKATHON} (December 12, 2026)`;

/** Hackathon pictures on /team; `wide` spans the whole row. Sizes are the files' own. */
export const TEAM_GALLERY = [
  {
    src: "/team/meet-the-team.jpg",
    width: 1600,
    height: 900,
    wide: true,
    alt: "Meet the team graphic with photos of Jimuelle Patron, Yancy Allen Tiburcio, Wiljean Mae Ariola, and Catherine Manuel.",
    caption: "Jimuelle, Yancy, Wiljean, and Catherine: the four people behind TAPat.",
  },
  {
    src: "/team/hackathon-certificate.jpg",
    width: 1600,
    height: 900,
    wide: false,
    alt: `Certificate of Achievement awarding TAPat 2nd place in the ${HACKATHON}, dated December 12, 2026, signed by Richie De Guzman, Noir founder, and Carl Bergado, Velo founder.`,
    caption: `2nd place in the ${HACKATHON}, awarded on December 12, 2026.`,
  },
  {
    src: "/team/live-demo.jpg",
    width: 1272,
    height: 760,
    wide: false,
    alt: "The TAPat landing page on screen during the team's live hackathon pitch, with the team on camera below it.",
    caption: "Pitching TAPat live: the landing page on screen and the team on camera.",
  },
] as const;

/** The Organization node every page's JSON-LD points its people at. */
export const TEAM_ORG_ID = `${SITE_URL}/#team`;

export type TeamMember = {
  slug: string;
  /** Display name, what people search. */
  name: string;
  /** With middle initial. */
  fullName: string;
  givenName: string;
  familyName: string;
  role: string;
  /** Public path, 400×400 JPEG. */
  photo: string;
  linkedin: string;
  github: string;
};

export const TEAM: readonly TeamMember[] = [
  {
    slug: "jimuelle-patron",
    name: "Jimuelle Patron",
    fullName: "Jimuelle R. Patron",
    givenName: "Jimuelle",
    familyName: "Patron",
    role: "Product Manager and Research Engineer",
    photo: "/team/jimuelle-patron.jpg",
    linkedin: "https://www.linkedin.com/in/jimuellepatron/",
    github: "https://github.com/Jimuelle07",
  },
  {
    slug: "yancy-allen-tiburcio",
    name: "Yancy Allen Tiburcio",
    fullName: "Yancy Allen S. Tiburcio",
    givenName: "Yancy Allen",
    familyName: "Tiburcio",
    role: "Software Developer",
    photo: "/team/yancy-allen-tiburcio.jpg",
    linkedin: "https://www.linkedin.com/in/yancy-allen-tiburcio-754155404/",
    github: "https://github.com/yncyyalln",
  },
  {
    slug: "wiljean-mae-ariola",
    name: "Wiljean Mae Ariola",
    fullName: "Wiljean Mae G. Ariola",
    givenName: "Wiljean Mae",
    familyName: "Ariola",
    role: "Researcher and Quality Assurance",
    photo: "/team/wiljean-mae-ariola.jpg",
    linkedin: "https://www.linkedin.com/in/wiljean-mae-ariola-a44453376/",
    github: "https://github.com/Wiljean-Mae",
  },
  {
    slug: "catherine-manuel",
    name: "Catherine Manuel",
    fullName: "Catherine Joyce V. Manuel",
    givenName: "Catherine Joyce",
    familyName: "Manuel",
    role: "Researcher and Quality Assurance",
    photo: "/team/catherine-manuel.jpg",
    linkedin: "https://www.linkedin.com/in/catherine-manuel/",
    github: "https://github.com/cinaxinn",
  },
];

export const memberUrl = (member: TeamMember) => `${SITE_URL}/team/${member.slug}`;

/** The one sentence about a person: meta description, Person `description`, and profile paragraph. */
export const memberDescription = (m: TeamMember) =>
  `${m.name}, ${m.role} on the TAPat team. TAPat is an AI fuel-aid prototype for Philippine tricycle drivers.`;

/** schema.org Person for one member; the same @id on every page so crawlers merge them. */
export function personSchema(member: TeamMember) {
  return {
    "@type": "Person",
    "@id": `${memberUrl(member)}#person`,
    name: member.name,
    alternateName: member.fullName,
    givenName: member.givenName,
    familyName: member.familyName,
    jobTitle: member.role,
    description: memberDescription(member),
    image: `${SITE_URL}${member.photo}`,
    url: memberUrl(member),
    sameAs: [member.linkedin, member.github],
    memberOf: { "@id": TEAM_ORG_ID },
  };
}

/** The team as an Organization node. */
export const TEAM_ORG_SCHEMA = {
  "@type": "Organization",
  "@id": TEAM_ORG_ID,
  name: "TAPat team",
  url: SITE_URL,
  logo: `${SITE_URL}/tapat-app-icon-1024.png`,
  sameAs: [REPO_URL],
  award: HACKATHON_AWARD,
  member: TEAM.map((member) => ({ "@id": `${memberUrl(member)}#person` })),
};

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
