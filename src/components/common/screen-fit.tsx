"use client";

import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

/**
 * ScreenFit — renders a product-screen replica at one fixed design size and
 * scales it uniformly to the container's width, like an image. The screen
 * never reflows, so a phone shows the exact same composition as a desktop.
 *
 * `width` / `height` are the design size in rem (the screens are drawn in rem,
 * and this site's root font size is fluid). `height` fixes the stage (aspect
 * ratio = width / height); omit it to use the child's natural height.
 */
export const ScreenFit = ({
  width,
  height,
  children,
  className = "",
}: {
  width: number;
  height?: number;
  children: ReactNode;
  className?: string;
}) => {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [natural, setNatural] = useState(height ?? 0);

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const measure = () => {
      setScale(o.clientWidth / i.offsetWidth);
      if (!height) setNatural((i.offsetHeight / i.offsetWidth) * width);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [width, height]);

  const h = height ?? natural;

  return (
    <div
      ref={outer}
      className={`relative w-full ${className}`}
      style={h ? { aspectRatio: `${width} / ${h}` } : undefined}
    >
      <div
        ref={inner}
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width: `${width}rem`,
          height: height ? `${height}rem` : undefined,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
