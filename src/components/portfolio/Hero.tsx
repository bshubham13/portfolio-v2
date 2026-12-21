"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  MapPin,
} from "lucide-react";
import { gsap } from "@/lib/gsap";
import { profile } from "@/lib/site";
import { INTRO_EVENT } from "@/lib/intro";
import { prefersReducedMotion } from "@/lib/motion";
import MagneticButton from "./MagneticButton";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <div className="hero-fallback" aria-hidden="true" />,
});

function splitLetters(word: string, gradient = false, italic = false) {
  const letters = Array.from(word);
  return letters.map((letter, index) => {
    const style: CSSProperties | undefined = gradient
      ? {
          backgroundImage:
            "linear-gradient(106deg, #fff5da 0%, #f3dca4 26%, #d9b678 52%, #a9854a 74%, #f7e3ae 100%)",
          backgroundSize: "740% 100%",
          backgroundPosition: `${(index / Math.max(letters.length - 1, 1)) * 100}% center`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
        }
      : undefined;

    return (
      <span
        className={`hero-letter ${italic ? "italic" : ""}`}
        key={`${letter}-${index}`}
        style={style}
      >
        {letter}
      </span>
    );
  });
}

const trace = [
  { key: "POST", value: "/api/transactions" },
  { key: "amount", value: "24900 paise" },
  { key: "class", value: "EXPENSE" },
  { key: "state", value: "committed" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [sceneActive, setSceneActive] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setSceneActive(entry.isIntersecting),
      { threshold: 0.02 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = prefersReducedMotion();
    let started = false;
    let fallback = 0;
    let listener: (() => void) | null = null;
    let timeline: gsap.core.Timeline | null = null;

    const select = <T extends HTMLElement>(selector: string) =>
      gsap.utils.toArray<T>(selector, section);

    const firstLetters = select<HTMLElement>(".hero-first .hero-letter");
    const lastLetters = select<HTMLElement>(".hero-last .hero-letter");
    const reveals = select<HTMLElement>(
      ".hero-eyebrow, .hero-tagline, .hero-copy, .hero-panel, .hero-meta, .hero-scrollcue, .hero-legend",
    );
    const scan = select<HTMLElement>(".hero-scan");

    if (!reduced) {
      gsap.set(firstLetters, {
        yPercent: 120,
        opacity: 0,
        filter: "blur(16px)",
      });
      gsap.set(lastLetters, {
        yPercent: 120,
        opacity: 0,
        filter: "blur(18px) brightness(0.8)",
      });
      gsap.set(reveals, { opacity: 0, y: 24 });

      const play = () => {
        if (started) return;
        started = true;
        timeline = gsap.timeline({ defaults: { ease: "power4.out" } });

        timeline
          .to(
            firstLetters,
            {
              yPercent: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 1.4,
              stagger: 0.05,
            },
            0,
          )
          .to(
            lastLetters,
            {
              yPercent: 0,
              opacity: 1,
              filter: "blur(0px) brightness(1.04)",
              duration: 1.55,
              stagger: 0.045,
            },
            0.14,
          )
          .fromTo(
            scan,
            { yPercent: -40, opacity: 0 },
            { yPercent: 240, opacity: 0.85, duration: 1.7, ease: "power2.inOut" },
            0.35,
          )
          .to(scan, { opacity: 0, duration: 0.5 }, 1.9)
          .to(
            select(".hero-eyebrow"),
            { opacity: 1, y: 0, duration: 0.9 },
            0.2,
          )
          .to(
            select(".hero-tagline, .hero-copy"),
            { opacity: 1, y: 0, duration: 1, stagger: 0.12 },
            0.72,
          )
          .to(
            select(".hero-panel"),
            { opacity: 1, y: 0, duration: 1.1 },
            0.86,
          )
          .to(
            select(".hero-meta, .hero-legend"),
            { opacity: 1, y: 0, duration: 0.9 },
            0.5,
          )
          .to(
            select(".hero-scrollcue"),
            { opacity: 1, y: 0, duration: 0.9 },
            1.1,
          );
      };

      if (window.__INTRO_DONE__) {
        play();
      } else {
        listener = play;
        window.addEventListener(INTRO_EVENT, play, { once: true });
      }
      fallback = window.setTimeout(play, 4200);
    }

    const scrollContext = gsap.context(() => {
      if (reduced) return;
      const inner = section.querySelector(".hero-inner");
      const canvas = section.querySelector(".hero-canvas-wrap");
      if (inner) {
        gsap.to(inner, {
          y: -80,
          opacity: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (canvas) {
        gsap.to(canvas, {
          scale: 1.12,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, section);

    return () => {
      window.clearTimeout(fallback);
      if (listener) window.removeEventListener(INTRO_EVENT, listener);
      timeline?.kill();
      scrollContext.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden"
    >
      <div className="hero-canvas-wrap absolute inset-0 origin-center">
        <HeroScene active={sceneActive} />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_58%,rgba(6,7,11,0.86),rgba(6,7,11,0.3)_48%,transparent_70%),linear-gradient(to_top,rgba(6,7,11,0.92),transparent_42%)] md:bg-[radial-gradient(ellipse_at_10%_54%,rgba(6,7,11,0.72),rgba(6,7,11,0.12)_44%,transparent_66%),linear-gradient(to_top,rgba(6,7,11,0.55),transparent_34%)]" />
      </div>

      <span
        className="hero-legend absolute left-3 top-1/2 hidden -translate-y-1/2 font-mono text-[11px] uppercase tracking-[0.42em] text-ink-dim/45 [writing-mode:vertical-rl] xl:block"
        aria-hidden="true"
      >
        Backend systems, made visible
      </span>

      <div className="hero-inner relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1380px] flex-col justify-between px-5 pb-6 pt-24 md:px-10 md:pb-9 md:pt-28">
        <div className="flex items-start justify-between gap-6">
          <div className="hero-meta flex items-center gap-3">
            <span className="h-px w-8 bg-gold/45" />
            <span className="eyebrow">Portfolio — 2026</span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-signal/70 sm:inline">
              / live system
            </span>
          </div>
          <div className="hero-meta hidden items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim sm:flex">
            <MapPin className="h-3 w-3 text-gold/70" aria-hidden="true" />
            <span>{profile.location}</span>
            <span className="text-ink-dim/30">/</span>
            <span className="text-signal/60">online</span>
          </div>
        </div>

        <div className="mt-auto grid items-end gap-10 pt-12 lg:grid-cols-12 lg:gap-6 lg:pt-6">
          <div className="relative lg:col-span-8">
            <div
              className="pointer-events-none absolute -left-8 top-1/2 hidden -translate-y-1/2 font-mono text-[11px] uppercase leading-[2.4] tracking-[0.3em] text-ink-dim/35 [writing-mode:vertical-rl] xl:block"
              aria-hidden="true"
            >
              Java / Spring Boot / MySQL
            </div>

            <p className="hero-eyebrow eyebrow flex items-center gap-3 text-gold-bright/85">
              <span className="relative flex h-1.5 w-1.5">
                <span className="availability-dot" />
              </span>
              {profile.title} · Pune, India
            </p>

            <h1
              className="hero-name relative mt-4 text-[clamp(3.3rem,11vw,8rem)] lg:text-[clamp(3rem,9.8vw,9.6rem)] text-ink md:mt-5"
              aria-label={profile.name}
            >
              <span className="hero-first block overflow-hidden pb-[0.02em]" aria-hidden="true">
                {splitLetters(profile.firstName)}
              </span>
              <span className="hero-last hero-serif relative -mt-[0.14em] block overflow-hidden pb-2 text-[1.02em] md:-mt-[0.16em]" aria-hidden="true">
                <span className="relative z-[1] block pl-[0.1em] md:pl-[0.6em]">
                  {splitLetters(profile.lastName, true, true)}
                </span>
              </span>
              <span
                className="hero-scan pointer-events-none absolute inset-x-0 top-0 z-[3] h-[26%] bg-[linear-gradient(180deg,transparent,rgba(124,232,212,0.14)_42%,rgba(247,227,174,0.28)_50%,rgba(124,232,212,0.12)_58%,transparent)] mix-blend-screen"
                aria-hidden="true"
              />
            </h1>

            <div className="mt-7 max-w-[36rem] md:mt-8">
              <p className="hero-tagline font-display text-[clamp(1.55rem,3.4vw,2.5rem)] font-light leading-[1.05] tracking-[-0.02em] text-ink">
                Backend systems,{" "}
                <span className="gold-text italic">made visible.</span>
              </p>
              <p className="hero-copy mt-4 max-w-[31rem] text-[13.5px] font-light leading-[1.8] text-ink-soft md:text-[15px]">
                I build secure Spring Boot services — the kind that reconcile
                money to the exact paise, survive production traffic, and stay
                understandable at 2 a.m.
              </p>
            </div>

            <div className="hero-panel mt-7 flex flex-wrap items-center gap-3 md:mt-9">
              <MagneticButton href="#journey" ariaLabel="Follow a request through the system">
                Follow a request
                <ArrowDownRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>
              <MagneticButton
                href={profile.resume}
                download
                variant="ghost"
                ariaLabel="Download resume"
              >
                Download resume
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          <div className="hero-panel hidden lg:col-span-4 lg:block lg:justify-self-end">
            <div className="panel-edge glass-deep relative w-full overflow-hidden rounded-[24px] p-5 lg:max-w-[23rem]">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(124,232,212,0.18),transparent_66%)]"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-ink-dim">Live request</span>
                  <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-signal/80">
                    <span className="availability-dot" />
                    streaming
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/30 p-3.5">
                  <div className="flex items-center gap-1.5 pb-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-copper/70" />
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/60" />
                    <span className="h-1.5 w-1.5 rounded-full bg-signal/60" />
                    <span className="ml-auto font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim/50">
                      trace / 01
                    </span>
                  </div>
                  <div className="space-y-0.5 border-t border-white/[0.06] pt-2.5">
                    {trace.map((row) => (
                      <p key={row.key} className="console-line flex gap-3">
                        <span className="w-[52px] shrink-0 text-ink-dim/50">
                          {row.key}
                        </span>
                        <span className={row.key === "state" ? "console-key" : ""}>
                          {row.value}
                        </span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3.5">
                  <div className="flex items-center gap-1">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label="GitHub profile"
                      className="grid h-8 w-8 place-items-center rounded-full text-ink-dim transition-colors hover:bg-white/5 hover:text-gold-bright"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label="LinkedIn profile"
                      className="grid h-8 w-8 place-items-center rounded-full text-ink-dim transition-colors hover:bg-white/5 hover:text-gold-bright"
                    >
                      <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="group flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim transition-colors hover:text-gold-bright"
                  >
                    Say hello
                    <ArrowUpRight
                      className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-scrollcue mt-8 flex items-end justify-between gap-6 border-t border-white/[0.07] pt-5">
          <div className="flex items-center gap-4">
            <span className="scroll-cue-line" aria-hidden="true" />
            <div>
              <p className="eyebrow text-ink-dim">Scroll to follow the request</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim/40">
                API → Service → Database → Ledger
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-5 md:flex">
            {["Java", "Spring Boot", "MySQL", "React"].map((item) => (
              <span
                key={item}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim/55"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
