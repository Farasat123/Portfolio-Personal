"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ScrollTimelineProps = {
  children: ReactNode;
  className?: string;
  /** Classes positioning the rail (track + fill), e.g. left offset and top/bottom insets. */
  railClassName?: string;
};

/**
 * A vertical timeline whose rail fills with the accent colour as the reader
 * scrolls down, and empties again when scrolling back up.
 *
 * The fill tracks the vertical middle of the viewport. Any descendant marked
 * with `data-timeline-marker` gets `data-active="true"` once the fill reaches
 * it, so markers can light up through CSS (`data-[active=true]:…`).
 */
export default function ScrollTimeline({ children, className = "", railClassName = "" }: ScrollTimelineProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const rail = railRef.current;
    const fill = fillRef.current;
    if (!list || !rail || !fill) return;

    const markers = Array.from(list.querySelectorAll<HTMLElement>("[data-timeline-marker]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const railRect = rail.getBoundingClientRect();
      const focusLine = window.innerHeight * 0.55;
      const filled = Math.min(Math.max(focusLine - railRect.top, 0), railRect.height);
      fill.style.transform = `scaleY(${railRect.height ? filled / railRect.height : 0})`;

      for (const marker of markers) {
        const rect = marker.getBoundingClientRect();
        const active = rect.top + rect.height / 2 <= focusLine;
        if ((marker.dataset.active === "true") !== active) marker.dataset.active = String(active);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <ol ref={listRef} className={`relative ${className}`}>
      <span ref={railRef} aria-hidden="true" className={`pointer-events-none absolute w-0.5 -translate-x-1/2 rounded-full bg-line-strong ${railClassName}`}>
        <span
          ref={fillRef}
          // Inline transform (not Tailwind's scale-y-*, which uses the separate `scale` property)
          style={{ transform: "scaleY(0)" }}
          className="absolute inset-0 origin-top rounded-full bg-accent shadow-[0_0_10px_var(--accent)] transition-transform duration-150 ease-out motion-reduce:transition-none"
        />
      </span>
      {children}
    </ol>
  );
}
