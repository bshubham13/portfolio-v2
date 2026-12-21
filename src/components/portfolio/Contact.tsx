"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { profile } from "@/lib/site";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";

const inputClass =
  "h-12 w-full rounded-xl border border-white/[0.08] bg-black/25 px-4 text-[13px] text-ink placeholder:text-ink-dim/45 transition-colors duration-300 focus:border-signal/45 focus:bg-black/40 focus:outline-none";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "opening">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(`Portfolio enquiry — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("opening");
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-36">
      <div
        className="pointer-events-none absolute inset-0 system-grid opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-10 h-[620px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(214,176,115,0.13),transparent_64%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 md:px-10">
        <div className="flex flex-col gap-6 border-b border-white/[0.07] pb-7 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-gold/70">06</span>
            <span className="h-px w-10 bg-gradient-to-r from-gold/60 to-transparent" />
            <span className="eyebrow">Contact</span>
          </div>
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-signal/75">
            <span className="availability-dot" />
            connection open · awaiting payload
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <h2
              className="hero-name text-[clamp(3.3rem,8vw,7rem)] text-ink"
              aria-label="Send a request"
            >
              <span className="block">Send a</span>
              <span className="hero-serif mt-1 block pl-[0.12em] text-[1.05em] normal-case">
                <span className="gold-text">request.</span>
              </span>
            </h2>

            <p className="mt-6 max-w-[30rem] text-[14px] font-light leading-[1.8] text-ink-soft md:text-[15px]">
              If you are building a product where the backend has to be secure,
              understandable, and quietly reliable — tell me what you are
              building and where it hurt.
            </p>

            <div className="mt-8 space-y-px overflow-hidden rounded-2xl border border-white/[0.07]">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center justify-between gap-4 bg-white/[0.02] px-5 py-4 transition-colors hover:bg-white/[0.045]"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-gold/70" aria-hidden="true" />
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">
                      Email
                    </span>
                    <span className="mt-1 block text-[13px] text-ink transition-colors group-hover:text-gold-bright">
                      {profile.email}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-ink-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-bright"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center justify-between gap-4 bg-white/[0.02] px-5 py-4 transition-colors hover:bg-white/[0.045]"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-gold/70" aria-hidden="true" />
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">
                      LinkedIn
                    </span>
                    <span className="mt-1 block text-[12.5px] text-ink transition-colors group-hover:text-gold-bright">
                      {profile.linkedinLabel}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-ink-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-bright"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center justify-between gap-4 bg-white/[0.02] px-5 py-4 transition-colors hover:bg-white/[0.045]"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-gold/70" aria-hidden="true" />
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">
                      GitHub
                    </span>
                    <span className="mt-1 block text-[12.5px] text-ink transition-colors group-hover:text-gold-bright">
                      {profile.githubLabel}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-ink-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-bright"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim/70">
                <MapPin className="h-3 w-3 text-gold/60" aria-hidden="true" />
                {profile.location} · IST
              </span>
              <MagneticButton
                href={profile.resume}
                download
                variant="ghost"
                className="h-10 px-4 text-[10px]"
                ariaLabel="Download resume"
              >
                Resume
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          <Reveal delay={0.08} className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="panel-edge glass relative h-full overflow-hidden rounded-[26px] p-6 md:p-8"
            >
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(124,232,212,0.13),transparent_68%)]"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="eyebrow">POST /contact</p>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim/50">
                    no data stored
                  </span>
                </div>
                <p className="mt-3 font-display text-[2rem] font-light leading-tight text-ink md:text-[2.35rem]">
                  Write the payload.
                </p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-dim">
                  This opens your email client with the message pre-filled.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="What are you building, and where does the backend hurt?"
                    className="w-full resize-none rounded-xl border border-white/[0.08] bg-black/25 px-4 py-3.5 text-[13px] leading-relaxed text-ink placeholder:text-ink-dim/45 transition-colors duration-300 focus:border-signal/45 focus:bg-black/40 focus:outline-none"
                  />
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <MagneticButton type="submit" ariaLabel="Send message">
                    Send request
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </MagneticButton>
                  <p
                    role="status"
                    aria-live="polite"
                    className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal/70"
                  >
                    {status === "opening"
                      ? "opening mail client…"
                      : "expected response: 200 OK"}
                  </p>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
