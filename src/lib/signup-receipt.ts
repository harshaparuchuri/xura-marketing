import { z } from "zod";

/**
 * Hand-off from the Prescreen sign-up to `/waitlist`: which outcome the person
 * got and their video id. Kept in this tab's sessionStorage only (never in the
 * URL, so it stays out of analytics); no email or other personal data.
 */
const KEY = "xura-prescreen-receipt";

const receiptSchema = z.object({
  full: z.boolean(),
  id: z.string().nullable(),
});

export type SignupReceipt = z.infer<typeof receiptSchema>;

export function saveReceipt(receipt: SignupReceipt) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(receipt));
  } catch {
    // Storage blocked: the page falls back to its neutral copy.
  }
}

/** Raw stored value: a stable snapshot for `useSyncExternalStore`. */
export function rawReceipt(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function parseReceipt(raw: string | null): SignupReceipt | null {
  if (!raw) return null;
  try {
    const parsed = receiptSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
