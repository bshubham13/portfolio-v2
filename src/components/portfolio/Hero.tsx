"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  ArrowDown,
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

function splitLetters(word: string, gradient = false) {
  const letters = Array.from(word);
  return letters.map((letter, index) => {
    const style: CSSProperties | undefined = gradient
      ? {
          backgroundImage:
            "linear-gradient(104deg, #f7e7bd 0%, #e8c98b 28%, #c9a35b 52%, #a47c39 72%, #f0d69a 100%)",
          backgroundSize: "720% 100%",
          backgroundPosition: `${(index / Math.max(letters.length - 1, 1)) * 100}% center`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
        }
      : undefined;

    return (
      <span className="hero-letter" key={`${letter}-${index}`} style={style}>
        {letter}
      </span>
    );
  });
}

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
    const accentLetters = select<HTMLElement>(".hero-accent .hero-letter");
    const revealTargets = select<HTMLElement>(
      ".hero-eyebrow, .hero-identity, .hero-panel, .hero-meta, .hero-scrollcue, .hero-side",
    );
    const shine = select<HTMLElement>(".hero-shine");

    if (!reduced) {
      gsap.set(firstLetters, {
        yPercent: 118,
        opacity: 0,
        filter: "blur(14px)",
      });
      gsap.set(accentLetters, {
        yPercent: 118,
        opacity: 0,
        filter: "blur(16px) brightness(0.75)",
      });
      gsap.set(revealTargets, { opacity: 0, y: 22 });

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
              duration: 1.35,
              stagger: 0.045,
            },
            0,
          )
          .to(
            select(".hero-eyebrow"),
            { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
            0.18,
          )
          .to(
            accentLetters,
            {
              yPercent: 0,
              opacity: 1,
              filter: "blur(0px) brightness(1.06)",
              duration: 1.5,
              stagger: 0.04,
              ease: "power4.out",
            },
            0.12,
          )
          .to(
            accentLetters,
            {
              filter: "blur(0px) brightness(1.18)",
              duration: 0.7,
              yoyo: true,
              repeat: 1,
              stagger: 0.04,
              ease: "power2.inOut",
            },
            0.9,
          )
          .to(
            select(".hero-identity"),
            { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
            0.78,
          )
          .to(
            select(".hero-panel"),
            { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" },
            0.92,
          )
          .to(
            select(".hero-meta, .hero-side"),
            { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
            0.55,
          )
          .to(
            select(".hero-scrollcue"),
            { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
            1.15,
          )
          .fromTo(
            shine,
            { xPercent: -170, opacity: 0 },
            {
              xPercent: 430,
              opacity: 0.55,
              duration: 1.6,
              ease: "power2.inOut",
            },
            0.55,
          )
          .to(shine, { opacity: 0, duration: 0.35 }, 1.95);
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
          y: -70,
          opacity: 0.1,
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
          scale: 1.1,
          opacity: 0.3,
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
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_60%,rgba(5,6,9,0.72),transparent_55%),linear-gradient(to_top,rgba(5,6,9,0.85),transparent_35%)] md:bg-[radial-gradient(ellipse_at_8%_55%,rgba(5,6,9,0.58),transparent_45%),linear-gradient(to_top,rgba(5,6,9,0.55),transparent_30%)]" />
      </div>

      <span
        className="hero-side absolute left-3 top-1/2 hidden -translate-y-1/2 font-mono text-[8px] uppercase tracking-[0.42em] text-ink-dim/40 [writing-mode:vertical-rl] xl:block"
        aria-hidden="true"
      >
        Secure systems · Spring · Production
      </span>

      <div className="hero-inner relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1320px] flex-col justify-between px-5 pb-7 pt-24 md:px-10 md:pb-10 md:pt-28">
        <div className="flex items-start justify-between gap-6">
          <div className="hero-meta flex items-center gap-3">
            <span className="h-px w-7 bg-gold/45" />
            <span className="eyebrow">Portfolio — 2026</span>
          </div>
          <div className="hero-meta hidden items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-ink-dim sm:flex">
            <MapPin className="h-3 w-3 text-gold/70" aria-hidden="true" />
            <span>{profile.location}</span>
            <span className="text-ink-dim/30">/</span>
            <span className="hidden md:inline">{profile.coordinates}</span>
          </div>
        </div>

        <div className="mt-auto grid items-end gap-9 pt-14 lg:grid-cols-12 lg:gap-8 lg:pt-8">
          <div className="lg:col-span-7">
            <p className="hero-eyebrow eyebrow flex items-center gap-3 text-gold-bright/80">
              <span className="inline-block h-1 w-1 rotate-45 bg-gold" />
              {profile.title}
            </p>

            <h1
              className="hero-name mt-4 text-[clamp(4.15rem,13.5vw,11.6rem)] text-ink md:mt-5"
              aria-label={profile.name}
            >
              <span
                className="hero-first block overflow-hidden pb-1"
                aria-hidden="true"
              >
                {splitLetters(profile.firstName)}
              </span>
              <span
                className="hero-accent relative block overflow-hidden pb-2 italic text-gold-bright md:pb-4"
                aria-hidden="true"
              >
                <span className="relative z-[1]">
                  {splitLetters(profile.lastName, true)}
                </span>
                <span className="hero-shine pointer-events-none absolute inset-y-0 left-0 z-[2] w-[38%] bg-[linear-gradient(100deg,transparent,rgba(255,248,224,0.55),transparent)] opacity-0 mix-blend-soft-light" />
              </span>
            </h1>

            <p className="hero-identity mt-5 max-w-[34rem] text-[14.5px] font-light leading-relaxed text-ink-soft md:mt-7 md:text-[17px]">
              I build secure backend systems — from legacy Spring applications
              to modern Spring Boot products.
            </p>
          </div>

          <div className="hero-panel lg:col-span-5 lg:justify-self-end">
            <div className="glass-deep relative w-full overflow-hidden rounded-[26px] p-5 md:p-6 lg:max-w-[26rem]">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(201,163,91,0.2),transparent_68%)]"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <span className="eyebrow text-ink-dim">Availability</span>
                  <span className="flex items-center gap-2 rounded-full border border-gold/20 bg-gold/[0.05] px-3 py-1.5">
                    <span className="availability-dot" />
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-gold-bright/90">
                      Open
                    </span>
                  </span>
                </div>

                <p className="mt-4 font-display text-[1.45rem] font-light leading-tight text-ink md:text-[1.6rem]">
                  {profile.availability}
                </p>

                <div className="hairline-soft my-5" />

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.02em] text-ink">
                      {profile.title}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.15em] text-ink-dim">
                      <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
                      {profile.location}
                    </p>
                  </div>
                  <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink-dim/70">
                    IST / UTC+5:30
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <MagneticButton
                    href="#work"
                    className="w-full sm:w-auto"
                    ariaLabel="View my work"
                  >
                    View my work
                    <ArrowDown
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </MagneticButton>
                  <MagneticButton
                    href={profile.resume}
                    download
                    variant="ghost"
                    className="w-full sm:w-auto"
                    ariaLabel="Download resume"
                  >
                    Download resume
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  </MagneticButton>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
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
                    className="group flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-ink-dim transition-colors hover:text-gold-bright"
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

        <div className="hero-scrollcue mt-8 flex items-end justify-between gap-6 border-t border-white/[0.06] pt-5">
          <div className="flex items-center gap-4">
            <span className="scroll-cue-line" aria-hidden="true" />
            <span className="eyebrow text-ink-dim">Scroll to explore</span>
          </div>
          <span className="hidden font-mono text-[8px] uppercase tracking-[0.28em] text-ink-dim/50 md:block">
            Backend first · Built with intent
          </span>
        </div>
      </div>
    </section>
  );
}