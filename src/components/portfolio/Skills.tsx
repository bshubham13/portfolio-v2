"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Database,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { skillGroups } from "@/lib/site";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";

const icons = {
  code: Code2,
  server: Server,
  database: Database,
  shield: ShieldCheck,
  wrench: Wrench,
} as const;

const chipGroup = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.045, delayChildren: 0.12 },
  },
};

const chip = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Skills() {
  const reduced = useReducedMotion();

  return (
    <section id="skills" className="relative overflow-hidden py-28 md:py-40">
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(201,163,91,0.08),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            label="Capabilities"
            title={
              <>
                The stack I trust{" "}
                <span className="gold-text italic">under pressure.</span>
              </>
            }
            intro="Grouped by where it shows up in production — not by logo count. Every item here has a reason to be here."
            className="max-w-2xl"
          />

          <Reveal delay={0.12} className="shrink-0">
            <div className="flex items-center gap-5 rounded-2xl border border-white/[0.07] px-5 py-4">
              <div>
                <p className="font-display text-3xl leading-none text-ink">05</p>
                <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.18em] text-ink-dim">
                  working groups
                </p>
              </div>
              <span className="h-8 w-px bg-white/10" />
              <div>
                <p className="font-display text-3xl leading-none text-gold-bright">
                  16
                </p>
                <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.18em] text-ink-dim">
                  specific tools
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon as keyof typeof icons];
            return (
              <Reveal
                key={group.title}
                delay={index * 0.06}
                className={`h-full ${group.span}`}
              >
                <TiltCard
                  max={5}
                  className="glass glass-hover relative h-full overflow-hidden rounded-3xl p-6 md:p-7"
                >
                  <div
                    className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(201,163,91,0.10),transparent_68%)]"
                    aria-hidden="true"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow text-gold/55">{group.caption}</p>
                      <h3 className="mt-2.5 font-display text-[1.85rem] font-light tracking-tight text-ink">
                        {group.title}
                      </h3>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/20 bg-gold/[0.05] text-gold-bright">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <motion.div
                    className="relative mt-6 flex flex-wrap gap-2"
                    variants={chipGroup}
                    initial={reduced ? undefined : "hidden"}
                    whileInView={reduced ? undefined : "show"}
                    viewport={{ once: true, margin: "-8%" }}
                  >
                    {group.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        variants={chip}
                        className="inline-block"
                      >
                        <span className="group/chip inline-flex cursor-default items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-[11px] font-light text-ink-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-gold/[0.06] hover:text-gold-bright hover:shadow-[0_10px_28px_-14px_rgba(201,163,91,0.7)]">
                          <span
                            className="h-1 w-1 rounded-full bg-gold/45 transition-colors duration-300 group-hover/chip:bg-gold-bright"
                            aria-hidden="true"
                          />
                          {skill}
                        </span>
                      </motion.span>
                    ))}
                  </motion.div>

                  <span
                    className="pointer-events-none absolute bottom-5 right-6 font-mono text-[9px] tracking-[0.18em] text-white/10"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <div className="flex flex-col gap-4 rounded-2xl border border-gold/10 bg-white/[0.015] px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl font-display text-[1.25rem] font-light italic leading-snug text-ink-soft">
              “The best backend code is the code nobody has to think about at
              2 a.m.”
            </p>
            <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-ink-dim/60">
              A working belief
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}