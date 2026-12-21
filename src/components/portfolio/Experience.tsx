"use client";

import { useEffect, useRef } from "react";
import { Plus, ShieldCheck } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { experience, profile } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ".exp-line-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".exp-timeline",
            start: "top 72%",
            end: "bottom 62%",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        ".track-line-fill",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".security-track",
            start: "top 82%",
            end: "bottom 68%",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        ".track-node",
        { scale: 0.5, opacity: 0.2 },
        {
          scale: 1,
          opacity: 1,
          stagger: 0.12,
          duration: 0.7,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: ".security-track", start: "top 80%" },
        },
      );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-clip py-28 md:py-40"
    >
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[460px] w-[460px] translate-x-1/3 rounded-full bg-[radial-gradient(circle,rgba(214,176,115,0.13),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                index="05"
                label="Experience"
                title={
                  <>
                    One focus,{" "}
                    <span className="gold-text italic">done properly.</span>
                  </>
                }
                intro="Backend work on large production systems, where a small change can travel a long way."
              />

              <div className="mt-9 hidden space-y-5 lg:block">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-gold/60">01</span>
                  <span className="h-px flex-1 bg-white/10" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">
                    Services & logic
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-gold/60">02</span>
                  <span className="h-px flex-1 bg-white/10" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">
                    Security remediation
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-gold/60">03</span>
                  <span className="h-px flex-1 bg-white/10" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">
                    Legacy → Spring Boot
                  </span>
                </div>

                <div className="glass mt-8 rounded-2xl p-5">
                  <p className="font-display text-[1.3rem] font-light italic leading-snug text-ink-soft">
                    “Reliability is a feature. It just doesn’t demo well.”
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="exp-timeline relative pl-7 sm:pl-10">
              <div
                className="absolute bottom-0 left-0 top-2 w-px bg-white/[0.07]"
                aria-hidden="true"
              >
                <div className="exp-line-fill h-full w-full origin-top bg-gradient-to-b from-gold-bright via-gold/60 to-gold/5" />
              </div>

              <div
                className="absolute -left-[5px] top-2 grid h-[11px] w-[11px] place-items-center rounded-full border border-gold/50 bg-[#06070b]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_12px_2px_rgba(201,163,91,0.6)]" />
              </div>

              <Reveal>
                <article className="glass relative overflow-hidden rounded-3xl p-6 md:p-8">
                  <span
                    className="pointer-events-none absolute -right-2 -top-8 font-display text-[9rem] leading-none text-white/[0.025]"
                    aria-hidden="true"
                  >
                    01
                  </span>

                  <div className="relative">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="eyebrow text-gold/60">Production role</p>
                      <span className="flex items-center gap-2 rounded-full border border-gold/20 bg-gold/[0.05] px-3 py-1.5">
                        <span className="availability-dot" />
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold-bright/80">
                          Ship · harden · maintain
                        </span>
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[clamp(2.1rem,4.3vw,3.1rem)] font-light leading-none tracking-tight text-ink">
                      {experience.role}
                      <span className="gold-text italic"> / {experience.focus}</span>
                    </h3>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">
                      {experience.context} · {profile.location}
                    </p>

                    <ul className="mt-7 space-y-4">
                      {experience.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3.5">
                          <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-gold/25 bg-gold/[0.06] text-gold">
                            <Plus className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                          <span className="text-[13.5px] font-light leading-[1.8] text-ink-soft">
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                      {experience.environment.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-dim"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="security-track glass mt-4 overflow-hidden rounded-3xl p-6 md:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                      <p className="text-[12px] font-medium tracking-[0.02em] text-ink">
                        Security remediation epics
                      </p>
                    </div>
                    <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim/60 sm:block">
                      end to end
                    </span>
                  </div>

                  <div className="relative mt-7">
                    <div
                      className="absolute left-[7%] right-[7%] top-[11px] h-px bg-white/[0.07]"
                      aria-hidden="true"
                    >
                      <div className="track-line-fill h-full w-full origin-left bg-gradient-to-r from-gold/30 via-gold-bright/70 to-gold/20" />
                    </div>

                    <div className="relative grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
                      {experience.track.map((step, index) => (
                        <div key={step} className="track-node">
                          <span className="grid h-[23px] w-[23px] place-items-center rounded-full border border-gold/30 bg-[#0a0c12] font-mono text-[11px] text-gold-bright">
                            0{index + 1}
                          </span>
                          <p className="mt-2.5 text-[11px] leading-snug text-ink-soft">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="mt-6 border-t border-white/[0.06] pt-4 text-[11px] leading-relaxed text-ink-dim">
                    Read the report. Understand the exposure. Change only what
                    needs changing. Prove the behaviour still holds.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}