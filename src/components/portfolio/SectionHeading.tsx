import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
};

export default function SectionHeading({
  index,
  label,
  title,
  intro,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-4">
        <span className="eyebrow text-gold/70">{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-gold/60 to-transparent" />
        <span className="eyebrow">{label}</span>
      </div>
      <h2 className="display mt-6 text-[clamp(2.5rem,5.4vw,5rem)] text-ink">
        {title}
      </h2>
      {intro ? (
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink-dim md:text-base">
          {intro}
        </p>
      ) : null}
    </div>
  );
}