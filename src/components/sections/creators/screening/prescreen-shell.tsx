import Link from "next/link";

import { PreScreenLogo } from "@/components/brand/prescreen-logo";
import { SiteFooter } from "@/components/sections/site-footer";

/**
 * Frame for the Prescreen sub-pages (thumbnail tester, guides): the same
 * violet, dark, standalone page as /prescreen, with the wordmark (linking home)
 * and one "Prescreen a video" pill in the header, then the minimal site footer.
 */
export const PreScreenShell = ({ children }: { children: React.ReactNode }) => (
  <div
    data-standalone-page
    className="palette-violet theme-sr theme-sr-dark min-h-dvh bg-sr-void text-sr-ink"
  >
    <header className="shell flex items-center justify-between gap-4 py-6">
      <Link
        href="/prescreen"
        aria-label="Xura Prescreen home"
        className="text-background"
      >
        <PreScreenLogo className="text-xl sm:text-2xl" />
      </Link>
      <Link
        href="/prescreen#screening-cta"
        className="pill pill-inverse shrink-0"
      >
        Prescreen a video
      </Link>
    </header>
    <main id="main">{children}</main>
    <SiteFooter minimal />
  </div>
);
