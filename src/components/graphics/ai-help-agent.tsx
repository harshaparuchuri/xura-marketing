"use client";

import { animated, useSpring } from "@react-spring/web";
import { useCallback, useEffect, useRef, useState } from "react";

import { AiOrb } from "@/components/graphics/ai-orb";
import { useOrbDock } from "@/hooks/use-orb-dock";
import { usePathname } from "next/navigation";

import { hasDeck, OrbMenu } from "@/components/common/orb-menu";
import { trackEvent } from "@/lib/analytics";

/**
 * AiHelpAgent — floating orb in the viewport's bottom-right on desktop.
 * Doubles as the KnowledgeGraph's centrepiece: while any surface publishes
 * a dock target via `useOrbDock`, the orb springs from its default
 * bottom-right rest into that slot and scales up. When the target clears,
 * it springs back home.
 *
 * Also hosted by Meera's slot in the AI employees roster (OrbDockSlot), where
 * it takes her accent colour. Clicking it opens `OrbMenu`: the capabilities
 * deck form (email → direct PDF download).
 *
 * Auto-open: once per visit, after 20 s on the site (counted across pages via
 * sessionStorage), the deck form opens by itself — unless the visitor already
 * has the deck, has closed it this visit, or is on a skip page (/trial,
 * /privacy). Desktop only, like the orb.
 *
 * Hidden on mobile so it doesn't compete with the WhatsApp CTA.
 */

const AUTO_OPEN_MS = 20_000;
const SKIP_AUTO = ["/trial", "/privacy"];
const SESSION_START = "xura-visit-start";
const SESSION_DONE = "xura-deck-auto-done";

const session = {
  get: (k: string): string | null => {
    try {
      return window.sessionStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      window.sessionStorage.setItem(k, v);
    } catch {
      // Storage blocked: auto-open may repeat per page load; harmless.
    }
  },
};

const REST_SIZE = 61;

export const AiHelpAgent = () => {
  const target = useOrbDock((s) => s.target);
  const anchorRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const focusOrb = useCallback(() => buttonRef.current?.focus(), []);
  const pathname = usePathname();

  // Open the deck form by itself once per visit, 20 s after the visit started.
  useEffect(() => {
    if (SKIP_AUTO.some((p) => pathname.startsWith(p))) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    if (session.get(SESSION_DONE) || hasDeck()) return;
    const now = Date.now();
    const start = Number(session.get(SESSION_START)) || now;
    session.set(SESSION_START, String(start));
    const t = window.setTimeout(
      () => {
        if (session.get(SESSION_DONE) || hasDeck()) return;
        session.set(SESSION_DONE, "1");
        trackEvent("deck_auto_open");
        setMenuOpen(true);
      },
      Math.max(0, AUTO_OPEN_MS - (now - start)),
    );
    return () => window.clearTimeout(t);
  }, [pathname]);
  const [anchor, setAnchor] = useState<{ cx: number; cy: number } | null>(null);

  // Cache the resting anchor position (bottom-right dock) so the spring can
  // interpolate deltas from it. Re-measure on resize / scroll.
  useEffect(() => {
    const measure = () => {
      const el = anchorRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setAnchor({ cx: r.left + r.width / 2, cy: r.top + r.height / 2 });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Deltas + scale factor to reach the docked target.
  const docked = target && anchor;
  const dx = docked ? target.cx - anchor.cx : 0;
  const dy = docked ? target.cy - anchor.cy : 0;
  // Scales up or down to the slot (e.g. 36px run card, 88px 404 page).
  const scale = docked ? target.size / REST_SIZE : 1;

  const spring = useSpring({
    x: dx,
    y: dy,
    scale,
    config: { tension: 140, friction: 26 },
  });

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-40 hidden md:block">
      {/* Anchor stays put; it's a size-preserving box that the animated
          child transforms out of. Measuring this ref gives us the rest
          centre in viewport coordinates. */}
      <div ref={anchorRef} style={{ width: REST_SIZE, height: REST_SIZE }}>
        <animated.button
          ref={buttonRef}
          type="button"
          data-orb-trigger
          onClick={() => {
            session.set(SESSION_DONE, "1");
            setMenuOpen((o) => !o);
          }}
          aria-label="Get the Xura capabilities deck"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          title="Get our capabilities deck"
          className="pointer-events-auto block cursor-pointer rounded-full"
          style={{
            width: REST_SIZE,
            height: REST_SIZE,
            transformOrigin: "center center",
            transform: spring.x.to(
              (x) =>
                `translate3d(${x}px, ${spring.y.get()}px, 0) scale(${spring.scale.get()})`,
            ),
            willChange: "transform",
          }}
        >
          {/* Docked: face forward like the roster orbs; free-floating: the usual 3D spin. */}
          {/* Monochrome by default (site theme); a dock slot may still pass its own accent. */}
          <AiOrb
            size={REST_SIZE}
            expressive
            accent={target?.accent ?? "var(--muted)"}
            spin={target ? false : undefined}
          />
        </animated.button>
      </div>
      <OrbMenu open={menuOpen} onClose={closeMenu} returnFocus={focusOrb} />
    </div>
  );
};
