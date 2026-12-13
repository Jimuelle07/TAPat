import Image from "next/image";
import Link from "next/link";
import { HACKATHON, TEAM, type TeamMember } from "@/lib/site";

const PAGE_WIDTH = "mx-auto w-full max-w-[1440px] px-[clamp(20px,5vw,72px)]";

/** Each member's ring colour, as in the team graphic. */
export const RING: Record<string, string> = {
  "jimuelle-patron": "border-accent",
  "yancy-allen-tiburcio": "border-primary",
  "wiljean-mae-ariola": "border-ring-accent",
  "catherine-manuel": "border-declined",
};

export function MemberCard({ member, heading: Heading }: { member: TeamMember; heading: "h2" | "h3" }) {
  return (
    <li className="flex flex-col items-center gap-3 text-center">
      <Image
        draggable={false}
        src={member.photo}
        alt={`${member.name}, ${member.role} of TAPat`}
        width={400}
        height={400}
        sizes="(min-width: 1024px) 240px, (min-width: 640px) 40vw, 70vw"
        className={`aspect-square w-full max-w-[240px] rounded-full border-[6px] object-cover ${RING[member.slug]}`}
      />
      <Heading className="text-[22px] leading-snug font-medium">
        <Link href={`/team/${member.slug}`} className="underline-offset-4 hover:underline">
          {member.name}
        </Link>
      </Heading>
      <p className="text-[15px] text-muted">{member.role}</p>
      <p className="flex gap-4 text-[15px] font-medium">
        <a href={member.linkedin} aria-label={`${member.name} on LinkedIn`} className="underline underline-offset-4">
          LinkedIn
        </a>
        <a href={member.github} aria-label={`${member.name} on GitHub`} className="underline underline-offset-4">
          GitHub
        </a>
      </p>
    </li>
  );
}

/** The four builders, linked to their profile pages. No client JS. */
export function TeamSection() {
  return (
    <section id="team" className="ctr">
      <div className={`${PAGE_WIDTH} flex flex-col gap-12 py-20 lg:py-36`}>
        <h2 className="ctr-h font-serif-soft">
          Meet the <em>team.</em>
        </h2>
        <p className="ctr-lead">
          Four people built TAPat for the {HACKATHON}.{" "}
          <Link href="/team" className="underline underline-offset-4">
            More about the team
          </Link>
          .
        </p>
        <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <MemberCard key={m.slug} member={m} heading="h3" />
          ))}
        </ul>
      </div>
    </section>
  );
}
