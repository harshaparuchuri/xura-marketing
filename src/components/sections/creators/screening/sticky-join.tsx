"use client";

import { animated, useSpring } from "@react-spring/web";
import { useEffect, useState } from "react";

import { SCREENING_CTA } from "@/data/pulse-creators";
import { useFreeSlots } from "@/hooks/use-free-slots";

/**
 * Slim "Get my report" bar pinned to the bottom of the screen (bottom-right
 * and narrow on wider screens, so it covers less of the left-aligned headings). It springs in
 * once the hero sign-up has scrolled away and springs out when the footer
 * ticket (`#join`) is on screen, so there is always one way to sign up, never two.
 */
interface StickyJoinProps {
  /** id of the hero element whose leaving the screen shows the bar. */
  afterId: string;
  /** id of the footer sign-up; the bar hides while it is visible. */
  targetId: string;
  /** Where the button jumps (defaults to `targetId`); the closing heading, so it lands on content, not padding. */
  anchorId?: string;
}

export const StickyJoin = ({
  afterId,
  targetId,
  anchorId,
}: StickyJoinProps) => {
  const [pastHero, setPastHero] = useState(false);
  const [atTarget, setAtTarget] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(afterId);
    const target = document.getElementById(targetId);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero)
          setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0);
        if (e.target === target) setAtTarget(e.isIntersecting);
      }
    });
    if (hero) io.observe(hero);
    if (target) io.observe(target);
    return () => io.disconnect();
  }, [afterId, targetId]);

  const show = pastHero && !atTarget;
  const full = useFreeSlots()?.left === 0;
  const copy = SCREENING_CTA.sticky;
  const style = useSpring({
    y: show ? 0 : 140,
    opacity: show ? 1 : 0,
    config: { tension: 260, friction: 26 },
  });

  return (
    <animated.aside
      aria-label="Get a free report"
      inert={!show}
      style={{
        transform: style.y.to((v) => `translateY(${v}%)`),
        opacity: style.opacity,
      }}
      className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-2xl items-center sm:inset-x-auto sm:right-4 sm:bottom-4 sm:max-w-lg justify-between gap-4 rounded-full border border-sr-card-edge bg-sr-card/95 py-2 pl-5 pr-2 shadow-sr-screen backdrop-blur"
    >
      <p className="text-sm leading-snug">
        <span className="font-medium">{full ? copy.fullLead : copy.lead}</span>{" "}
        <span className="hidden text-sr-dim sm:inline">
          {full ? copy.fullRest : copy.rest}
        </span>
      </p>
      <a
        href={`#${anchorId ?? targetId}`}
        className="pill pill-inverse shrink-0"
      >
        {full ? copy.fullButton : copy.button}
      </a>
    </animated.aside>
  );
};
