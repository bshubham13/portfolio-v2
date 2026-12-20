"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const fillRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress})`;
      }
      if (headRef.current) {
        headRef.current.style.top = `${progress * 100}%`;
        headRef.current.style.opacity = progress > 0.005 ? "1" : "0";
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed right-2.5 top-0 z-40 hidden h-screen w-px sm:block md:right-4"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
      <div
        ref={fillRef}
        className="absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-gold-bright via-gold to-gold-deep/0"
        style={{ transform: "scaleY(0)" }}
      />
      <div
        ref={headRef}
        className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-bright shadow-[0_0_14px_4px_rgba(201,163,91,0.55)]"
        style={{ top: "0%", opacity: 0 }}
      />
    </div>
  );
}