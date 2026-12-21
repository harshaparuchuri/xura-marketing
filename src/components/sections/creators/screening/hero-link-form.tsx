"use client";

import { useId, useState } from "react";

import { FORM } from "@/components/sections/creators/screening/form-styles";
import { PRE_SCREEN_FORM } from "@/data/pulse-creators";
import { useFreeSlots } from "@/hooks/use-free-slots";
import { setPastedVideo } from "@/hooks/use-pasted-video";
import { trackEvent } from "@/lib/analytics";
import { scrollTo } from "@/utils/scroll-to";
import { youtubeUrlError } from "@/utils/youtube";

/**
 * The hero's one field (owner 2026-12-21): paste a video link, check it, then
 * hand it to the full sign-up in the closing band (`#join`), which prefills
 * it, scrolls into view and focuses the email. Nothing is sent from here.
 */
export const HeroLinkForm = ({ targetId }: { targetId: string }) => {
  const uid = useId();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const full = useFreeSlots()?.left === 0;
  const copy = PRE_SCREEN_FORM;
  // Only an error, or the "free reports are taken" line, shows under the field (owner: no hint line).
  const note = error || (full ? copy.hintFull : "");

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const msg = youtubeUrlError(url);
    setError(msg);
    if (msg) return;
    trackEvent("creator_link", { placement: "hero" });
    setPastedVideo(url.trim());
    // Land on the closing heading with a little room above it, not on the
    // section's padded top (owner 2026-12-21: it opened on empty space).
    const el = document.getElementById(targetId);
    if (el)
      scrollTo(
        Math.max(0, el.getBoundingClientRect().top + window.scrollY - 48),
      );
  };

  return (
    <form
      onSubmit={submit}
      noValidate
      className="flex w-full flex-col gap-2 text-left"
      aria-label={copy.heroLabel}
    >
      <div className="flex w-full flex-col gap-2 sm:flex-row">
        <label htmlFor={`${uid}-video`} className="sr-only">
          {copy.videoLabel}
        </label>
        <input
          id={`${uid}-video`}
          type="url"
          inputMode="url"
          autoComplete="off"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            if (error) setError(youtubeUrlError(e.target.value));
          }}
          placeholder={copy.videoPlaceholder}
          aria-invalid={Boolean(error)}
          aria-describedby={note ? `${uid}-note` : undefined}
          className={FORM.field}
        />
        <button type="submit" className={`${FORM.button} shrink-0`}>
          {full ? copy.submitFull : copy.submit}
        </button>
      </div>
      {note ? (
        <p
          id={`${uid}-note`}
          className={error ? FORM.error : `text-center ${FORM.fine}`}
        >
          {note}
        </p>
      ) : null}
    </form>
  );
};
