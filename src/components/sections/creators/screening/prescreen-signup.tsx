"use client";

import { useEffect, useId, useRef, useState } from "react";

import { FORM } from "@/components/sections/creators/screening/form-styles";
import type { ChoiceField } from "@/data/pulse-creators";
import {
  CREATORS_QUESTIONS,
  CREATORS_SOURCE,
  PRE_SCREEN_FORM,
} from "@/data/pulse-creators";
import { takeFreeSlot, useFreeSlots } from "@/hooks/use-free-slots";
import { useSignupRequests } from "@/hooks/use-signup-handoff";
import { trackEvent } from "@/lib/analytics";
import {
  SHEET_SEND_GRACE_MS,
  emailError,
  sendToSheet,
} from "@/lib/lead-sheet";
import { saveReceipt } from "@/lib/signup-receipt";
import {
  youtubeChannelError,
  youtubeChannelUrl,
  youtubeUrlError,
  youtubeVideoId,
  youtubeWatchUrl,
} from "@/utils/youtube";

/**
 * The full Prescreen sign-up, shown whole in the closing band (owner
 * 2026-12-21: no popup, no hidden steps), in two columns on wider screens:
 * required on the left (video link, email, channel, "it's my channel"),
 * optional on the right: "Who should watch it?" (the ideal viewer the synthetic
 * audience is built from; blank = the channel's own viewers), and the
 * `PRE_SCREEN_FORM.questions` chips (no visible "optional" heading and no
 * "prescreen my next video" box since 2026-12-21). One submit sends one lead row
 * (`stage: "video"`) and takes a free-report slot; once the slots are gone the
 * same form joins the next batch. After sending, it goes to `/waitlist`
 * as a full page load, not a client-side route change: the Google Ads sign-up
 * conversion counts page loads of `/waitlist`. It waits `SHEET_SEND_GRACE_MS` so
 * the lead gets out first; the short card in place of the form fills that moment.
 *
 * The hero button (`HeroCta` → `useSignupRequests`) scrolls here; the video
 * link field then takes focus and the lead records `placement: "hero"`. Every row carries `source`, `placement` and `utm_*`.
 */
type Choices = Partial<Record<ChoiceField["name"], string>>;
type Field = "video" | "email" | "channel" | "owner";

const QUESTIONS = CREATORS_QUESTIONS.filter((q) =>
  (PRE_SCREEN_FORM.questions as readonly string[]).includes(q.name),
);

function utmParams(): Record<string, string> {
  const out: Record<string, string> = {};
  new URLSearchParams(window.location.search).forEach((value, key) => {
    if (key.startsWith("utm_")) out[key] = value;
  });
  return out;
}

export const PreScreenSignup = ({ privacy }: { privacy: string }) => {
  const uid = useId();
  const copy = PRE_SCREEN_FORM;
  const handoffs = useSignupRequests();
  const slots = useFreeSlots();
  const emailRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);

  const [videoUrl, setVideoUrl] = useState("");
  const [email, setEmail] = useState("");
  const [channel, setChannel] = useState("");
  const [owner, setOwner] = useState(false);
  const [choices, setChoices] = useState<Choices>({});
  const [audience, setAudience] = useState("");
  const [errors, setErrors] = useState<Record<Field, string>>({
    video: "",
    email: "",
    channel: "",
    owner: "",
  });
  const [done, setDone] = useState<null | { full: boolean; id: string | null }>(
    null,
  );
  const [via, setVia] = useState("sign-off");

  useEffect(() => {
    if (!handoffs) return;
    setVia("hero");
    // After the hero's scroll has started; focusing straight away would jump the page.
    const t = window.setTimeout(
      () => videoRef.current?.focus({ preventScroll: true }),
      600,
    );
    return () => window.clearTimeout(t);
  }, [handoffs]);

  const check: Record<Exclude<Field, "owner">, (v: string) => string> = {
    video: youtubeUrlError,
    email: emailError,
    channel: youtubeChannelError,
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = {
      video: check.video(videoUrl),
      email: check.email(email),
      channel: check.channel(channel),
      owner: owner ? "" : copy.ownerError,
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    const full = slots?.left === 0;
    sendToSheet({
      email: email.trim(),
      source: CREATORS_SOURCE,
      placement: via,
      ts: new Date().toISOString(),
      stage: "video",
      videoUrl: youtubeWatchUrl(videoUrl),
      owner: "yes",
      channel: youtubeChannelUrl(channel) ?? channel.trim(),
      audience: audience.trim(),
      pain: choices.pain ?? "",
      ...utmParams(),
    });
    trackEvent("generate_lead", {
      form: CREATORS_SOURCE,
      placement: via,
      ask: "video",
      full: full ? "yes" : "no",
    });
    if (!full) takeFreeSlot();
    const receipt = { full, id: youtubeVideoId(videoUrl) };
    saveReceipt(receipt);
    setDone(receipt);
    window.setTimeout(
      () => window.location.assign("/waitlist"),
      SHEET_SEND_GRACE_MS,
    );
  };

  if (done) {
    const msg = done.full ? copy.doneFull : copy.done;
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-2 rounded-3xl border border-sr-card-edge bg-sr-card/80 p-8 text-center backdrop-blur"
      >
        <p className="display-light-md">{msg.title}</p>
        <p className="text-sr-dim">{msg.body}</p>
        {done.id ? <p className={FORM.fine}>youtu.be/{done.id}</p> : null}
      </div>
    );
  }

  const full = slots?.left === 0;
  const describedBy = (key: Field) =>
    errors[key] ? `${uid}-${key}-error` : undefined;
  const err = (key: Field) =>
    errors[key] ? (
      <p id={`${uid}-${key}-error`} className={FORM.error}>
        {errors[key]}
      </p>
    ) : null;
  const text = (
    key: Exclude<Field, "owner">,
    label: string,
    value: string,
    set: (v: string) => void,
    input: {
      type: "url" | "email";
      placeholder: string;
      autoComplete?: string;
    },
    ref?: React.Ref<HTMLInputElement>,
  ) => (
    <label className="flex flex-col gap-1">
      <span className={FORM.label}>{label}</span>
      <input
        ref={ref}
        type={input.type}
        inputMode={input.type}
        autoComplete={input.autoComplete ?? "off"}
        value={value}
        onChange={(e) => {
          set(e.target.value);
          if (errors[key])
            setErrors((x) => ({ ...x, [key]: check[key](e.target.value) }));
        }}
        placeholder={input.placeholder}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={describedBy(key)}
        className={FORM.fieldCompact}
      />
      {err(key)}
    </label>
  );

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-label="Prescreen a video"
      className="grid gap-6 rounded-3xl border border-sr-card-edge bg-sr-card/80 p-5 text-left backdrop-blur sm:p-7 md:grid-cols-2 md:gap-8"
    >
      <fieldset className="flex flex-col gap-3">
        <legend className="sr-only">{copy.requiredLegend}</legend>
        {text(
          "video",
          copy.videoLabel,
          videoUrl,
          setVideoUrl,
          { type: "url", placeholder: copy.videoPlaceholder },
          videoRef,
        )}
        {text(
          "email",
          copy.emailLabel,
          email,
          setEmail,
          {
            type: "email",
            placeholder: copy.emailPlaceholder,
            autoComplete: "email",
          },
          emailRef,
        )}
        {text("channel", copy.channelLabel, channel, setChannel, {
          type: "url",
          placeholder: copy.channelPlaceholder,
        })}
        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-sr-ink">
            <input
              type="checkbox"
              checked={owner}
              onChange={(e) => {
                setOwner(e.target.checked);
                if (e.target.checked) setErrors((x) => ({ ...x, owner: "" }));
              }}
              aria-invalid={Boolean(errors.owner)}
              aria-describedby={describedBy("owner")}
              className={`mt-0.5 size-4 shrink-0 ${FORM.check}`}
            />
            {copy.owner}
          </label>
          {err("owner")}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3 border-t border-sr-card-edge pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
        <legend className="sr-only">{copy.optionalLegend}</legend>
        <label className="flex flex-col gap-1">
          <span className="text-sm text-sr-ink">{copy.audienceLabel}</span>
          <textarea
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            maxLength={300}
            rows={3}
            placeholder={copy.audiencePlaceholder}
            aria-describedby={`${uid}-audience-hint`}
            className={FORM.areaCompact}
          />
          <span id={`${uid}-audience-hint`} className="text-xs text-sr-dim">
            {copy.audienceHint}
          </span>
        </label>
        {QUESTIONS.map((q) => (
          <fieldset key={q.name} className="flex flex-col gap-1.5">
            <legend className="mb-1 text-sm text-sr-ink">{q.label}</legend>
            <div className="flex flex-wrap gap-1.5">
              {q.options.map((option) => {
                const id = `${uid}-${q.name}-${option}`;
                const active = choices[q.name] === option;
                return (
                  <label
                    key={option}
                    htmlFor={id}
                    className={`${FORM.chipCompact} ${active ? FORM.chipOn : FORM.chipOff}`}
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
      </fieldset>

      <div className="flex flex-col gap-3 md:col-span-2 md:flex-row md:items-center md:justify-between md:gap-6">
        <p className={`order-2 md:order-1 ${FORM.fine}`}>{privacy}</p>
        <button
          type="submit"
          className={`${FORM.button} order-1 w-full shrink-0 md:order-2 md:w-auto`}
        >
          {full ? copy.submitFull : copy.submit}
        </button>
      </div>
    </form>
  );
};
