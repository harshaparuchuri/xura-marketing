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
