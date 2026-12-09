import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { AuthProvider, RequireLogin } from "../(app)/_components/Auth";
import { QUIET_LIVERY } from "../(app)/_components/fonts";
import { DeviceRedirect } from "../DeviceRedirect";
import { Shell } from "./_components/Shell";
import { Sidebar } from "./_components/Sidebar";

// Behind the officer login: nothing here belongs in search results. `follow` still lets crawlers reach the landing page.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function DesktopLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <AuthProvider>
      <Suspense fallback={null}>
        <DeviceRedirect />
      </Suspense>
      <div className={QUIET_LIVERY}>
        <Shell
          sidebar={
            <Suspense fallback={null}>
              <Sidebar />
            </Suspense>
          }
        >
          <Suspense fallback={null}>
            <RequireLogin>{children}</RequireLogin>
          </Suspense>
        </Shell>
      </div>
    </AuthProvider>
  );
}
