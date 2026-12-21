"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { aboutParagraphs, principles } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/motion";
import SectionHeading from "./SectionHeading";
import WordsReveal from "./WordsReveal";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

function PrinciplesCard() {
  return (
    <TiltCard className="glass glass-hover rounded-3xl p-6 md:p-7">
      <div className="flex items-center justify-between">
        <span className="eyebrow">Operating principles</span>
        <span className="font-mono text-[11px] tracking-[0.2em] text-gold/50">
          / 03
        </span>
      </div>
      <ul className="mt-5 space-y-4">
        {principles.map((principle, index) => (
          <li key={principle} className="flex gap-3.5">
            <span className="mt-0.5 font-mono text-[11px] text-gold/60">
              0{index + 1}
            </span>
            <span className="text-[13px] leading-relaxed text-ink-soft">
              {principle}
            </span>
          </li>
        ))}
      </ul>
      <div className="hairline-soft my-5" />
      <p className="font-display text-[1.35rem] font-light italic leading-snug text-gold-bright/85">
        “Boring infrastructure is a feature.”
      </p>
    </TiltCard>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ".legacy-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".legacy-diagram",
            start: "top 82%",
            end: "top 48%",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        ".legacy-node",
        { y: 18, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".legacy-diagram",
            start: "top 78%",
          },
        },
      );

      gsap.fromTo(
        ".about-rule",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            end: "top 30%",
            scrub: true,
          },
        },
      );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      id="system"
      ref={sectionRef}
      className="relative overflow-clip py-28 md:py-40"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/20 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                index="01"
                label="The system"
                title={
                  <>
                    Built for the parts that{" "}
                    <span className="gold-text italic">must not break.</span>
                  </>
                }
                intro="A backend is a promise: the request is understood, the write is exact, and the answer can be trusted. That is the layer I care about making visible."
              />

              <div className="mt-9 hidden gap-2 lg:grid lg:grid-cols-2">
                {[
                  ["Edge", "identity"],
                  ["Service", "rules"],
                  ["Data", "consistency"],
                  ["Client", "clarity"],
                ].map(([layer, note], index) => (
                  <div
                    key={layer}
                    className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5"
                  >
                    <span className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-gold/50">
                        0{index + 1}
                      </span>
                      <span className="text-[11px] text-ink-soft">{layer}</span>
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim/60">
                      {note}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 hidden lg:block">
                <Reveal delay={0.1}>
                  <PrinciplesCard />
                </Reveal>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-16">
            <div className="space-y-8 md:space-y-10">
              <WordsReveal
                text={aboutParagraphs[0]}
                className="font-display text-[clamp(1.7rem,3.3vw,2.55rem)] font-light leading-[1.18] tracking-[-0.02em] text-ink"
              />
              <WordsReveal
                text={aboutParagraphs[1]}
                className="max-w-[38rem] text-[15px] font-light leading-[1.85] text-ink-soft md:text-[16px]"
              />
              <WordsReveal
                text={aboutParagraphs[2]}
                className="max-w-[38rem] text-[15px] font-light leading-[1.85] text-ink-soft md:text-[16px]"
              />
              <WordsReveal
                text={aboutParagraphs[3]}
                className="max-w-[38rem] border-l border-gold/25 pl-5 text-[15px] font-light leading-[1.8] text-ink-dim md:text-[16px]"
              />
            </div>

            <div className="legacy-diagram glass relative mt-14 overflow-hidden rounded-3xl p-6 md:mt-16 md:p-8">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(201,163,91,0.13),transparent_68%)]"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between">
                <span className="eyebrow">The migration I care about</span>
                <span className="font-mono text-[11px] text-ink-dim/60">
                  legacy → modern
                </span>
              </div>

              <div className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-3 md:gap-6">
                <div className="legacy-node">
                  <p className="font-display text-[clamp(1.4rem,3vw,2rem)] font-light leading-none text-ink">
                    Legacy
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">
                    Spring · XML
                  </p>
                </div>

                <div className="relative flex w-10 items-center md:w-20">
                  <div className="legacy-line absolute inset-x-0 top-1/2 h-px origin-left bg-gradient-to-r from-gold/20 via-gold-bright/80 to-gold/30" />
                  <ArrowRight className="ml-auto h-4 w-4 text-gold-bright/80" aria-hidden="true" />
                </div>

                <div className="legacy-node text-right">
                  <p className="font-display text-[clamp(1.4rem,3vw,2rem)] font-light leading-none text-ink">
                    Modern
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-gold-bright/70">
                    Spring Boot
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.07] pt-5">
                <span className="flex items-center gap-2 text-[12px] text-ink-soft">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  Security remediation
                </span>
                <span className="text-ink-dim/30" aria-hidden="true">
                  /
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-dim">
                  SCA · auth design · validation
                </span>
              </div>
            </div>

            <div className="mt-8 lg:hidden">
              <PrinciplesCard />
            </div>

            <div className="mt-10 flex items-center gap-5">
              <div className="about-rule h-px w-20 origin-left bg-gradient-to-r from-gold/70 to-transparent" />
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ink-dim/60">
                One request · one accountable system
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}