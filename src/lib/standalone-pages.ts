/**
 * Pages that stand apart from the Xura B2B site (own brand, no site chrome).
 * The root layout hides the Xura orb and the mobile deck prompt on these.
 * See decisions-log: "Creator page stands apart" (2026-12-20).
 */
/** Attribute a standalone view sets on its wrapper; `SiteWidgets` hides when it is present. */
export const STANDALONE_MARKER = "data-standalone-page";

export const STANDALONE_PATHS = ["/pulse/creators", "/prescreen", "/waitlist"] as const;

/** True when `pathname` is (or is inside) a standalone page. Trailing slashes are ignored. */
export function isStandalonePage(pathname: string | null): boolean {
  if (!pathname) return false;
  const path = pathname.replace(/\/+$/, "") || "/";
  return STANDALONE_PATHS.some((p) => path === p || path.startsWith(`${p}/`));
}
