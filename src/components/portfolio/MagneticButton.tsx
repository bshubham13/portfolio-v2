"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  download?: boolean;
  external?: boolean;
  type?: "button" | "submit";
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
};

const base =
  "group relative inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-300";

const variants = {
  primary:
    "border border-[#f0d69a]/50 bg-[linear-gradient(180deg,#f2dca7,#c9a35b)] text-[#0a0805] shadow-[0_14px_44px_-18px_rgba(201,163,91,0.85)] hover:bg-[linear-gradient(180deg,#f8e8bf,#d4ae66)]",
  ghost:
    "glass text-ink/90 hover:text-gold-bright border-gold/20 hover:border-gold/40",
};

export default function MagneticButton({
  children,
  href,
  download,
  external,
  type = "button",
  variant = "primary",
  className = "",
  onClick,
  disabled,
  ariaLabel,
}: MagneticButtonProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = wrapRef.current;
    if (!element || !hasFinePointer() || prefersReducedMotion()) return;

    const xTo = gsap.quickTo(element, "x", {
      duration: 0.6,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(element, "y", {
      duration: 0.6,
      ease: "power3.out",
    });

    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      xTo(x * 0.16);
      yTo(y * 0.28);
      element.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      element.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", onLeave);

    return () => {
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(element);
    };
  }, []);

  const content = (
    <>
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(120px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.34), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <span className="relative z-[1] flex items-center gap-2.5">
        {children}
      </span>
    </>
  );

  return (
    <div ref={wrapRef} className="inline-flex will-change-transform">
      {href ? (
        <a
          href={href}
          className={`${base} ${variants[variant]} ${className}`}
          download={download}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer noopener" : undefined}
          aria-label={ariaLabel}
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={`${base} ${variants[variant]} ${className} disabled:cursor-not-allowed disabled:opacity-50`}
          aria-label={ariaLabel}
        >
          {content}
        </button>
      )}
    </div>
  );
}