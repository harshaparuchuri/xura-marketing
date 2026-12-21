import type { NicheReport } from "@/data/pulse-creators";
import { curveAt } from "@/data/pulse-creators";

/**
 * Retention chart for one sample report: the curve, a dashed marker and dot
 * per key moment, and HTML labels (readable on phones, unlike SVG text in a
 * scaled viewBox).
 */
const W = 1000;
const H = 220;
const y = (r: number) => H - 10 - ((r - 0.4) * (H - 30)) / 0.6;
export const MARK = {
  drop: "var(--sr-hot)",
  spike: "var(--sr-good)",
  warn: "var(--sr-dim)",
} as const;

export const ReportChart = ({ report }: { report: NicheReport }) => {
  const { retention, moments, video } = report;
  const d = retention
    .map(
      (r, i) => `${i ? "L" : "M"}${(i / (retention.length - 1)) * W} ${y(r)}`,
    )
    .join(" ");
  const end = Math.round(retention[retention.length - 1] * 100);
  return (
    <figure className="rounded-2xl border border-sr-card-edge bg-sr-card p-5 sm:p-8">
      <div className="relative">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full"
          role="img"
          aria-label={`Retention curve for ${video.title}: ${moments.map((m) => `${m.time} ${m.title.toLowerCase()}`).join("; ")}; ${end}% at the end`}
        >
          {[1, 0.7, 0.4].map((r) => (
            <line
              key={r}
              x1={0}
              x2={W}
              y1={y(r)}
              y2={y(r)}
              stroke="var(--sr-card-edge)"
            />
          ))}
          <path
            d={d}
            fill="none"
            stroke="var(--sr-hot)"
            strokeWidth={3}
            vectorEffect="non-scaling-stroke"
          />
          {moments.map((m) => (
            <g key={m.time}>
              <line
                x1={m.at * W}
                x2={m.at * W}
                y1={8}
                y2={H}
                stroke={MARK[m.kind]}
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={m.at * W}
                cy={y(curveAt(retention, m.at))}
                r={7}
                fill={MARK[m.kind]}
              />
            </g>
          ))}
        </svg>
        {[1, 0.7, 0.4].map((r) => (
          <span
            key={r}
            aria-hidden="true"
            className="absolute left-1 -translate-y-full text-xs text-sr-dim"
            style={{ top: `${(y(r) / H) * 100}%` }}
          >
            {Math.round(r * 100)}%
          </span>
        ))}
        {moments.map((m) => (
          <span
            key={m.time}
            aria-hidden="true"
            className={`absolute top-0 text-sm font-bold ${m.at > 0.8 ? "-translate-x-[calc(100%+0.5rem)]" : "translate-x-2"}`}
            style={{ left: `${m.at * 100}%`, color: MARK[m.kind] }}
          >
            {m.time}
          </span>
        ))}
      </div>
      <figcaption className="mt-3 flex justify-between text-sm text-sr-dim">
        <span>0:00</span>
        <span>Share of viewers still watching</span>
        <span>{video.length}</span>
      </figcaption>
    </figure>
  );
};
