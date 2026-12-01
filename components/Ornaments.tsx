// Small decorative SVGs shared across sections (server-safe, CSS-animated).

export function Lamp({ className = "", size = 120 }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size * 1.5} viewBox="0 0 120 160" aria-hidden="true">
      <circle className="halo" cx="60" cy="46" r="42" fill="#F2B23A" opacity=".25" />
      <path className="flame" d="M60 16 C 74 38, 76 56, 60 70 C 44 56, 46 38, 60 16 Z" fill="#F2B23A" />
      <path className="flame" d="M60 38 C 66 48, 66 58, 60 66 C 54 58, 54 48, 60 38 Z" fill="#FFF1C2" />
      <path d="M26 74 Q60 104 94 74 Z" fill="#C9772F" />
      <ellipse cx="60" cy="74" rx="34" ry="6" fill="#8A4A1E" />
      <path d="M52 100 h16 l6 36 h-28 z" fill="#8A4A1E" />
      <ellipse cx="60" cy="140" rx="32" ry="8" fill="#6B3816" />
    </svg>
  );
}

export function LampMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="34" height="40" viewBox="0 0 120 160" aria-hidden="true">
      <path className="flame" d="M60 20 C 72 40, 74 56, 60 70 C 46 56, 48 40, 60 20 Z" fill="#F2B23A" />
      <path d="M28 74 Q60 102 92 74 Z" fill="#C9772F" />
      <ellipse cx="60" cy="74" rx="32" ry="6" fill="#8A4A1E" />
      <path d="M52 98 h16 l6 38 h-28 z" fill="#8A4A1E" />
      <ellipse cx="60" cy="140" rx="30" ry="7" fill="#6B3816" />
    </svg>
  );
}

export function Leaf({
  className = "",
  style,
  w = 60,
  tone = "#4F6B2C",
  vein = "#2F4418",
}: {
  className?: string;
  style?: React.CSSProperties;
  w?: number;
  tone?: string;
  vein?: string;
}) {
  return (
    <svg className={className} style={style} width={w} height={w * 0.64} viewBox="0 0 50 32" aria-hidden="true">
      <path d="M0 16 C 10 0, 40 0, 50 16 C 40 32, 10 32, 0 16 Z" fill={tone} />
      <path d="M2 16 H48 M14 16 l6 -6 M24 16 l6 -7 M34 16 l5 -5 M14 16 l6 6 M24 16 l6 7 M34 16 l5 5" stroke={vein} strokeWidth="1.2" fill="none" />
    </svg>
  );
}

/** A hand-drawn Kandyan-style divider: a lotus between two scrolling vines. */
export function Divider({ className = "", color = "#B8924F" }: { className?: string; color?: string }) {
  return (
    <svg className={className} width="220" height="28" viewBox="0 0 220 28" aria-hidden="true">
      <path d="M4 14 C 30 2, 50 26, 80 14" stroke={color} strokeWidth="1.5" fill="none" />
      <path d="M216 14 C 190 2, 170 26, 140 14" stroke={color} strokeWidth="1.5" fill="none" />
      <path d="M110 3 C 116 10, 116 18, 110 25 C 104 18, 104 10, 110 3 Z" fill={color} />
      <path d="M110 25 C 98 22, 92 14, 92 8 C 100 10, 106 16, 110 25 Z" fill={color} opacity=".7" />
      <path d="M110 25 C 122 22, 128 14, 128 8 C 120 10, 114 16, 110 25 Z" fill={color} opacity=".7" />
      <circle cx="86" cy="14" r="2.5" fill={color} />
      <circle cx="134" cy="14" r="2.5" fill={color} />
    </svg>
  );
}

export function Eyebrow({ children, tone = "rust" }: { children: React.ReactNode; tone?: "rust" | "gold" }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[15px] font-bold tracking-[0.06em] ${
        tone === "gold" ? "text-gold" : "text-rust"
      }`}
    >
      <span className="h-px w-8 bg-current opacity-60" />
      {children}
      <span className="h-px w-8 bg-current opacity-60" />
    </span>
  );
}

export function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}
