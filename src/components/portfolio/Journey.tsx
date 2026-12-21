"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { journeyStages } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/motion";

const STAGE_COUNT = journeyStages.length;

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const packetRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const listFillRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [isReduced, setIsReduced] = useState(false);

  useEffect(() => {
    setIsReduced(prefersReducedMotion());
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || isReduced) return;

    const media = gsap.matchMedia();

    media.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const progress = self.progress;
          if (fillRef.current) {
            fillRef.current.style.transform = `scaleX(${Math.max(0.001, progress)})`;
          }
          if (packetRef.current) {
            packetRef.current.style.left = `${progress * 100}%`;
          }
          if (listFillRef.current) {
            listFillRef.current.style.transform = `scaleY(${Math.max(0.001, progress)})`;
          }
          if (counterRef.current) {
            counterRef.current.textContent = String(
              Math.min(STAGE_COUNT, Math.floor(progress * STAGE_COUNT) + 1),
            ).padStart(2, "0");
          }
          const next = Math.min(
            STAGE_COUNT - 1,
            Math.floor(progress * STAGE_COUNT + 0.0001),
          );
          setActive((current) => (current === next ? current : next));
        },
      });

      return () => trigger.kill();
    });

    return () => media.revert();
  }, [isReduced]);

  const stage = journeyStages[active];

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-label="One request journey"
      className={`relative overflow-clip ${isReduced ? "py-24 md:py-32" : "lg:h-[380vh]"}`}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,20,30,0.78),rgba(11,14,22,0.55)_40%,rgba(16,20,30,0.78))]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 system-grid opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[62%] top-1/3 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,232,212,0.17),transparent_66%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[10%] top-[62%] h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(214,176,115,0.14),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />

      <div className={`${isReduced ? "hidden" : "relative lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center"}`}>
        <div className="mx-auto w-full max-w-[1280px] px-5 pb-20 pt-24 md:px-10 lg:py-20 lg:pt-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-4">
                <span className="eyebrow text-gold/70">02</span>
                <span className="h-px w-10 bg-gradient-to-r from-gold/60 to-transparent" />
                <span className="eyebrow">The request journey</span>
              </div>
              <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4.6rem)] text-ink">
                One request.{" "}
                <span className="gold-text italic">End to end.</span>
              </h2>
            </div>
            <p className="max-w-[22rem] font-mono text-[11px] uppercase leading-[2.1] tracking-[0.18em] text-ink-dim/70">
              Scroll to move the packet · every stage is one real boundary in
              the system
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <ol className="relative">
                <div
                  className="absolute bottom-2 left-[7px] top-2 w-px bg-white/[0.08]"
                  aria-hidden="true"
                >
                  <div
                    ref={listFillRef}
                    className="trace-fill h-full w-full"
                    style={{ transform: "scaleY(0)" }}
                  />
                </div>

                {journeyStages.map((item, index) => {
                  const isActive = index === active;
                  return (
                    <li key={item.id} className="relative pl-8">
                      <div className="border-b border-white/[0.07] py-4 md:py-5">
                        <span
                          className={`absolute left-0 top-[26px] grid h-[15px] w-[15px] place-items-center rounded-full border transition-all duration-500 md:top-[30px] ${
                            isActive
                              ? "border-signal/70 bg-signal/15 shadow-[0_0_18px_rgba(124,232,212,0.45)]"
                              : "border-white/15 bg-[#080a0f]"
                          }`}
                          aria-hidden="true"
                        >
                          <span
                            className={`h-1 w-1 rounded-full transition-colors duration-500 ${
                              isActive ? "bg-signal" : "bg-white/25"
                            }`}
                          />
                        </span>
                        <div className="flex items-baseline justify-between gap-4">
                          <div className="flex items-baseline gap-3">
                            <span
                              className={`font-mono text-[11px] tracking-[0.18em] transition-colors duration-500 ${
                                isActive ? "text-signal/80" : "text-ink-dim/40"
                              }`}
                            >
                              {item.index}
                            </span>
                            <h3
                              className={`font-display text-[clamp(1.5rem,2.5vw,2.15rem)] font-light leading-none tracking-tight transition-colors duration-500 ${
                                isActive ? "text-ink" : "text-ink/40"
                              }`}
                            >
                              {item.title}
                            </h3>
                          </div>
                          <span
                            className={`shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-500 ${
                              isActive ? "text-gold-bright/80" : "text-ink-dim/35"
                            }`}
                          >
                            {item.node}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-7 hidden items-center justify-between lg:flex">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim/50">
                  Stage{" "}
                  <span ref={counterRef} className="text-signal/80">
                    01
                  </span>{" "}
                  / 04
                </span>
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_10px_rgba(124,232,212,0.8)]" />
                  packet in flight
                </span>
              </div>
            </div>

            <div className="hidden lg:col-span-7 lg:block">
              <div className="panel-edge glass-deep relative overflow-hidden rounded-[28px] p-7">
                <div
                  className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(214,176,115,0.14),transparent_68%)]"
                  aria-hidden="true"
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="node-chip" data-active="true">
                        <span className="h-1 w-1 rounded-full bg-signal" />
                        {stage.kicker}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.22em] text-ink-dim/50">
                        {stage.index} / 04
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-light leading-[0.95] tracking-tight text-ink">
                      {stage.title}
                    </h3>
                    <p className="mt-4 max-w-[34rem] text-[13.5px] font-light leading-[1.8] text-ink-soft">
                      {stage.body}
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-5">
                      <div className="rounded-2xl border border-white/[0.07] bg-black/25 p-3.5 sm:col-span-3">
                        {stage.lines.map((line) => (
                          <p
                            key={line.key}
                            className="console-line flex items-baseline justify-between gap-4"
                          >
                            <span className="console-key">{line.key}</span>
                            <span className="text-right text-ink-soft/80">
                              {line.value}
                            </span>
                          </p>
                        ))}
                      </div>
                      <div className="flex flex-wrap content-start gap-1.5 sm:col-span-2">
                        {stage.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-dim"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="relative mt-7 border-t border-white/[0.07] pt-5">
                  <div className="journey-line">
                    <div
                      ref={fillRef}
                      className="journey-line-fill"
                      style={{ transform: "scaleX(0)" }}
                    />
                    <span
                      ref={packetRef}
                      className="packet"
                      style={{ left: "0%" }}
                    />
                    <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between">
                      {journeyStages.map((item, index) => (
                        <span
                          key={item.id}
                          className={`h-[5px] w-[5px] rounded-full transition-colors duration-300 ${
                            index <= active ? "bg-signal" : "bg-white/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 flex justify-between">
                    {journeyStages.map((item) => (
                      <span
                        key={item.id}
                        className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim/50"
                      >
                        {item.node}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href="#work"
                className="group mt-5 flex items-center justify-between gap-4 rounded-2xl border border-white/[0.07] px-5 py-4 transition-colors hover:border-gold/30"
              >
                <span className="text-[12px] text-ink-soft">
                  The request was written for{" "}
                  <span className="text-ink">PaisaSync</span> — a product where
                  money is never a float.
                </span>
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-gold-bright/80">
                  Open case study
                  <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={`relative mx-auto w-full max-w-[1280px] px-5 pb-24 ${isReduced ? "block" : "lg:hidden"}`}>
        <div className="mt-10 space-y-3">
          {journeyStages.map((item) => (
            <article
              key={item.id}
              className="panel-edge glass relative overflow-hidden rounded-2xl p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="node-chip">
                  <span className="h-1 w-1 rounded-full bg-signal" />
                  {item.kicker}
                </span>
                <span className="font-mono text-[11px] text-ink-dim/45">
                  {item.index} / 04
                </span>
              </div>
              <h3 className="mt-4 font-display text-[1.75rem] font-light leading-none text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-[12.5px] font-light leading-relaxed text-ink-soft/85">
                {item.body}
              </p>
              <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/25 p-3">
                {item.lines.map((line) => (
                  <p key={line.key} className="console-line flex justify-between gap-4">
                    <span className="console-key">{line.key}</span>
                    <span className="text-right text-ink-soft/80">
                      {line.value}
                    </span>
                  </p>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.08] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-dim"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <a
          href="#work"
          className="group mt-4 flex items-center justify-between gap-4 rounded-2xl border border-gold/20 bg-gold/[0.04] px-5 py-4"
        >
          <span className="text-[12px] text-ink-soft">
            This is the system behind{" "}
            <span className="text-ink">PaisaSync</span>.
          </span>
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-gold-bright/90">
            Case study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
}
