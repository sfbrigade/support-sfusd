"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks scroll progress (0 → 1) between two elements' positions in the
 * document: 0 while a trigger point (a fixed fraction down the viewport)
 * hasn't reached `fromRef` yet, 1 once it has passed `toRef`, and a smooth
 * ramp in between. Used to drive a scroll-linked reveal — it never touches
 * layout, just reports a number.
 */
export function useScrollRevealProgress(
  fromRef: RefObject<HTMLElement | null>,
  toRef: RefObject<HTMLElement | null>,
  triggerFraction = 0.75,
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const recompute = () => {
      raf = 0;
      const fromEl = fromRef.current;
      const toEl = toRef.current;
      if (!fromEl || !toEl) return;

      const fromRect = fromEl.getBoundingClientRect();
      const toRect = toEl.getBoundingClientRect();
      // Zero height means display:none (e.g. this desktop-only line hidden
      // on mobile) — nothing meaningful to compute.
      if (!fromRect.height && !toRect.height) return;

      const fromY = fromRect.top + window.scrollY;
      const toY = toRect.top + window.scrollY;
      const span = toY - fromY || 1;
      const triggerY = window.scrollY + window.innerHeight * triggerFraction;

      setProgress(Math.min(1, Math.max(0, (triggerY - fromY) / span)));
    };

    const onScrollOrResize = () => {
      if (raf) return;
      raf = requestAnimationFrame(recompute);
    };

    recompute();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [fromRef, toRef, triggerFraction]);

  return progress;
}

export type RevealBetween = {
  /** 0 → 1 ramp between the two trigger points, for the connecting line. */
  progress: number;
  /** True once the "from" point has itself crossed viewport-center. */
  fromRevealed: boolean;
  /** True once the "to" point has itself crossed viewport-center. */
  toRevealed: boolean;
};

/**
 * Like `useScrollRevealProgress`, but the trigger is always the vertical
 * center of the viewport (not a tunable fraction), and it also reports
 * whether each endpoint has individually crossed that center yet — for
 * revealing a start/end accent dot the instant it reaches mid-screen,
 * independent of the other dot, while the connecting line between them
 * still ramps smoothly from one moment to the other.
 *
 * `getFromY`/`getToY` each return a container-relative Y (recomputed on
 * every scroll frame), so they can measure either a DOM element (e.g. a step
 * circle) or a fixed point on the connector artwork (e.g. a baked-in accent
 * dot, via `pointToScreen`) — whichever that end of the segment uses.
 */
export function useRevealBetween(
  containerRef: RefObject<HTMLElement | null>,
  getFromY: () => number | null,
  getToY: () => number | null,
): RevealBetween {
  const [result, setResult] = useState<RevealBetween>({
    progress: 0,
    fromRevealed: false,
    toRevealed: false,
  });

  useEffect(() => {
    let raf = 0;

    const recompute = () => {
      raf = 0;
      const containerEl = containerRef.current;
      if (!containerEl) return;

      const fromYRel = getFromY();
      const toYRel = getToY();
      if (fromYRel === null || toYRel === null) return;

      const containerTop = containerEl.getBoundingClientRect().top;
      const fromPageY = window.scrollY + containerTop + fromYRel;
      const toPageY = window.scrollY + containerTop + toYRel;
      const span = toPageY - fromPageY || 1;
      const centerPageY = window.scrollY + window.innerHeight / 2;

      const raw = (centerPageY - fromPageY) / span;
      setResult({
        progress: Math.min(1, Math.max(0, raw)),
        fromRevealed: raw >= 0,
        toRevealed: raw >= 1,
      });
    };

    const onScrollOrResize = () => {
      if (raf) return;
      raf = requestAnimationFrame(recompute);
    };

    recompute();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [containerRef, getFromY, getToY]);

  return result;
}

/**
 * True once a single point has crossed the vertical center of the viewport —
 * for an accent dot that needs its own reveal timing, independent of the
 * line it sits on.
 *
 * `leadPx` shifts only this point's cue: positive reveals it that many
 * pixels of scroll earlier, negative delays it. Nothing else is affected.
 */
export function usePointRevealed(
  containerRef: RefObject<HTMLElement | null>,
  getY: () => number | null,
  leadPx = 0,
): boolean {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    let raf = 0;

    const recompute = () => {
      raf = 0;
      const containerEl = containerRef.current;
      if (!containerEl) return;

      const yRel = getY();
      if (yRel === null) return;

      const containerTop = containerEl.getBoundingClientRect().top;
      const pointPageY = window.scrollY + containerTop + yRel;
      const centerPageY = window.scrollY + window.innerHeight / 2;

      setRevealed(centerPageY >= pointPageY - leadPx);
    };

    const onScrollOrResize = () => {
      if (raf) return;
      raf = requestAnimationFrame(recompute);
    };

    recompute();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [containerRef, getY, leadPx]);

  return revealed;
}
