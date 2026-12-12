"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { FAQItem } from "@/lib/types";
import { ChevronDown } from "./icons";

interface FaqProps {
  items: FAQItem[];
}

export function Faq({ items }: FaqProps) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  // After a manual click/tap, ignore scroll-triggered opens briefly so
  // the layout shift from opening/closing cannot fight the user's choice.
  const suppressUntilRef = useRef(0);

  // Pinned scroll-driven accordion: the section sticks under the header
  // and scroll progress through the tall pin wrapper steps through the
  // questions. After the last one opens, the wrapper ends and the page
  // scrolls on normally. Falls back to a reading-line calculation when
  // there is no pin travel. Clicking still works, and reduced-motion
  // users keep the click-only behaviour (the pin is disabled in CSS).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      if (Date.now() < suppressUntilRef.current) return;

      const list = listRef.current;
      if (!list) return;

      const pin = list.closest<HTMLElement>(".faq-pin");
      if (pin) {
        const sticky = pin.querySelector<HTMLElement>(".faq-pin-sticky");
        const travel = pin.offsetHeight - (sticky?.offsetHeight ?? 0);
        if (travel > 0) {
          const progress = Math.min(
            1,
            Math.max(0, -pin.getBoundingClientRect().top / travel),
          );
          const index = Math.min(
            items.length - 1,
            Math.floor(progress * items.length),
          );
          setOpen((prev) => (prev === index ? prev : index));
          return;
        }
      }

      const line = window.innerHeight * 0.38;
      let candidate = -1;
      itemRefs.current.forEach((el, index) => {
        if (el && el.getBoundingClientRect().top <= line) {
          candidate = index;
        }
      });
      if (candidate >= 0) {
        setOpen((prev) => (prev === candidate ? prev : candidate));
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items.length]);

  return (
    <div className="faq-list" ref={listRef}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div
            key={item.q}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            className={`faq-item ${isOpen ? "is-open" : ""}`}
          >
            <h3 className="faq-question">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => {
                  suppressUntilRef.current = Date.now() + 1200;
                  setOpen(isOpen ? null : index);
                }}
              >
                <span className="faq-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="faq-q">{item.q}</span>
                <span className="faq-chevron" aria-hidden="true">
                  <ChevronDown />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="faq-panel"
            >
              <div className="faq-panel-inner">
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
