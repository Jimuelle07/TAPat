import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BRAND, SITE_URL, TEAM } from "@/lib/site";

export const alt = "Profile card of a TAPat team member: photo, name, and role.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return TEAM.map(({ slug }) => ({ slug }));
}

const logoSrc = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/tapat-app-icon-1024.png"))).toString("base64")}`;

/** One member's social card: photo in an accent ring, name, and role on the Forest ground. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = TEAM.find((m) => m.slug === slug);
  if (!member) return new Response("Not found", { status: 404 });
  const photoSrc = `data:image/jpeg;base64,${(await readFile(join(process.cwd(), "public", member.photo))).toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 72, background: BRAND.deep, color: BRAND.surface }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ display: "flex", width: 96, height: 96, borderRadius: 22, overflow: "hidden", background: BRAND.surface }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> only */}
            <img src={logoSrc} width={96} height={96} alt="" />
          </div>
          <div style={{ fontSize: 40 }}>TAPat</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
          <div style={{ display: "flex", width: 320, height: 320, borderRadius: 9999, overflow: "hidden", border: `8px solid ${BRAND.accent}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> only */}
            <img src={photoSrc} width={320} height={320} alt="" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 640 }}>
            <div style={{ fontSize: 72, lineHeight: 1.05, letterSpacing: -2 }}>{member.name}</div>
            <div style={{ fontSize: 36, lineHeight: 1.25, color: BRAND.accent }}>{member.role}</div>
            <div style={{ fontSize: 28, opacity: 0.85 }}>TAPat · fuel aid that can say no</div>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, opacity: 0.85 }}>{`${SITE_URL.replace("https://", "")}/team/${slug}`}</div>
      </div>
    ),
    size,
  );
}
