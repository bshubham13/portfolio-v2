"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { navItems, profile } from "@/lib/site";

const sectionIds = [
  "home",
  "system",
  "journey",
  "work",
  "craft",
  "experience",
  "contact",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("lenis:stop"));
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.dispatchEvent(new Event("lenis:start"));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
        <nav
          aria-label="Primary"
          className={`mx-auto flex items-center justify-between rounded-full px-3 transition-all duration-500 md:px-4 ${
            scrolled
              ? "glass-deep h-14 max-w-3xl shadow-[0_24px_70px_-40px_rgba(0,0,0,0.9)]"
              : "glass h-16 max-w-5xl"
          }`}
        >
          <a
            href="#home"
            className="group flex items-center gap-3 rounded-full py-1 pl-1 pr-2"
            aria-label="Shubham Bhosale — back to top"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-full border border-gold/30 bg-gold/5 font-display text-[15px] tracking-wide text-gold-bright transition-colors duration-300 group-hover:border-gold/60 group-hover:bg-gold/10">
              <span className="absolute inset-[3px] rounded-full border border-gold/10" />
              SB
            </span>
            <span className="hidden whitespace-nowrap leading-tight sm:block">
              <span className="block text-[12px] font-medium tracking-[0.04em] text-ink">
                Shubham Bhosale
              </span>
              <span className="block whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim">
                Java Backend Engineer
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = active === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                      isActive
                        ? "text-gold-bright"
                        : "text-ink-dim hover:text-ink"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0.5 left-1/2 h-0.5 w-0.5 -translate-x-1/2 rounded-full bg-gold transition-all duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full border border-gold/15 bg-gold/[0.04] px-3 py-1.5 xl:flex">
              <span className="availability-dot" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">
                Available
              </span>
            </span>
            <a
              href={profile.resume}
              download
              className="hidden h-9 items-center gap-2 rounded-full border border-gold/25 bg-white/[0.03] px-4 text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-gold/50 hover:text-gold-bright sm:flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink transition-colors hover:border-gold/40 hover:text-gold-bright lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[45] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-[#06070b]/94 backdrop-blur-2xl"
            />
            <motion.nav
              className="relative flex h-full flex-col justify-between px-7 pb-8 pt-28"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ul className="flex flex-col">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + index * 0.055,
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border-b border-white/[0.06]"
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-4"
                    >
                      <span className="display text-[clamp(2.6rem,13vw,4.5rem)] text-ink">
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] text-gold/60">
                        0{index + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="flex flex-col gap-5"
              >
                <div className="flex items-center gap-2">
                  <span className="availability-dot" />
                  <span className="text-[11px] text-ink-dim">
                    {profile.availability}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={profile.resume}
                    download
                    className="flex h-11 items-center gap-2 rounded-full bg-[linear-gradient(180deg,#f2dca7,#c9a35b)] px-5 text-[10px] uppercase tracking-[0.16em] text-[#0a0805]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download resume
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex h-11 items-center gap-2 rounded-full border border-gold/25 px-5 text-[10px] uppercase tracking-[0.16em] text-ink"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex h-11 items-center gap-2 rounded-full border border-gold/25 px-5 text-[10px] uppercase tracking-[0.16em] text-ink"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}