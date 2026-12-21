"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { MobileDeckPrompt } from "@/components/common/mobile-deck-prompt";
import { AiHelpAgent } from "@/components/graphics/ai-help-agent";
import { STANDALONE_MARKER, isStandalonePage } from "@/lib/standalone-pages";

/**
 * The Xura B2B floating widgets: the orb (desktop) and the deck prompt
 * (phones). Not rendered on standalone pages such as `/pulse/creators`,
 * which have their own brand (decisions-log: "Creator page stands apart", 2026-12-20).
 * A page counts as standalone by its path, or by carrying the
 * `data-standalone-page` marker (so it also holds when the page is served
 * under another address, e.g. a hosted preview).
 */
export const SiteWidgets = () => {
  const pathname = usePathname();
  const [marked, setMarked] = useState(false);
  useEffect(() => {
    setMarked(Boolean(document.querySelector(`[${STANDALONE_MARKER}]`)));
  }, [pathname]);
  if (marked || isStandalonePage(pathname)) return null;
  return (
    <>
      <AiHelpAgent />
      <MobileDeckPrompt />
    </>
  );
};
