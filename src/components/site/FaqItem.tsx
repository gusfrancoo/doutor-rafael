"use client";

import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";

import styles from "./Sections.module.css";

type FaqItemProps = {
  question: string;
  answer: string;
};

export function FaqItem({ question, answer }: FaqItemProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const targetOpen = useRef(false);

  useEffect(() => {
    const details = detailsRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function stopAnimation() {
      if (!details || !animationRef.current) {
        return;
      }

      animationRef.current.cancel();
      animationRef.current = null;
      details.open = targetOpen.current;
      details.style.removeProperty("overflow");
      delete details.dataset.closing;
    }

    motion.addEventListener("change", stopAnimation);

    return () => {
      motion.removeEventListener("change", stopAnimation);
      stopAnimation();
    };
  }, []);

  function handleClick(event: MouseEvent<HTMLElement>) {
    const details = detailsRef.current;

    if (
      !details ||
      !details.animate ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    event.preventDefault();

    const startHeight = details.getBoundingClientRect().height;
    const expanding = animationRef.current ? !targetOpen.current : !details.open;
    animationRef.current?.cancel();
    targetOpen.current = expanding;

    // Keep the native content available until the closing animation finishes.
    details.open = true;
    details.dataset.closing = String(!expanding);
    details.style.overflow = "hidden";

    const computed = getComputedStyle(details);
    const borders =
      parseFloat(computed.borderTopWidth) + parseFloat(computed.borderBottomWidth);
    const endHeight = expanding
      ? details.scrollHeight + borders
      : event.currentTarget.getBoundingClientRect().height + borders;

    const animation = details.animate(
      [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
      { duration: 280, easing: "cubic-bezier(0.25, 0.1, 0.25, 1)" },
    );

    animationRef.current = animation;
    animation.onfinish = () => {
      details.open = expanding;
      details.style.removeProperty("overflow");
      delete details.dataset.closing;
      animationRef.current = null;
    };
  }

  return (
    <details ref={detailsRef} className={styles.question} data-reveal>
      <summary onClick={handleClick}>
        {question}
        <span className={styles.faqIndicator} aria-hidden="true" />
      </summary>
      <p className={styles.bodyCopy}>{answer}</p>
    </details>
  );
}
