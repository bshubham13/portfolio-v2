"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

type WordsRevealProps = {
  text: string;
  className?: string;
};

export default function WordsReveal({ text, className = "" }: WordsRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (prefersReducedMotion()) {
      gsap.set(element.querySelectorAll(".word"), { opacity: 1 });
      return;
    }

    const context = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".word", element);
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top 84%",
            end: "bottom 58%",
            scrub: true,
          },
        },
      );
    }, element);

    ScrollTrigger.refresh();

    return () => context.revert();
  }, [text]);

  return (
    <p ref={ref} className={`words-reveal ${className}`}>
      {text.split(" ").map((word, index) => (
        <span className="word mr-[0.24em] inline-block" key={`${word}-${index}`}>
          {word}
        </span>
      ))}
    </p>
  );
}