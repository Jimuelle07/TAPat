import type { Metadata } from "next";
import Image from "next/image";
import { HACKATHON, SITE_NAME, SITE_URL, TEAM, TEAM_GALLERY, TEAM_ORG_ID, TEAM_ORG_SCHEMA, personSchema } from "@/lib/site";
import { JsonLd } from "../JsonLd";
import { MemberCard } from "../_landing/Team";

const TITLE = "The TAPat team: Jimuelle Patron, Yancy Allen Tiburcio, Wiljean Mae Ariola, Catherine Manuel";
const DESCRIPTION =
  "Meet the team behind TAPat, the AI fuel-aid prototype for Philippine tricycle drivers: Jimuelle Patron, Yancy Allen Tiburcio, Wiljean Mae Ariola, and Catherine Manuel.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/team" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_PH", url: "/team", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/team#page`,
      url: `${SITE_URL}/team`,
      name: TITLE,
      about: { "@id": TEAM_ORG_ID },
      image: TEAM_GALLERY.map((picture) => `${SITE_URL}${picture.src}`),
      isPartOf: { "@id": `${SITE_URL}/#website` },
      inLanguage: "en",
    },
    TEAM_ORG_SCHEMA,
    ...TEAM.map(personSchema),
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Team", item: `${SITE_URL}/team` },
      ],
    },
  ],
};

export default function TeamPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-[clamp(20px,5vw,72px)] py-16 lg:py-24">
      <JsonLd data={JSON_LD} />
      <div className="flex flex-col gap-5">
        <h1 className="text-[clamp(40px,5vw,64px)] leading-none font-semibold tracking-[-0.02em]">Meet the TAPat team</h1>
        <p className="max-w-[60ch] text-[18px] leading-[1.55] text-muted">
          TAPat was built by four people for the {HACKATHON}: an AI agent that funds, caps, and returns fuel aid for Philippine tricycle drivers.
        </p>
      </div>
      <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {TEAM.map((m) => (
          <MemberCard key={m.slug} member={m} heading="h2" />
        ))}
      </ul>
      <section aria-labelledby="hackathon" className="flex flex-col gap-8 border-t border-forest/15 pt-16">
        <h2 id="hackathon" className="text-[clamp(28px,3vw,40px)] leading-tight font-semibold tracking-[-0.01em]">
          At the hackathon
        </h2>
        <div className="grid gap-10 md:grid-cols-2">
          {TEAM_GALLERY.map((picture) => (
            <figure key={picture.src} className={`flex flex-col gap-3 ${picture.wide ? "md:col-span-2" : ""}`}>
              <Image
                draggable={false}
                src={picture.src}
                alt={picture.alt}
                width={picture.width}
                height={picture.height}
                sizes={picture.wide ? "(min-width: 1440px) 1296px, 100vw" : "(min-width: 1440px) 628px, (min-width: 768px) 50vw, 100vw"}
                className="h-auto w-full rounded-2xl border border-forest/15"
              />
              <figcaption className="text-[16px] leading-[1.5] text-muted">{picture.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
