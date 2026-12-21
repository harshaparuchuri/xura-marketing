"use client";

import { useEffect, useId, useRef, useState } from "react";

import { FORM } from "@/components/sections/creators/screening/form-styles";
import {
  FeedCard,
  type FeedTone,
} from "@/components/sections/creators/tester/feed-card";
import { FEED_NEIGHBOURS, TESTER } from "@/data/prescreen-tester";
import { trackEvent } from "@/lib/analytics";

/**
 * The free thumbnail tester: two slots (image + title), a channel name, and
 * three views: side by side, a desktop home feed and a phone feed, each in a
 * dark or light feed. Images are read as local object URLs (revoked when
 * replaced or on unmount); nothing leaves the browser.
 */
type Slot = "A" | "B";
type View = keyof typeof TESTER.views;

const pill = (on: boolean) =>
  `rounded-full border px-4 py-1.5 text-sm transition-colors duration-[var(--duration-fast)] ease-entrance ${
    on
      ? "border-sr-ink bg-sr-ink text-sr-void"
      : "border-sr-card-edge text-sr-ink hover:border-sr-dim"
  }`;

export const ThumbnailTester = () => {
  const uid = useId();
  const [img, setImg] = useState<Record<Slot, string | null>>({
    A: null,
    B: null,
  });
  const [title, setTitle] = useState<Record<Slot, string>>({
    ...TESTER.defaultTitle,
  });
  const [channel, setChannel] = useState<string>(TESTER.defaultChannel);
  const [view, setView] = useState<View>("side");
  const [showing, setShowing] = useState<Slot>("A");
  const [tone, setTone] = useState<FeedTone>("dark");
  const urls = useRef<string[]>([]);

  useEffect(
    () => () => urls.current.forEach((u) => URL.revokeObjectURL(u)),
    [],
  );

  const pick = (slot: Slot, file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    urls.current.push(url);
    setImg((prev) => {
      if (prev[slot]) URL.revokeObjectURL(prev[slot]);
      return { ...prev, [slot]: url };
    });
    trackEvent("thumbnail_tester_image", { slot });
  };

  const mine = (slot: Slot) => (
    <FeedCard
      src={img[slot]}
      title={title[slot]}
      channel={channel}
      meta="New"
      duration="8:24"
      tone={tone}
      mine
      emptyLabel={TESTER.empty}
    />
  );
  const neighbours = (n: number) =>
    FEED_NEIGHBOURS.slice(0, n).map((v) => (
      <FeedCard key={v.title} {...v} tone={tone} />
    ));

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2">
        {(["A", "B"] as const).map((slot) => (
          <fieldset
            key={slot}
            className="flex flex-col gap-3 rounded-2xl border border-sr-card-edge bg-sr-card p-5"
          >
            <legend className="sr-only">{TESTER.slotLabel[slot]}</legend>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">
                {TESTER.slotLabel[slot]}
              </span>
              <label className="pill pill-inverse cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-sr-ink">
                {img[slot] ? TESTER.replace : TESTER.pick}
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => pick(slot, e.target.files?.[0])}
                />
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className={FORM.label}>{TESTER.titleLabel}</span>
              <input
                value={title[slot]}
                maxLength={100}
                onChange={(e) =>
                  setTitle((t) => ({ ...t, [slot]: e.target.value }))
                }
                className={FORM.fieldCompact}
              />
            </label>
          </fieldset>
        ))}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <label className="flex w-full max-w-xs flex-col gap-1">
          <span className={FORM.label}>{TESTER.channelLabel}</span>
          <input
            value={channel}
            maxLength={60}
            onChange={(e) => setChannel(e.target.value)}
            className={FORM.fieldCompact}
          />
        </label>
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Preview"
        >
          {(Object.keys(TESTER.views) as View[]).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={pill(view === v)}
            >
              {TESTER.views[v]}
            </button>
          ))}
          <span aria-hidden="true" className="mx-1 h-5 w-px bg-sr-card-edge" />
          {(["dark", "light"] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tone === t}
              onClick={() => setTone(t)}
              className={pill(tone === t)}
            >
              {TESTER.theme[t]}
            </button>
          ))}
        </div>
      </div>

      {view !== "side" ? (
        <div
          className="flex items-center gap-2 text-sm"
          role="group"
          aria-labelledby={`${uid}-showing`}
        >
          <span id={`${uid}-showing`} className="text-sr-dim">
            {TESTER.showing}
          </span>
          {(["A", "B"] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={showing === s}
              onClick={() => setShowing(s)}
              className={pill(showing === s)}
            >
              {TESTER.slotLabel[s]}
            </button>
          ))}
        </div>
      ) : null}

      <div
        aria-live="polite"
        className={`rounded-3xl border border-sr-card-edge p-5 sm:p-7 ${tone === "dark" ? "bg-sr-void text-sr-ink" : "bg-background text-foreground"}`}
      >
        {view === "side" ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {mine("A")}
            {mine("B")}
          </div>
        ) : view === "desktop" ? (
          <div className="grid gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {neighbours(1)}
            {mine(showing)}
            {FEED_NEIGHBOURS.slice(1, 5).map((v) => (
              <FeedCard key={v.title} {...v} tone={tone} />
            ))}
          </div>
        ) : (
          <div className="mx-auto flex max-w-sm flex-col gap-6">
            {neighbours(1)}
            {mine(showing)}
            {FEED_NEIGHBOURS.slice(1, 3).map((v) => (
              <FeedCard key={v.title} {...v} tone={tone} />
            ))}
          </div>
        )}
      </div>
      <p className="text-xs text-sr-dim">
        {TESTER.privacy} {TESTER.sampleNote}
      </p>
    </div>
  );
};
