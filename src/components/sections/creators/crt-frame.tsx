import type { ReactNode } from "react";

/**
 * CRT television — a bezel, a curved scanlined glass and an optional
 * caption row under the screen. Purely presentational (server component);
 * whatever plays on the glass is passed as `children`.
 */
interface CrtFrameProps {
  children: ReactNode;
  /** Small caption under the glass, left side (e.g. "PULSE-VISION · 200 VIEWERS"). */
  caption?: string;
  className?: string;
  /** Let the glass grow with its content on phones (16:9 from `sm` up). */
  fluid?: boolean;
}

export const CrtFrame = ({ children, caption, className = "", fluid = false }: CrtFrameProps) => (
  <div className={`rounded-[2rem] bg-vhs-bezel p-4 shadow-vhs-neon ring-2 ring-vhs-bezel-edge sm:p-6 ${className}`}>
    <div
      className={`vhs-screen vhs-scanlines relative overflow-hidden rounded-[1.5rem/2.5rem] ${
        fluid ? "grid min-h-64 sm:block sm:aspect-video" : "aspect-video"
      }`}
    >
      {children}
    </div>
    {caption ? (
      <div className="mt-3 flex items-center justify-between font-vhs-mono text-lg text-vhs-dim" aria-hidden="true">
        <span>{caption}</span>
        <span className="flex gap-2.5">
          <span className="size-5 rounded-full bg-vhs-bezel-edge" />
          <span className="size-5 rounded-full bg-vhs-bezel-edge" />
        </span>
      </div>
    ) : null}
  </div>
);
