"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { ledgerTypes } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/motion";

const accents = ["#d98b6a", "#9bbf8a", "#8fa8bf", "#c9a35b"];

const notes = [
  "Classified at the source. Never inferred from a negative sign.",
  "Separate from transfers. A move between accounts is not new income.",
  "Net position stays honest. Both sides of the movement are recorded.",
  "Principal is tracked as its own kind of obligation, not an expense.",
];

export default function LedgerScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const media = gsap.matchMedia();

    media.add("(min-width: 1024px)", () => {
      gsap.to(track, {
        xPercent: -75,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      gsap.fromTo(
        ".ledger-progress-fill",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="PaisaSync ledger classification"
      className="relative lg:h-[340vh]"
    >
      <div className="hidden lg:block">
        <div className="ledger-sticky">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#06070b] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#06070b] to-transparent" />

          <div className="absolute left-1/2 top-24 z-20 w-full max-w-[1200px] -translate-x-1/2 px-10">
            <div className="flex items-end justify-between gap-8">
              <div>
                <p className="eyebrow text-gold/60">Case study — the ledger</p>
                <h2 className="display mt-3 text-[clamp(1.8rem,3vw,2.7rem)] text-ink">
                  Four kinds of money.{" "}
                  <span className="gold-text italic">One clean ledger.</span>
                </h2>
              </div>
              <div className="flex items-center gap-3 pb-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-dim/60">
                  Scroll to move
                </span>
                <span className="h-px w-10 bg-gold/40" />
                <span className="h-1.5 w-1.5 rotate-45 bg-gold/70" />
              </div>
            </div>
          </div>

          <div
            ref={trackRef}
            className="flex h-full w-[400vw] will-change-transform"
          >
            {ledgerTypes.map((type, index) => (
              <div
                key={type.title}
                className="relative flex h-full w-screen shrink-0 items-center justify-center overflow-hidden px-10"
              >
                <span
                  className="pointer-events-none absolute right-[6%] top-1/2 -translate-y-1/2 select-none font-display text-[36vw] leading-none text-transparent opacity-[0.055]"
                  style={{ WebkitTextStroke: "1px rgba(201,163,91,0.8)" }}
                  aria-hidden="true"
                >
                  {type.index}
                </span>

                <div className="relative z-10 w-full max-w-[1100px]">
                  <div className="flex items-center gap-4">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: accents[index] }}
                    />
                    <span className="eyebrow">PaisaSync classification</span>
                    <span className="h-px flex-1 bg-white/[0.08]" />
                    <span className="font-mono text-[11px] tracking-[0.2em] text-ink-dim/50">
                      {type.index} / 04
                    </span>
                  </div>

                  <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                      <h3 className="font-display text-[clamp(4.5rem,10vw,9rem)] font-light leading-[0.82] tracking-[-0.04em] text-ink">
                        {type.title}
                      </h3>
                      <p
                        className="mt-5 font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-light italic leading-none"
                        style={{ color: accents[index] }}
                      >
                        {type.note}
                      </p>
                    </div>

                    <p className="max-w-[24rem] text-[13px] font-light leading-[1.8] text-ink-dim md:pb-2">
                      {notes[index]}
                    </p>
                  </div>

                  <div className="mt-12 flex items-center gap-4">
                    <span className="h-px w-16 bg-gradient-to-r from-gold/60 to-transparent" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-ink-dim/50">
                      Integer paise · reconciled
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-8 left-1/2 z-20 w-full max-w-[1200px] -translate-x-1/2 px-10">
            <div className="h-px w-full bg-white/[0.07]">
              <div className="ledger-progress-fill h-full w-full origin-left bg-gradient-to-r from-gold-deep via-gold-bright to-gold" />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-5 py-24 lg:hidden">
        <div className="flex items-center gap-4">
          <span className="eyebrow text-gold/60">Case study — the ledger</span>
          <span className="h-px flex-1 bg-white/10" />
        </div>
        <h2 className="display mt-5 text-[clamp(2.2rem,9vw,3.6rem)] text-ink">
          Four kinds of money.{" "}
          <span className="gold-text italic">One clean ledger.</span>
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-3">
          {ledgerTypes.map((type, index) => (
            <div
              key={type.title}
              className="glass relative overflow-hidden rounded-2xl p-4"
            >
              <div className="flex items-center justify-between">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: accents[index] }}
                />
                <span className="font-mono text-[11px] text-ink-dim/50">
                  {type.index}
                </span>
              </div>
              <h3 className="mt-4 font-display text-[1.7rem] font-light leading-none text-ink">
                {type.title}
              </h3>
              <p
                className="mt-2 text-[10px] italic"
                style={{ color: accents[index] }}
              >
                {type.note}
              </p>
              <p className="mt-3 text-[10px] leading-relaxed text-ink-dim">
                {notes[index]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}