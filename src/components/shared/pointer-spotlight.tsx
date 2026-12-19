"use client";

import { useEffect } from "react";

const CARD_SELECTOR = ".interactive-card, .interactive-card-subtle, .spotlight-card";
const CTA_SELECTOR = '[data-slot="button"][data-variant="default"]:not(:disabled, [aria-disabled="true"])';

export function PointerSpotlight() {
  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;
    let active: HTMLElement[] = [];

    const clear = (element: HTMLElement) => {
      element.style.removeProperty("--spotlight-x");
      element.style.removeProperty("--spotlight-y");
    };

    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      active.forEach(clear);
      active = [];
    };

    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const target = document.elementFromPoint(x, y);
        const candidates = [target?.closest(CARD_SELECTOR), target?.closest(CTA_SELECTOR)];
        const next = candidates.filter((element): element is HTMLElement => element instanceof HTMLElement);
        active.filter((element) => !next.includes(element)).forEach(clear);
        active = next;
        for (const element of active) {
          const rect = element.getBoundingClientRect();
          element.style.setProperty("--spotlight-x", `${x - rect.left}px`);
          element.style.setProperty("--spotlight-y", `${y - rect.top}px`);
        }
      });
    };

    const sync = () => {
      reset();
      document.removeEventListener("pointermove", move);
      if (media.matches) document.addEventListener("pointermove", move, { passive: true });
    };

    sync();
    media.addEventListener("change", sync);
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);

    return () => {
      reset();
      document.removeEventListener("pointermove", move);
      media.removeEventListener("change", sync);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
    };
  }, []);

  return null;
}
