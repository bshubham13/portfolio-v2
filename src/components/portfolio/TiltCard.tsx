"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  max?: number;
};

export default function TiltCard({
  children,
  className = "",
  max = 7,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !hasFinePointer() || prefersReducedMotion()) return;

    const rotateX = gsap.quickTo(element, "rotationX", {
      duration: 0.55,
      ease: "power3.out",
    });
    const rotateY = gsap.quickTo(element, "rotationY", {
      duration: 0.55,
      ease: "power3.out",
    });

    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      element.style.setProperty("--mx", `${px * 100}%`);
      element.style.setProperty("--my", `${py * 100}%`);
      rotateY((px - 0.5) * max * 2);
      rotateX((0.5 - py) * max * 2);
    };

    const onEnter = () => {
      gsap.to(element, {
        transformPerspective: 1100,
        duration: 0.4,
        ease: "power2.out",
      });
    };

    const onLeave = () => {
      rotateX(0);
      rotateY(0);
    };

    element.addEventListener("pointerenter", onEnter);
    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", onLeave);

    return () => {
      element.removeEventListener("pointerenter", onEnter);
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(element);
    };
  }, [max]);

  return (
    <div ref={ref} className={`tilt-card ${className}`}>
      {children}
      <span className="tilt-shine" aria-hidden="true" />
    </div>
  );
}