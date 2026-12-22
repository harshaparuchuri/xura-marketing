"use client";

import { useId, useState } from "react";

import { CREATORS_QUESTIONS, CREATORS_SOURCE } from "@/data/pulse-creators";
import type { ChoiceField } from "@/data/pulse-creators";
import { trackEvent } from "@/lib/analytics";
import { emailError, sendToSheet } from "@/lib/lead-sheet";

/**
 * Creator waitlist form — the VHS "terminal" form on `/pulse/creators`.
 * (The Pre-Screen page has its own: `HeroLinkForm` + `PreScreenSignup`.)
 *
 * 1. Email only → a lead is sent straight away (`stage: "email"`), so the
 *    headline conversion never depends on the optional questions.
 * 2. Optional: a public video link (we email a free 3-moment teaser — the
 *    demand test's strongest hook), channel, size, niche, pain, price, free test →
 *    `stage: "details"`. Skippable.
 *
 * Every row carries `source: "pulse-creators"`, the form `placement` and any
 * `utm_*` params from the URL, so each share link can be counted separately.
 */
type Choices = Partial<Record<ChoiceField["name"], string>>;

interface CreatorWaitlistFormProps {
  /** Where the form sits on the page ("hero", "sign-off"), sent with the lead. */
  placement: string;
}

function utmParams(): Record<string, string> {
  const out: Record<string, string> = {};
  new URLSearchParams(window.location.search).forEach((value, key) => {
    if (key.startsWith("utm_")) out[key] = value;
  });
  return out;
}

const look = {
  field:
    "w-full rounded-md border-2 border-vhs-chroma bg-vhs-void px-4 py-2.5 font-vhs-mono text-2xl text-vhs-osd placeholder:text-vhs-dim focus:border-vhs-neon focus:outline-none transition-colors duration-[var(--duration-fast)] ease-entrance",
  button:
    "rounded-md bg-vhs-neon px-6 py-2.5 font-vhs-mono text-2xl text-vhs-void shadow-vhs-neon transition-opacity duration-[var(--duration-fast)] ease-entrance hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vhs-osd",
  text: "font-vhs-mono text-2xl text-vhs-text",
  dim: "font-vhs-mono text-xl text-vhs-dim",
  status: "font-vhs-mono text-2xl text-vhs-osd vhs-text-osd",
  error: "font-vhs-mono text-xl text-vhs-rec",
  chip: "rounded-md border-2 px-3 py-1 font-vhs-mono text-xl has-[:focus-visible]:outline-vhs-osd",
  chipOn: "border-vhs-neon bg-vhs-neon text-vhs-void",
  chipOff: "border-vhs-bezel-edge text-vhs-text hover:border-vhs-chroma",
  check: "accent-vhs-neon",
  fine: "font-vhs-mono text-lg text-vhs-dim",
  emailPlaceholder: "> ENTER EMAIL_",
  channelPlaceholder: "> youtube.com/@yourchannel_",
  videoPlaceholder: "> youtube.com/watch?v=_",
  submit: "▶ PLAY",
  send: "▶ SEND",
  saved: "✓ SEAT SAVED. Want a free teaser? Paste one of your public videos.",
  done: "✓ TAPED. You’re on the list. We’ll be in touch before we go on air.",
} as const;

export const CreatorWaitlistForm = ({
  placement,
}: CreatorWaitlistFormProps) => {
  const uid = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState<"email" | "details" | "done">("email");
  const [channel, setChannel] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [choices, setChoices] = useState<Choices>({});
  const [freeTest, setFreeTest] = useState(false);

  const base = () => ({
    email: email.trim(),
    source: CREATORS_SOURCE,
    placement,
    ts: new Date().toISOString(),
    ...utmParams(),
  });

  const onEmail = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const msg = emailError(email);
    setError(msg);
    if (msg) return;
    sendToSheet({ ...base(), stage: "email" });
    trackEvent("generate_lead", { form: CREATORS_SOURCE, placement });
    setStep("details");
  };

  const onDetails = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendToSheet({
      ...base(),
      stage: "details",
      videoUrl: videoUrl.trim(),
      channel: channel.trim(),
      subscribers: choices.subscribers ?? "",
      niche: choices.niche ?? "",
      pain: choices.pain ?? "",
      price: choices.price ?? "",
      freeTest: freeTest ? "yes" : "no",
    });
    trackEvent("creator_details", { placement });
    setStep("done");
  };

  if (step === "done") {
    return (
      <p role="status" className={look.status}>
        {look.done}
      </p>
    );
  }

  if (step === "details") {
    return (
      <form
        onSubmit={onDetails}
        className="flex flex-col gap-5 text-left"
        aria-label="Tell us about your channel (optional)"
      >
        <p role="status" className={look.status}>
          {look.saved}
        </p>
        <label className="flex flex-col gap-1.5">
          <span className={look.dim}>A public video of yours</span>
          <input
            type="url"
            inputMode="url"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder={look.videoPlaceholder}
            className={look.field}
          />
          <span className={look.fine}>
            We’ll screen it and email you the 3 biggest moments, free, within 48
            hours.
          </span>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={look.dim}>Channel link</span>
          <input
            type="url"
            inputMode="url"
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            placeholder={look.channelPlaceholder}
            className={look.field}
          />
        </label>
        {CREATORS_QUESTIONS.map((q) => (
          <fieldset key={q.name} className="flex flex-col gap-2">
            <legend className={`mb-1.5 ${look.dim}`}>{q.label}</legend>
            <div className="flex flex-wrap gap-2">
              {q.options.map((option) => {
                const id = `${uid}-${q.name}-${option}`;
                const active = choices[q.name] === option;
                return (
                  <label
                    key={option}
                    htmlFor={id}
                    className={`cursor-pointer transition-colors duration-[var(--duration-fast)] ease-entrance has-[:focus-visible]:outline-2 ${look.chip} ${
                      active ? look.chipOn : look.chipOff
                    }`}
                  >
                    <input
                      id={id}
                      type="radio"
                      name={`${uid}-${q.name}`}
                      value={option}
                      checked={active}
                      onChange={() =>
                        setChoices((c) => ({ ...c, [q.name]: option }))
                      }
                      className="sr-only"
                    />
                    {option}
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
        <label
          className={`flex cursor-pointer items-center gap-3 ${look.text}`}
        >
          <input
            type="checkbox"
            checked={freeTest}
            onChange={(e) => setFreeTest(e.target.checked)}
            className={`size-5 ${look.check}`}
          />
          Yes, pre-screen my next video for free
        </label>
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className={look.button}>
            {look.send}
          </button>
          <button
            type="button"
            onClick={() => setStep("done")}
            className={`underline transition-opacity duration-[var(--duration-fast)] ease-entrance hover:opacity-80 ${look.dim}`}
          >
            Skip
          </button>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={onEmail} noValidate className="flex w-full flex-col gap-2">
      <div className="flex w-full flex-col gap-2 sm:flex-row">
        <label htmlFor={`${uid}-email`} className="sr-only">
          Email
        </label>
        <input
          id={`${uid}-email`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(emailError(e.target.value));
          }}
          placeholder={look.emailPlaceholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${uid}-error` : undefined}
          className={look.field}
        />
        <button type="submit" className={`${look.button} shrink-0`}>
          {look.submit}
        </button>
      </div>
      {error ? (
        <p id={`${uid}-error`} className={look.error}>
          {error}
        </p>
      ) : null}
    </form>
  );
};
