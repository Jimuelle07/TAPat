import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_NAME, SITE_URL, TEAM, TEAM_ORG_SCHEMA, memberDescription, memberUrl, personSchema } from "@/lib/site";
import { JsonLd } from "../../JsonLd";
import { RING } from "../../_landing/Team";

// Cache Components: every slug is prerendered and any other slug is a 404.
export function generateStaticParams() {
  return TEAM.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

const findMember = (slug: string) => TEAM.find((m) => m.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = findMember((await params).slug);
  if (!m) return {};
  const description = memberDescription(m);
  return {
    title: `${m.name}, ${m.role}`,
    description,
    alternates: { canonical: `/team/${m.slug}` },
    openGraph: {
      type: "profile",
      firstName: m.givenName,
      lastName: m.familyName,
      siteName: SITE_NAME,
      locale: "en_PH",
      url: `/team/${m.slug}`,
      title: `${m.name} · TAPat`,
      description,
    },
    twitter: { card: "summary_large_image", title: `${m.name} · TAPat`, description },
  };
}

const LINK = "underline underline-offset-4";

export default async function MemberPage({ params }: Props) {
  const { slug } = await params;
  const member = findMember(slug);
  if (!member) notFound();
  const url = memberUrl(member);
  const others = TEAM.filter((o) => o.slug !== member.slug);

  return (
    <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-[clamp(20px,5vw,72px)] py-16 md:grid-cols-[minmax(0,320px)_1fr] md:items-start lg:py-24">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfilePage",
              "@id": `${url}#page`,
              url,
              name: `${member.name}, ${member.role} · TAPat`,
              mainEntity: { "@id": `${url}#person` },
              isPartOf: { "@id": `${SITE_URL}/#website` },
              inLanguage: "en",
            },
            personSchema(member),
            TEAM_ORG_SCHEMA,
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Team", item: `${SITE_URL}/team` },
                { "@type": "ListItem", position: 3, name: member.name, item: url },
              ],
            },
          ],
        }}
      />
      <Image
        draggable={false}
        src={member.photo}
        alt={`${member.name}, ${member.role} of TAPat`}
        width={400}
        height={400}
        priority
        sizes="320px"
        className={`aspect-square w-full max-w-[320px] rounded-full border-[6px] object-cover ${RING[member.slug]}`}
      />
      <div className="flex flex-col gap-5">
        <h1 className="text-[clamp(40px,5vw,64px)] leading-none font-semibold tracking-[-0.02em]">{member.name}</h1>
        <p className="text-[20px] font-medium">{member.role} · TAPat</p>
        <p className="max-w-[60ch] text-[18px] leading-[1.55] text-muted">{memberDescription(member)}</p>
        <p className="flex flex-wrap gap-x-4 gap-y-2 text-[17px]">
          <span>{member.givenName} on</span>
          <a href={member.linkedin} aria-label={`${member.name} on LinkedIn`} className={`font-medium ${LINK}`}>
            LinkedIn
          </a>
          <a href={member.github} aria-label={`${member.name} on GitHub`} className={`font-medium ${LINK}`}>
            GitHub
          </a>
        </p>
        <h2 className="mt-6 text-[20px] font-medium">Also on the team</h2>
        <ul className="flex flex-col gap-2 text-[17px]">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/team/${o.slug}`} className={LINK}>
                {o.name}
              </Link>{" "}
              — {o.role}
            </li>
          ))}
        </ul>
        <Link href="/team" className={`text-[17px] font-medium ${LINK}`}>
          All team members
        </Link>
      </div>
    </div>
  );
}
