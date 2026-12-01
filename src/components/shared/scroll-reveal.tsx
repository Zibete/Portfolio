"use client";

import { useLayoutEffect } from "react";

const CARD_SELECTOR = ".interactive-card, .interactive-card-subtle, .scroll-reveal";
const REVEAL_ATTRIBUTE = "data-scroll-reveal";

export function ScrollReveal() {
  useLayoutEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window) ||
      !("MutationObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute(REVEAL_ATTRIBUTE, "visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );

    const observeCard = (element: Element) => {
      if (element.hasAttribute(REVEAL_ATTRIBUTE)) return;
      if (element.contains(document.activeElement)) {
        element.setAttribute(REVEAL_ATTRIBUTE, "visible");
        return;
      }
      element.setAttribute(REVEAL_ATTRIBUTE, "pending");
      observer.observe(element);
    };

    const scan = (root: ParentNode) => {
      if (root instanceof Element && root.matches(CARD_SELECTOR)) {
        observeCard(root);
      }
      root.querySelectorAll(CARD_SELECTOR).forEach(observeCard);
    };

    const release = (root: Node) => {
      if (!(root instanceof Element)) return;
      const cards: Element[] = [];
      if (root.matches(CARD_SELECTOR)) cards.push(root);
      cards.push(...root.querySelectorAll(CARD_SELECTOR));
      cards.forEach((card) => {
        if (card.getAttribute(REVEAL_ATTRIBUTE) !== "pending") return;
        observer.unobserve(card);
        card.removeAttribute(REVEAL_ATTRIBUTE);
      });
    };

    scan(document);

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.removedNodes.forEach(release);
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) scan(node);
        });
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      document
        .querySelectorAll(`[${REVEAL_ATTRIBUTE}="pending"]`)
        .forEach((element) => element.removeAttribute(REVEAL_ATTRIBUTE));
    };
  }, []);

  return null;
}
