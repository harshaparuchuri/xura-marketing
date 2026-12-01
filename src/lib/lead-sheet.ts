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

/** Consumer email domains; forms ask for a business address instead. */
export const CONSUMER_DOMAINS = new Set([
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "icloud.com",
  "aol.com",
  "protonmail.com",
  "mail.com",
  "ymail.com",
  "live.com",
  "msn.com",
]);

/** Returns an error message for an invalid or consumer email, else "". */
export function businessEmailError(value: string): string {
  const v = value.trim();
  if (!v) return "Required";
  const at = v.indexOf("@");
  const dot = v.lastIndexOf(".");
  if (at < 1 || dot < at + 2) return "Enter a valid email";
  if (CONSUMER_DOMAINS.has(v.split("@")[1]?.toLowerCase() ?? ""))
    return "Please use your business email";
  return "";
}

/** Fire-and-forget send to the Apps Script: GET beacon + no-cors POST. */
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
      body: JSON.stringify(payload),
    }).catch(() => {
      // Offline or blocked (e.g. an ad blocker); the GET beacon still tries.
    });
  } catch {
    // no-cors fetch does not surface errors; the GET beacon is the fallback.
  }
}
