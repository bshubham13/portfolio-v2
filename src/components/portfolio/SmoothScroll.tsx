"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { INTRO_EVENT } from "@/lib/intro";

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
      smoothWheel: true,
      autoRaf: false,
      anchors: { offset: -88 },
    });

    lenis.stop();

    const start = () => lenis.start();
    const stop = () => lenis.stop();
    const fallback = window.setTimeout(start, 3200);

    window.addEventListener(INTRO_EVENT, start);
    window.addEventListener("lenis:stop", stop);
    window.addEventListener("lenis:start", start);

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const refresh = () => ScrollTrigger.refresh();
    const refreshTimer = window.setTimeout(refresh, 700);
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.clearTimeout(fallback);
      window.clearTimeout(refreshTimer);
      window.removeEventListener(INTRO_EVENT, start);
      window.removeEventListener("lenis:stop", stop);
      window.removeEventListener("lenis:start", start);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}