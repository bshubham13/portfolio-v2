"use client";

import { useEffect, useRef } from "react";
import {
  Coins,
  Database,
  PieChart,
  Server,
  Shapes,
  ShieldCheck,
} from "lucide-react";
import { gsap } from "@/lib/gsap";
import { project } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/motion";
import SectionHeading from "./SectionHeading";
import ProjectMockup from "./ProjectMockup";
import Counter from "./Counter";
import Reveal from "./Reveal";
import Marquee from "./Marquee";

const featureIcons = {
  coins: Coins,
  shapes: Shapes,
  chart: PieChart,
  database: Database,
  shield: ShieldCheck,
  server: Server,
} as const;

export default function Project() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const context = gsap.context(() => {
      const stage = section.querySelector(".project-stage");
      if (!stage) return;

      gsap.fromTo(
        stage,
        {
          y: 96,
          scale: 0.94,
          rotateX: 9,
          opacity: 0.35,
          transformPerspective: 1300,
        },
        {
          y: 0,
          scale: 1,
          rotateX: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: stage,
            start: "top 92%",
            end: "top 48%",
            scrub: 1,
          },
        },
      );

      gsap.fromTo(
        ".project-caption",
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          scrollTrigger: { trigger: stage, start: "top 60%" },
        },
      );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden py-28 md:py-40"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-16 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(214,176,115,0.17),transparent_65%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            label="Case study"
            title={
              <>
                Paisa<span className="gold-text italic">Sync.</span>
              </>
            }
            intro={project.description}
            className="max-w-2xl"
          />

          <Reveal delay={0.15} className="shrink-0">
            <div className="glass flex items-center gap-3 rounded-full px-4 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_rgba(201,163,91,0.8)]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim">
                Personal product · Spring Boot → Android
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 border-y border-white/[0.07] py-8 md:mt-16 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/[0.07] md:py-9">
          {project.stats.map((stat) => (
            <div key={stat.label} className="md:px-7 md:first:pl-0">
              <div className="flex items-baseline gap-1">
                <Counter
                  value={stat.value}
                  className="font-display text-[clamp(2.8rem,5vw,4.4rem)] font-light leading-none tracking-tight text-ink"
                />
                <span className="mb-1 text-[10px] text-gold/60" aria-hidden="true">
                  —
                </span>
              </div>
              <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                {stat.label}
              </p>
              <p className="mt-1.5 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ink-dim/60">
                {stat.note}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-14 lg:pt-4">
          <div className="lg:col-span-5">
            <p className="eyebrow">The product</p>
            <h3 className="display mt-4 text-[clamp(2.3rem,4.3vw,3.5rem)] text-ink">
              Money, stored in{" "}
              <span className="gold-text italic">exact paise.</span>
            </h3>

            <p className="mt-5 text-[14.5px] font-light leading-[1.85] text-ink-soft md:text-[15.5px]">
              Every screen sits on a single reconciled ledger. Expenses, income,
              transfers, and loans are classified at the source, not patched
              together later. Flyway keeps the schema honest; integer paise keeps
              the arithmetic exact.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.stack.slice(0, 4).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-gold/15 bg-gold/[0.035] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-dim"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="glass mt-8 rounded-2xl p-5">
              <p className="eyebrow text-gold/60">Design constraint</p>
              <p className="mt-3 font-display text-[1.4rem] font-light leading-snug text-ink">
                If the ledger does not reconcile to the paisa, nothing built on
                top of it is trustworthy.
              </p>
              <div className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-4">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">
                  integer arithmetic · duplicate protection · backup restore
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="project-stage">
              <ProjectMockup />
            </div>
            <div className="project-caption mt-5 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim/60">
                Fig. 01 — Product interface
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim/40">
                Illustrative sample data
              </span>
            </div>
          </div>
        </div>

        <div className="mt-20 md:mt-24">
          <div className="flex items-end justify-between gap-4">
            <p className="eyebrow">Under the hood</p>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim/50">
              06 details
            </span>
          </div>

          <div className="mt-5 grid gap-px overflow-hidden rounded-3xl border border-gold/15 bg-white/[0.07] md:grid-cols-2 lg:grid-cols-3">
            {project.features.map((feature, index) => {
              const Icon =
                featureIcons[feature.icon as keyof typeof featureIcons];
              return (
                <Reveal key={feature.title} delay={index * 0.04} className="h-full">
                  <div className="group relative h-full bg-[#0a0c12]/95 p-6 transition-colors duration-500 hover:bg-[#0e1119] md:p-7">
                    <div className="flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/20 bg-gold/[0.06] text-gold-bright transition-colors duration-500 group-hover:border-gold/45 group-hover:bg-gold/[0.1]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.16em] text-gold/35">
                        0{index + 1}
                      </span>
                    </div>
                    <h4 className="mt-6 font-display text-[1.6rem] font-light tracking-tight text-ink">
                      {feature.title}
                    </h4>
                    <p className="mt-2 text-[13px] font-light leading-relaxed text-ink-dim">
                      {feature.body}
                    </p>
                    <span
                      className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-gold/80 to-transparent transition-all duration-700 group-hover:w-full"
                      aria-hidden="true"
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-16 border-y border-white/[0.06] py-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="eyebrow">Built with</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim/50">
              Java 21 → native Android
            </span>
          </div>
          <Marquee items={project.stack} />
        </div>
      </div>
    </section>
  );
}