"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { completeIntro } from "@/lib/intro";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const monogramRef = useRef<SVGSVGElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      document.body.style.overflow = previousOverflow;
      setVisible(false);
      completeIntro();
    };

    if (prefersReducedMotion()) {
      finish();
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: finish,
      });
      timelineRef.current = timeline;

      gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(monogramRef.current, { opacity: 0, y: 10 });
      gsap.set(nameRef.current, { opacity: 0, y: 16 });
      gsap.set(metaRef.current, { opacity: 0 });

      timeline
        .to(monogramRef.current, { opacity: 1, y: 0, duration: 0.8 }, 0.05)
        .to(nameRef.current, { opacity: 1, y: 0, duration: 0.9 }, 0.2)
        .to(
          lineRef.current,
          { scaleX: 1, duration: 1.45, ease: "power2.inOut" },
          0.18,
        )
        .to(metaRef.current, { opacity: 1, duration: 0.7 }, 0.75)
        .to(
          contentRef.current,
          { opacity: 0, y: -16, duration: 0.5, ease: "power2.in" },
          1.65,
        )
        .to(
          topRef.current,
          { yPercent: -100, duration: 0.95, ease: "power4.inOut" },
          1.92,
        )
        .to(
          bottomRef.current,
          { yPercent: 100, duration: 0.95, ease: "power4.inOut" },
          1.92,
        )
        .to(root, { autoAlpha: 0, duration: 0.2 }, 2.72);
    }, root);

    return () => {
      document.body.style.overflow = previousOverflow;
      timelineRef.current = null;
      context.revert();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      id="intro"
      ref={rootRef}
      className="fixed inset-0 z-[100] overflow-hidden"
      aria-label="Portfolio introduction"
    >
      <div
        ref={topRef}
        className="absolute inset-x-0 top-0 h-1/2 border-b border-gold/10 bg-[#06070b]"
      />
      <div
        ref={bottomRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#06070b]"
      />

      <div
        ref={contentRef}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6"
      >
        <div className="relative">
          <div className="absolute -top-8 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-gold/80 shadow-[0_0_16px_rgba(201,163,91,0.8)]" />
          <svg
            ref={monogramRef}
            width="92"
            height="92"
            viewBox="0 0 96 96"
            fill="none"
            role="img"
            aria-label="SB monogram"
          >
            <rect
              x="5"
              y="5"
              width="86"
              height="86"
              stroke="rgba(201,163,91,0.28)"
              strokeWidth="0.75"
            />
            <path
              d="M5 24V5H24"
              stroke="rgba(240,214,154,0.72)"
              strokeWidth="1"
            />
            <path
              d="M72 91H91V72"
              stroke="rgba(240,214,154,0.72)"
              strokeWidth="1"
            />
            <text
              x="48"
              y="59"
              textAnchor="middle"
              fill="#e9d8ae"
              fontFamily="var(--font-cormorant), Georgia, serif"
              fontSize="32"
              fontWeight="400"
              letterSpacing="1"
            >
              SB
            </text>
          </svg>
        </div>

        <div
          ref={nameRef}
          className="mt-8 font-display text-[clamp(1.55rem,3.4vw,2.15rem)] font-light tracking-[0.05em] text-ink"
        >
          Shubham Bhosale
        </div>

        <div
          className="mt-3 h-px w-40 overflow-hidden bg-white/10"
          aria-hidden="true"
        >
          <div
            ref={lineRef}
            className="h-full w-full bg-gradient-to-r from-gold-deep via-gold-bright to-gold-deep"
          />
        </div>

        <div ref={metaRef} className="mt-5 flex flex-col items-center gap-3">
          <span className="eyebrow text-ink-dim">
            Java Backend Engineer · Pune, IN
          </span>
          <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim/50">
            {["API", "Service", "Data", "Ledger"].map((stage, index) => (
              <span key={stage} className="flex items-center gap-1.5">
                <span
                  className={`h-1 w-1 rounded-full ${
                    index === 0 ? "bg-signal" : "bg-gold/40"
                  }`}
                />
                {stage}
              </span>
            ))}
          </span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between px-6 pb-6 md:px-10 md:pb-8">
        <span className="eyebrow text-ink-dim/70">Initialising system</span>
        <button
          type="button"
          onClick={() => {
            timelineRef.current?.kill();
            if (rootRef.current) {
              gsap.set([topRef.current, bottomRef.current], { opacity: 0 });
            }
            document.body.style.overflow = "";
            setVisible(false);
            completeIntro();
            finishedRef.current = true;
          }}
          className="eyebrow border-b border-gold/25 pb-1 text-ink-dim transition-colors hover:border-gold/60 hover:text-gold-bright"
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}