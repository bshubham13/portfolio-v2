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
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";

const inputClass =
  "h-12 w-full rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 text-[13px] text-ink placeholder:text-ink-dim/45 transition-colors duration-300 focus:border-gold/45 focus:bg-white/[0.04] focus:outline-none";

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
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(201,163,91,0.1),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-10">
        <div className="max-w-3xl">
          <SectionHeading
            index="05"
            label="Contact"
            title={
              <>
                Let’s build something{" "}
                <span className="gold-text italic">that holds.</span>
              </>
            }
            intro="If you are building a product where the backend has to be secure, understandable, and quietly reliable — I would like to hear about it."
          />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <div className="glass flex h-full flex-col justify-between rounded-3xl p-6 md:p-8">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="availability-dot" />
                  <span className="text-[11px] text-ink-soft">
                    {profile.availability}
                  </span>
                </div>

                <div className="mt-8 space-y-1">
                  <a
                    href={`mailto:${profile.email}`}
                    className="group flex items-center justify-between gap-4 border-b border-white/[0.07] py-4"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-gold/70" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-ink-dim">
                          Email
                        </p>
                        <p className="mt-1 text-[13px] text-ink transition-colors group-hover:text-gold-bright">
                          {profile.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-bright"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-4 border-b border-white/[0.07] py-4"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="h-4 w-4 text-gold/70" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-ink-dim">
                          LinkedIn
                        </p>
                        <p className="mt-1 text-[12px] text-ink transition-colors group-hover:text-gold-bright">
                          {profile.linkedinLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-bright"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-4 border-b border-white/[0.07] py-4"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="h-4 w-4 text-gold/70" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-ink-dim">
                          GitHub
                        </p>
                        <p className="mt-1 text-[12px] text-ink transition-colors group-hover:text-gold-bright">
                          {profile.githubLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-bright"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <div className="mt-5 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-ink-dim/70">
                  <MapPin className="h-3 w-3 text-gold/60" aria-hidden="true" />
                  {profile.location} · IST / UTC+5:30
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={profile.resume}
                  download
                  variant="ghost"
                  ariaLabel="Download resume"
                >
                  Download resume
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                </MagneticButton>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex h-12 items-center gap-2 px-2 text-[10px] uppercase tracking-[0.16em] text-ink-dim transition-colors hover:text-gold-bright"
                >
                  View GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass relative h-full overflow-hidden rounded-3xl p-6 md:p-8"
            >
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(201,163,91,0.13),transparent_68%)]"
                aria-hidden="true"
              />

              <div className="relative">
                <p className="eyebrow">Start a conversation</p>
                <h3 className="mt-3 font-display text-[2rem] font-light leading-tight text-ink md:text-[2.4rem]">
                  Write a line or two.
                </h3>
                <p className="mt-2 text-[12px] leading-relaxed text-ink-dim">
                  This opens your email client with the message pre-filled. No
                  data is stored on this site.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[8px] uppercase tracking-[0.18em] text-ink-dim"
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
                      className="mb-2 block font-mono text-[8px] uppercase tracking-[0.18em] text-ink-dim"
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
                    className="mb-2 block font-mono text-[8px] uppercase tracking-[0.18em] text-ink-dim"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="What are you building, and where does the backend hurt?"
                    className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3.5 text-[13px] leading-relaxed text-ink placeholder:text-ink-dim/45 transition-colors duration-300 focus:border-gold/45 focus:bg-white/[0.04] focus:outline-none"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <MagneticButton type="submit" ariaLabel="Send message">
                    Send message
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </MagneticButton>
                  <p
                    role="status"
                    aria-live="polite"
                    className="font-mono text-[8px] uppercase tracking-[0.16em] text-gold/70"
                  >
                    {status === "opening"
                      ? "Opening your email client…"
                      : "Replies usually within a day"}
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