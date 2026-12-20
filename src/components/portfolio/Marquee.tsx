type MarqueeProps = {
  items: readonly string[];
  reverse?: boolean;
  className?: string;
};

export default function Marquee({
  items,
  reverse = false,
  className = "",
}: MarqueeProps) {
  const row = [...items, ...items];

  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-6 pr-6 md:gap-9 md:pr-9"
          >
            <span className="font-display text-[clamp(1.35rem,2.6vw,2.1rem)] font-light tracking-tight text-ink/75">
              {item}
            </span>
            <span className="h-1 w-1 rotate-45 bg-gold/55" />
          </span>
        ))}
      </div>
    </div>
  );
}