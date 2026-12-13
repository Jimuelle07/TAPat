import Link from "next/link";
import type { ReactNode } from "react";
import { splitNumbers } from "@/lib/numbers";
import { REPO_URL } from "@/lib/site";

/*
 * Server-safe kit pieces for the landing page. The app's own Chip and Receipt live in client modules that pull in
 * auth and fetch code, so the landing keeps these small copies instead.
 */

/** The repo link in the top-right of the public headers: the GitHub mark, plus its name from `sm` up. */
export function RepoLink() {
  return (
    <a href={REPO_URL} aria-label="TAPat source code on GitHub" className="inline-flex h-11 min-w-11 items-center justify-center gap-2 text-[15px] font-medium underline-offset-4 hover:underline">
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
      </svg>
      <span className="hidden sm:inline">GitHub</span>
    </a>
  );
}

export type ChipTone = "outline" | "mint" | "accent" | "danger" | "frozen" | "ink";

/** Same map as the app's Chip (`app/(app)/_components/ui.tsx`). */
export const CHIP: Record<ChipTone, string> = {
  outline: "border-text bg-raised text-text",
  mint: "border-text bg-mint text-text",
  accent: "border-text bg-accent text-text",
  danger: "border-danger bg-danger text-surface",
  frozen: "border-text bg-frozen text-text",
  ink: "border-text bg-text text-surface",
};

/** Status is always written out, so colour is never the only signal. */
export function Stamp({ tone, children }: { tone: ChipTone; children: ReactNode }) {
  return <span className={`inline-flex w-fit shrink-0 items-center rounded-sm border-[1.5px] px-2 py-1 text-caption ${CHIP[tone]}`}>{children}</span>;
}

/**
 * Sets a string's numbers in the number font (`.num`), leaving the words around them in the surrounding font, and gives
 * the peso sign its own font (`.peso`).
 */
export function Nums({ children, svg = false }: { children: string; svg?: boolean }) {
  const Tag = svg ? "tspan" : "span";
  return (
    <>
      {splitNumbers(children).map((part, i) =>
        i % 2 === 1 ? (
          <Tag key={i} className="num">
            {part.startsWith("₱") ? <Tag className="peso">₱</Tag> : null}
            {part.replace("₱", "")}
          </Tag>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** The torn bottom edge of a receipt, as on the station page. */
export function TearEdge({ teeth = 30 }: { teeth?: number }) {
  const points = Array.from({ length: teeth * 2 + 1 }, (_, i) => `${(i / (teeth * 2)) * 100},${i % 2 === 0 ? 0 : 10}`).join(" ");
  return (
    <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none" className="block h-[10px] w-full overflow-visible">
      <polyline points={points} className="fill-raised stroke-text" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

const CTA_LOOK = {
  accent: "cta-raised bg-accent text-text hover:bg-accent-tint",
  primary: "cta-raised bg-primary text-surface hover:bg-pressed",
  outline: "cta-outline border-[1.5px] border-current hover:bg-current/10",
  forest: "cta-raised bg-forest text-cream hover:bg-pressed",
};

const CTA_SIZE = { lg: "h-[54px] px-6 text-label", sm: "h-11 px-4 text-label", xl: "h-[54px] px-5 text-[17px] font-semibold" };

export function Cta({ href, look, size = "lg", children }: { href: string; look: keyof typeof CTA_LOOK; size?: keyof typeof CTA_SIZE; children: ReactNode }) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={`group inline-flex items-center gap-2 rounded-md whitespace-nowrap transition-colors duration-200 ${CTA_SIZE[size]} ${CTA_LOOK[look]}`}
    >
      {children}
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-200 group-hover:translate-x-0.5"
      >
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </Link>
  );
}
