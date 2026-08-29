export function Marquee({
  items,
  reverse = false,
  speed = "28s",
  className = "",
}: {
  items: string[];
  reverse?: boolean;
  speed?: string;
  className?: string;
}) {
  const row = [...items, ...items, ...items];
  return (
    <div
      className={`overflow-hidden border-y border-current/10 py-3 ${className}`}
    >
      <div
        className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}
        style={{ animationDuration: speed }}
      >
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-8 flex items-center gap-8 text-[12px] uppercase tracking-[0.36em]"
          >
            {item}
            <span className="text-sunset">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
