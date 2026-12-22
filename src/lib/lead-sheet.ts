/**
 * Lead sheet — the one place the site sends leads (ADR-0020 + ADR 2026-12-01).
 *
 * The site is a static export (no server, ADR-0022), so leads go straight from
 * the browser to a Google Apps Script Web App that appends rows to the leads
 * Google Sheet. It is the same public endpoint xuralabs.com submits to —
 * public by design (*Execute as: Me · Who has access: Anyone*). Every row
 * carries a `source` (e.g. "demo-page", "capabilities-deck") and a `stage`.
 *
 * Used by the /trial form (`TrialForm`) and the orb's deck form (`OrbMenu`).
 */

import { z } from "zod";

export const SHEETS_URL =
  "https://script.google.com/macros/s/AKfycbx8KkFR3QUmLwg7MSKvn-AjJ97PwD1QlurNdiIvyT4QtXop9Cb7Xn0nboaYMm7i58WC/exec";

/** Wait this long after `sendToSheet` before a download or navigation. */
export const SHEET_SEND_GRACE_MS = 400;

/** Returns an error message for a missing or malformed email, else "". Any domain is accepted. */
export function emailError(value: string): string {
  const v = value.trim();
  if (!v) return "Required";
  const at = v.indexOf("@");
  const dot = v.lastIndexOf(".");
  if (at < 1 || dot < at + 2) return "Enter a valid email";
  return "";
}

/**
 * Fire-and-forget send to the Apps Script: GET beacon + no-cors POST.
 * The POST uses `keepalive`, so the browser finishes it even if the page
 * unloads straight after (e.g. a phone opening the deck PDF in place of the
 * page). Callers that navigate or download right after should wait
 * `SHEET_SEND_GRACE_MS` so the GET beacon also gets out.
 */
export function sendToSheet(payload: Record<string, string>) {
  const params = Object.entries(payload)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");
  try {
    new Image().src = `${SHEETS_URL}?${params}`;
  } catch {
    // Image beacon is best-effort; the fetch below is the primary channel.
  }
  try {
    void fetch(SHEETS_URL, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      body: JSON.stringify(payload),
    }).catch(() => {
      // Offline or blocked (e.g. an ad blocker); the GET beacon still tries.
    });
  } catch {
    // no-cors fetch does not surface errors; the GET beacon is the fallback.
  }
}

/* ── Pre-Screen free-report slots (2026-12-21) ──
   The same Apps Script answers `?action=slots` with how many free reports the
   creator tab has taken against its cap: `{ data: { taken, cap } }`. Read-only
   and public (it's a number already shown on the page); the script caches it
   for a minute. A script without that action answers `{ error }`, which reads
   as unknown, so the page never shows a number it didn't get from the sheet. */

const slotsSchema = z.object({
  data: z.object({
    taken: z.number().int().nonnegative(),
    cap: z.number().int().positive(),
  }),
});

export type CreatorSlots = { taken: number; cap: number; left: number };

/** Free-report slots from the lead sheet, or `null` if the sheet can't say (offline, blocked, old script, bad data). */
export async function fetchCreatorSlots(
  timeoutMs = 6000,
): Promise<CreatorSlots | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${SHEETS_URL}?action=slots`, {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return null;
    const parsed = slotsSchema.safeParse(await res.json());
    if (!parsed.success) return null;
    const { taken, cap } = parsed.data.data;
    return { taken, cap, left: Math.max(0, cap - taken) };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
