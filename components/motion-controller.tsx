"use client";

import { useEffect } from "react";

export function MotionController() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const selector = "[data-reveal]";

    if (reduced) {
      document.querySelectorAll(selector).forEach((el) => {
        el.classList.add("is-inview");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -7% 0px" },
    );

    function observeAll() {
      document.querySelectorAll(`${selector}:not(.is-inview)`).forEach((el) => {
        observer.observe(el);
      });
    }

    observeAll();
    const mutation = new MutationObserver(observeAll);
    // Also watch class changes: a React re-render can overwrite the
    // class attribute and drop `is-inview`; re-observe those elements
    // so they get revealed again if they are on screen.
    mutation.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, []);

  return null;
}
