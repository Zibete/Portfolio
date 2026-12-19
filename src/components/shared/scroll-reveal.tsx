"use client";

import { useEffect } from "react";

const CARD_SELECTOR = ".interactive-card, .interactive-card-subtle, .scroll-reveal";
const REVEAL_ATTRIBUTE = "data-scroll-reveal";

export function ScrollReveal() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      !("IntersectionObserver" in window) ||
      !("MutationObserver" in window)
    ) {
      return;
    }

    const main = document.getElementById("main-content");
    if (!main) return;
    const observed = new Set<Element>();

    const reveal = (element: Element) => {
      element.setAttribute(REVEAL_ATTRIBUTE, "visible");
      observer.unobserve(element);
      observed.delete(element);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!observed.has(entry.target)) continue;
          const pending = entry.target.getAttribute(REVEAL_ATTRIBUTE) === "pending";
          // First observation: never hide content already in or above the
          // viewport. Subsequent observations use the inset reveal boundary.
          if (
            entry.target.contains(document.activeElement) ||
            (!pending && entry.boundingClientRect.top < window.innerHeight) ||
            (pending && (entry.isIntersecting || entry.boundingClientRect.top <= 0))
          ) {
            reveal(entry.target);
          } else if (!pending) {
            entry.target.setAttribute(REVEAL_ATTRIBUTE, "pending");
          }
        }
      },
      { rootMargin: "0px 0px -56px 0px", threshold: 0 },
    );

    const observeCard = (element: Element) => {
      if (element.hasAttribute(REVEAL_ATTRIBUTE) || observed.has(element)) return;
      // A project card already reveals its own evidence. Avoid composing
      // two enter transitions for nested surfaces.
      if (element.parentElement?.closest(CARD_SELECTOR)) return;
      observed.add(element);
      observer.observe(element);
    };

    const scan = (root: ParentNode) => {
      if (root instanceof Element && root.matches(CARD_SELECTOR)) observeCard(root);
      root.querySelectorAll(CARD_SELECTOR).forEach(observeCard);
    };

    const release = (root: Node) => {
      if (!(root instanceof Element)) return;
      const cards: Element[] = [];
      if (root.matches(CARD_SELECTOR)) cards.push(root);
      cards.push(...root.querySelectorAll(CARD_SELECTOR));
      for (const card of cards) {
        if (!observed.delete(card)) continue;
        observer.unobserve(card);
        card.removeAttribute(REVEAL_ATTRIBUTE);
      }
    };

    const focusCard = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      let card = event.target.closest(CARD_SELECTOR);
      while (card && main.contains(card)) {
        if (observed.has(card)) reveal(card);
        card = card.parentElement?.closest(CARD_SELECTOR) ?? null;
      }
    };

    const clearPending = () => {
      observed.forEach((element) => element.removeAttribute(REVEAL_ATTRIBUTE));
      observed.clear();
      observer.disconnect();
    };

    const mutations = new MutationObserver((records) => {
      if (motion.matches) return;
      records.forEach((record) => {
        record.removedNodes.forEach(release);
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) scan(node);
        });
      });
    });

    const syncMotion = () => {
      if (motion.matches) clearPending();
      else scan(main);
    };

    if (!motion.matches) scan(main);
    mutations.observe(main, { childList: true, subtree: true });
    main.addEventListener("focusin", focusCard);
    motion.addEventListener("change", syncMotion);

    return () => {
      mutations.disconnect();
      clearPending();
      main.removeEventListener("focusin", focusCard);
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  return null;
}
