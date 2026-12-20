import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { navItems, profile } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] pb-8 pt-16 md:pt-20">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <a
              href="#home"
              className="inline-flex items-center gap-3"
              aria-label="Shubham Bhosale — back to top"
            >
              <span className="relative grid h-11 w-11 place-items-center rounded-full border border-gold/30 bg-gold/[0.04] font-display text-[17px] tracking-wide text-gold-bright">
                <span className="absolute inset-[4px] rounded-full border border-gold/10" />
                SB
              </span>
              <span>
                <span className="block font-display text-[1.35rem] leading-none tracking-tight text-ink">
                  {profile.name}
                </span>
                <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.2em] text-ink-dim">
                  {profile.title} · {profile.location}
                </span>
              </span>
            </a>

            <p className="mt-6 text-[12.5px] leading-relaxed text-ink-dim">
              Secure backend systems, built with care. Open to product-based
              backend roles.
            </p>

            <div className="mt-5 flex items-center gap-1">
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

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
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
              <p className="eyebrow text-ink-dim/60">Elsewhere</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-1.5 text-[12px] text-ink-soft transition-colors hover:text-gold-bright"
                  >
                    GitHub
                    <ArrowUpRight
                      className="h-3 w-3 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-1.5 text-[12px] text-ink-soft transition-colors hover:text-gold-bright"
                  >
                    LinkedIn
                    <ArrowUpRight
                      className="h-3 w-3 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.resume}
                    download
                    className="inline-flex items-center gap-1.5 text-[12px] text-ink-soft transition-colors hover:text-gold-bright"
                  >
                    Resume (PDF)
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 text-[12px] text-ink-soft transition-colors hover:text-gold-bright"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink-dim/60">
            © {new Date().getFullYear()} {profile.name} · Built with React,
            Three.js & Tailwind
          </p>
          <div className="flex items-center gap-6">
            <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink-dim/40">
              {profile.coordinates}
            </span>
            <a
              href="#home"
              className="group flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-ink-dim transition-colors hover:text-gold-bright"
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
        <p className="gold-text whitespace-nowrap text-center font-display text-[clamp(3.4rem,12.4vw,11rem)] font-light leading-[0.72] tracking-[-0.05em] opacity-60">
          Shubham Bhosale
        </p>
      </div>
    </footer>
  );
}