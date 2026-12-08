"use client";

import { useEffect } from "react";

import styles from "./SectionReveal.module.css";

export function SectionReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      return;
    }

    const targets = document.querySelectorAll("#conteudo [data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove(styles.pending);
            // Keyboard navigation should never fade the currently focused content.
            if (!entry.target.contains(document.activeElement)) {
              entry.target.classList.add(styles.entering);
            }
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -24px 0px" },
    );

    targets.forEach((target) => {
      // Enhance only after hydration, keeping static HTML and no-JS reading intact.
      if (target.getBoundingClientRect().top >= window.innerHeight - 24) {
        target.classList.add(styles.pending);
      }
      observer.observe(target);
    });

    function handleFocus(event: FocusEvent) {
      if (!(event.target instanceof Element)) {
        return;
      }

      const target = event.target.closest("#conteudo [data-reveal]");
      if (target) {
        target.classList.remove(styles.pending, styles.entering);
        observer.unobserve(target);
      }
    }

    document.addEventListener("focusin", handleFocus);

    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", handleFocus);
      targets.forEach((target) =>
        target.classList.remove(styles.pending, styles.entering),
      );
    };
  }, []);

  return null;
}
