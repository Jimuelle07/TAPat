import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BRAND, SITE_URL } from "@/lib/site";

export const alt = "TAPat: fuel aid that can say no. An AI agent funds, caps, and returns fuel aid for Philippine tricycle drivers.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoSrc = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/tapat-app-icon-1024.png"))).toString("base64")}`;

/** The social card for every page: the landing hero's headline on its Forest ground. */
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 72, background: BRAND.deep, color: BRAND.surface }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ display: "flex", width: 120, height: 120, borderRadius: 28, overflow: "hidden", background: BRAND.surface }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> only */}
            <img src={logoSrc} width={120} height={120} alt="" />
          </div>
          <div style={{ fontSize: 44 }}>TAPat</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 1.05, letterSpacing: -2 }}>
            Fuel aid that can say&nbsp;<span style={{ color: BRAND.accent }}>no.</span>
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.3, maxWidth: 980 }}>
            An AI agent funds, caps, and returns fuel aid for Philippine tricycle drivers. The limits are enforced on-chain.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, opacity: 0.85 }}>
          <span>Noir policies · Stellar Testnet · Velo</span>
          <span>{SITE_URL.replace("https://", "")}</span>
        </div>
      </div>
    ),
    size,
  );
}
