import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { navItems, profile } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/[0.07] pb-8 pt-14 md:pt-20">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(124,232,212,0.07),transparent_66%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 md:px-10">
        <div className="flex flex-col gap-4 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-signal/70">
            <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_10px_rgba(124,232,212,0.9)]" />
            trace complete · 200 OK
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim/50">
            every request leaves a system behind it
          </p>
        </div>

        <div className="mt-10 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow text-gold/70">End of trace</p>
            <p className="mt-4 max-w-md font-display text-[clamp(1.6rem,3vw,2.4rem)] font-light leading-[1.15] tracking-[-0.02em] text-ink">
              The request ends here.{" "}
              <span className="gold-text italic">
                The next one starts with you.
              </span>
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="group flex h-11 items-center gap-2 rounded-full border border-gold/25 bg-gold/[0.05] px-5 text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-gold/50 hover:text-gold-bright"
              >
                Start a request
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.resume}
                download
                className="flex h-11 items-center rounded-full border border-white/10 px-5 text-[10px] uppercase tracking-[0.16em] text-ink-dim transition-colors hover:border-gold/35 hover:text-gold-bright"
              >
                Resume (PDF)
              </a>
            </div>

            <div className="mt-7 flex items-center gap-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.07] text-ink-dim transition-colors hover:border-gold/35 hover:text-gold-bright"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.07] text-ink-dim transition-colors hover:border-gold/35 hover:text-gold-bright"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.07] text-ink-dim transition-colors hover:border-gold/35 hover:text-gold-bright"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-14 md:col-span-5">
            <nav aria-label="Footer navigation">
              <p className="eyebrow text-ink-dim/60">Index</p>
              <ul className="mt-4 space-y-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-[12px] text-ink-soft transition-colors hover:text-gold-bright"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="eyebrow text-ink-dim/60">System</p>
              <ul className="mt-4 space-y-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim">
                <li className="flex items-center justify-between gap-3">
                  <span>Runtime</span>
                  <span className="text-ink-soft">Java 21</span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  <span>Framework</span>
                  <span className="text-ink-soft">Spring Boot</span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  <span>Data</span>
                  <span className="text-ink-soft">MySQL · Flyway</span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  <span>Interface</span>
                  <span className="text-ink-soft">React · TS</span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  <span>Status</span>
                  <span className="text-signal">available</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim/60">
            © {new Date().getFullYear()} {profile.name} · {profile.title}
          </p>
          <div className="flex items-center gap-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim/40">
              {profile.coordinates}
            </span>
            <a
              href="#home"
              className="group flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim transition-colors hover:text-gold-bright"
            >
              Back to top
              <ArrowUp
                className="h-3 w-3 transition-transform group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none mt-10 overflow-hidden px-2 md:mt-14"
        aria-hidden="true"
      >
        <p className="giant-fade whitespace-nowrap text-center font-display text-[clamp(3.6rem,13.6vw,12rem)] font-light leading-[0.7] tracking-[-0.05em] opacity-75">
          Shubham Bhosale
        </p>
      </div>
    </footer>
  );
}
