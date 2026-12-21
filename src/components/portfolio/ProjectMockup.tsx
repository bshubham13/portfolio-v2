"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeftRight,
  ChartPie,
  LayoutDashboard,
  LockKeyhole,
  ShieldCheck,
  UploadCloud,
  Wallet,
} from "lucide-react";
import TiltCard from "./TiltCard";

const navItems = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Transactions", icon: ArrowLeftRight, active: false },
  { label: "Budgets", icon: Wallet, active: false },
  { label: "Analytics", icon: ChartPie, active: false },
  { label: "Import", icon: UploadCloud, active: false },
];

const categories = [
  { label: "Expense", amount: "₹ 28,400", color: "#d98b6a" },
  { label: "Income", amount: "₹ 96,000", color: "#9bbf8a" },
  { label: "Transfer", amount: "₹ 12,000", color: "#8fa8bf" },
  { label: "Loan", amount: "₹ 5,500", color: "#c9a35b" },
];

const transactions = [
  { label: "Rent", meta: "Expense · monthly", amount: "- ₹ 18,000", color: "#d98b6a" },
  { label: "Salary", meta: "Income · credit", amount: "+ ₹ 96,000", color: "#9bbf8a" },
  { label: "Card payment", meta: "Transfer · internal", amount: "₹ 12,000", color: "#8fa8bf" },
];

export default function ProjectMockup() {
  const reduced = useReducedMotion();

  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-10 rounded-[40px] bg-[radial-gradient(circle_at_60%_40%,rgba(201,163,91,0.16),transparent_65%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="float-slow absolute -right-3 top-16 z-20 hidden items-center gap-2.5 rounded-2xl border border-gold/25 bg-[#0a0e13]/90 px-3.5 py-2.5 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:flex">
        <ShieldCheck className="h-4 w-4 text-gold-bright" aria-hidden="true" />
        <div>
          <p className="font-display text-lg leading-none text-ink">132</p>
          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">
            Android tests
          </p>
        </div>
      </div>

      <div
        className="float-slow absolute -left-3 bottom-20 z-20 hidden items-center gap-2.5 rounded-2xl border border-gold/20 bg-[#0a0e13]/90 px-3.5 py-2.5 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:flex"
        style={{ animationDelay: "1.8s" }}
      >
        <span className="grid h-7 w-7 place-items-center rounded-full border border-gold/25 font-mono text-[10px] text-gold-bright">
          ₹
        </span>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
            integer paise
          </p>
          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim">
            never a float
          </p>
        </div>
      </div>

      <TiltCard
        max={4}
        className="glass relative z-10 rounded-[28px] p-2 md:p-2.5"
      >
        <div className="overflow-hidden rounded-[21px] border border-white/[0.06] bg-[#0a0c12]">
          <div className="flex h-9 items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-3">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d98b6a]/70" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#c9a35b]/70" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#9bbf8a]/70" />
            </div>
            <div className="mx-auto flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-black/20 px-2.5 py-1">
              <LockKeyhole className="h-2 w-2 text-ink-dim/60" aria-hidden="true" />
              <span className="font-mono text-[11px] tracking-[0.06em] text-ink-dim">
                paisasync / overview
              </span>
            </div>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim/50 sm:block">
              Preview
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[118px_1fr] md:grid-cols-[132px_1fr]">
            <aside className="hidden flex-col border-r border-white/[0.05] bg-white/[0.012] p-3 sm:flex">
              <div className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-md border border-gold/30 bg-gold/10 font-mono text-[11px] text-gold-bright">
                  PS
                </span>
                <span className="text-[10px] font-medium tracking-tight text-ink">
                  PaisaSync
                </span>
              </div>

              <nav className="mt-5 space-y-0.5" aria-label="Preview navigation">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                        item.active
                          ? "border border-gold/15 bg-gold/[0.08] text-gold-bright"
                          : "text-ink-dim"
                      }`}
                    >
                      <Icon className="h-2.5 w-2.5" aria-hidden="true" />
                      <span className="text-[11px] tracking-tight">{item.label}</span>
                    </div>
                  );
                })}
              </nav>

              <div className="mt-auto pt-6">
                <p className="font-mono text-[6.5px] uppercase tracking-[0.16em] text-ink-dim/60">
                  Money in
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-gold/80">
                  integer paise
                </p>
              </div>
            </aside>

            <div className="min-w-0 p-3 sm:p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium tracking-tight text-ink">
                    Overview
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-dim/70">
                    Sample data · interface preview
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.02] px-2 py-1 font-mono text-[6.5px] uppercase tracking-[0.1em] text-ink-dim">
                    <LockKeyhole className="h-2 w-2" aria-hidden="true" />
                    local-first
                  </span>
                  <span className="grid h-5 w-5 place-items-center rounded-full border border-gold/25 bg-gold/10 text-[11px] text-gold-bright">
                    SB
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-[1.35fr_1fr] gap-2">
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.018] p-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">
                    Net position
                  </p>
                  <p className="mt-1.5 font-display text-[clamp(1.35rem,4vw,2.05rem)] leading-none tracking-tight text-ink">
                    ₹ 4,82,650
                    <span className="ml-0.5 font-sans text-[10px] text-ink-dim">.00</span>
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1">
                    <span className="rounded-full border border-sage/20 bg-sage/10 px-1.5 py-0.5 font-mono text-[6.5px] uppercase tracking-[0.1em] text-sage">
                      reconciled
                    </span>
                    <span className="rounded-full border border-white/[0.07] px-1.5 py-0.5 font-mono text-[6.5px] uppercase tracking-[0.1em] text-ink-dim">
                      integer paise
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 300 64"
                    className="mt-2 h-9 w-full overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="ps-spark-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#c9a35b" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#c9a35b" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="ps-spark-line" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#8a662c" />
                        <stop offset="60%" stopColor="#e8c98b" />
                        <stop offset="100%" stopColor="#f0d69a" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M0 52 C 22 48, 30 38, 52 40 S 84 26, 108 30 S 140 42, 164 32 S 196 14, 220 20 S 254 28, 276 14 S 292 8, 300 6 L 300 64 L 0 64 Z"
                      fill="url(#ps-spark-fill)"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: reduced ? 0 : 1.4, delay: 0.5 }}
                    />
                    <motion.path
                      d="M0 52 C 22 48, 30 38, 52 40 S 84 26, 108 30 S 140 42, 164 32 S 196 14, 220 20 S 254 28, 276 14 S 292 8, 300 6"
                      fill="none"
                      stroke="url(#ps-spark-line)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: reduced ? 0 : 1.8, ease: "easeInOut" }}
                    />
                  </svg>
                </div>

                <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.018] p-2.5">
                  <div className="relative h-[58px] w-[58px]">
                    <svg viewBox="0 0 72 72" className="h-full w-full -rotate-90" aria-hidden="true">
                      <circle
                        cx="36"
                        cy="36"
                        r="29"
                        fill="none"
                        stroke="rgba(255,255,255,0.07)"
                        strokeWidth="5"
                      />
                      <motion.circle
                        cx="36"
                        cy="36"
                        r="29"
                        fill="none"
                        stroke="#c9a35b"
                        strokeWidth="5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 0.68 }}
                        viewport={{ once: true }}
                        transition={{ duration: reduced ? 0 : 1.6, delay: 0.35, ease: "easeOut" }}
                      />
                    </svg>
                    <span className="absolute inset-0 grid place-items-center font-mono text-[11px] text-ink">
                      68%
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-[6.5px] uppercase tracking-[0.14em] text-ink-dim">
                    Budget used
                  </p>
                  <span className="mt-1 rounded-full border border-gold/20 bg-gold/[0.06] px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-[0.1em] text-gold/80">
                    on track
                  </span>
                </div>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {categories.map((category) => (
                  <div
                    key={category.label}
                    className="rounded-lg border border-white/[0.05] bg-white/[0.015] px-2 py-1.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-1 w-1 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="font-mono text-[6.5px] uppercase tracking-[0.1em] text-ink-dim">
                        {category.label}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-ink-soft">
                      {category.amount}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-2 overflow-hidden rounded-xl border border-white/[0.06]">
                <div className="flex items-center justify-between border-b border-white/[0.05] bg-white/[0.015] px-2.5 py-1.5">
                  <span className="font-mono text-[6.5px] uppercase tracking-[0.14em] text-ink-dim">
                    Recent activity
                  </span>
                  <span className="font-mono text-[6px] uppercase tracking-[0.12em] text-gold/70">
                    all
                  </span>
                </div>
                {transactions.map((transaction) => (
                  <div
                    key={transaction.label}
                    className="flex items-center justify-between border-b border-white/[0.04] px-2.5 py-1.5 last:border-b-0"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-4 w-4 rounded-full border"
                        style={{
                          borderColor: `${transaction.color}55`,
                          backgroundColor: `${transaction.color}14`,
                        }}
                      />
                      <div>
                        <p className="text-[11px] leading-tight text-ink-soft">
                          {transaction.label}
                        </p>
                        <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-ink-dim/60">
                          {transaction.meta}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-ink-dim">
                      {transaction.amount}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-gold/15 bg-gold/[0.045] px-2.5 py-1.5">
                <div className="flex items-center gap-1.5">
                  <UploadCloud className="h-3 w-3 text-gold" aria-hidden="true" />
                  <span className="text-[11px] text-ink-soft">
                    Bank CSV import
                  </span>
                </div>
                <span className="font-mono text-[6px] uppercase tracking-[0.1em] text-gold/70">
                  duplicate protection on
                </span>
              </div>
            </div>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}