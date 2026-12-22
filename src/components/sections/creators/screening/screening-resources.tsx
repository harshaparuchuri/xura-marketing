import Link from "next/link";

import { PRESCREEN_GUIDES } from "@/data/prescreen-guides";
import { TESTER } from "@/data/prescreen-tester";

/**
 * "Free for creators": links from /prescreen to the thumbnail tester and the
 * guides (owner 2026-12-21: SEO; internal links help both pages get found).
 */
const card =
  "flex h-full flex-col gap-2 rounded-2xl border border-sr-card-edge bg-sr-card p-6 transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-sr-dim";

export const ScreeningResources = () => (
  <section
    aria-labelledby="sr-resources"
    className="mx-auto w-full max-w-6xl px-6 pb-20"
  >
    <h2 id="sr-resources" className="mb-6 text-2xl font-medium tracking-tight">
      Free for creators
    </h2>
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <li>
        <Link href="/prescreen/thumbnail-tester" className={card}>
          <span className="text-xs font-medium uppercase tracking-widest text-sr-hot">
            Tool
          </span>
          <span className="text-lg font-medium leading-snug">{TESTER.h1}</span>
          <span className="text-sm text-sr-dim">
            Two thumbnails in a mock feed, on desktop and phone.
          </span>
        </Link>
      </li>
      {PRESCREEN_GUIDES.map((g) => (
        <li key={g.slug}>
          <Link href={`/prescreen/guides/${g.slug}`} className={card}>
            <span className="text-xs font-medium uppercase tracking-widest text-sr-dim">
              Guide
            </span>
            <span className="text-lg font-medium leading-snug">{g.h1}</span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);
