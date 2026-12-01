import { conditions } from "@/lib/site";

export function Marquee() {
  const row = conditions.flatMap((c) => [c, "◆"]);
  return (
    <div className="marquee-wrap relative overflow-hidden whitespace-nowrap bg-rust py-3.5 font-display text-[22px] font-bold text-paper" aria-hidden="true">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-rust to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-rust to-transparent" />
      <div className="marquee inline-flex gap-10 pr-10">
        {[...row, ...row].map((t, i) => (
          <span key={i} className={t === "◆" ? "text-gold" : ""}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
