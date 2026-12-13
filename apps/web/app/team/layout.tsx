import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { HACKATHON, REPO_URL } from "@/lib/site";
import { Cta, RepoLink } from "../_landing/kit";

const PAGE_WIDTH = "mx-auto w-full max-w-[1440px] px-[clamp(20px,5vw,72px)]";

/** Public, indexable pages about the people who built TAPat. */
export default function TeamLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex min-h-dvh flex-col bg-cream text-forest">
      <header className={`${PAGE_WIDTH} flex min-h-[84px] items-center justify-between`}>
        <Link href="/" aria-label="TAPat home">
          <Image src="/tapat-logo.png" alt="" width={74} height={44} className="h-11 w-auto" />
        </Link>
        <div className="flex items-center gap-3 sm:gap-5">
          <RepoLink />
          <Cta href="/login" look="forest" size="sm">
            Open the app
          </Cta>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-text py-8 text-surface">
        <div className={`${PAGE_WIDTH} flex flex-col gap-2`}>
          <p className="text-caption">TAPat is a prototype fuel-aid program for Philippine tricycle drivers, built for the {HACKATHON} on Stellar Testnet.</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/" className="text-caption underline underline-offset-4">
              About TAPat
            </Link>
            <a href={REPO_URL} className="text-caption underline underline-offset-4">
              Source code on GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
