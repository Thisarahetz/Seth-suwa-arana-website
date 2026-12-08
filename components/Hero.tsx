"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { PhoneIcon } from "./Ornaments";

const plates = [
  {
    id: "01",
    src: img.olaOpen,
    alt: "පැරණි සිංහල වෛද්‍ය පුස්කොළ අත්පිටපත",
    title: "පුස්කොළ පොතේ ලියැවුණු වෙදකම",
    detail: "සියවස් ගණනක් පැරණි හෙළ වෛද්‍ය සම්ප්‍රදාය",
    pos: "50% 48%",
  },
  {
    id: "02",
    src: img.lampCoconutLeaf,
    alt: "ගොක්කොළ මත දැල්වෙන සාම්ප්‍රදායික පහන",
    title: "පහනේ එළිය, සිතේ සැනසුම",
    detail: "සාම්ප්‍රදායික සුව සත්කාරයේ සන්සුන් වටපිටාව",
    pos: "66% 52%",
  },
  {
    id: "03",
    src: img.herbsHands,
    alt: "දේශීය ඖෂධ චූර්ණ අතින් තෝරා සැකසීම",
    title: "අතින් තෝරාගත් ඖෂධ",
    detail: "පිරිසිදු දේශීය ඖෂධ ද්‍රව්‍ය සැකසීම",
    pos: "42% 45%",
  },
  {
    id: "04",
    src: img.oilsJasmine,
    alt: "ඖෂධීය තෙල් බඳුන් සහ සුදු පිච්ච මල්",
    title: "ඖෂධීය තෙල් හා සුවඳ",
    detail: "ශිරෝධාරා හා අභ්‍යංග චිකිත්සා සඳහා සැකසූ තෙල්",
    pos: "36% 52%",
  },
] as const;

const pillars = [
  {
    num: "01",
    title: "උපාධිධාරී වෛද්‍යවරිය",
    desc: "ශ්‍රී ලාංකීය ආයුර්වේද උපාධිය",
  },
  {
    num: "02",
    title: "ඖෂධ මෙහිදීම",
    desc: "නිර්දේශිත ඖෂධ මිලදී ගත හැක",
  },
  {
    num: "03",
    title: "ඉරිදා දවස පුරා විවෘතයි",
    desc: "සතියේ සවස 5–9 · ඉරිදා උදේ 9–9",
  },
] as const;

const PLATE_MS = 7500;
const calm = [0.22, 1, 0.36, 1] as const;

function FolioMark() {
  return (
    <svg
      width="34"
      height="14"
      viewBox="0 0 34 14"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-gold"
    >
      <path d="M0 7h10M24 7h10" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <path
        d="M17 1.5L21.5 7L17 12.5L12.5 7L17 1.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="17" cy="7" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % plates.length), PLATE_MS);
    return () => clearTimeout(t);
  }, [index, paused]);

  const current = plates[index];

  function step(delta: number) {
    setIndex((i) => (i + delta + plates.length) % plates.length);
  }

  return (
    <section
      id="top"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-paper"
    >
      {/* Subtle solid tonal recess on the right half for desktop visual depth without gradients/glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[43%] border-l border-brass/15 bg-deep/55 lg:block"
      />

      <div className="mx-auto flex w-full max-w-[1260px] flex-1 flex-col justify-between px-5 pt-22 pb-8 sm:px-8 lg:pt-24 lg:pb-8">
        {/* Top architectural ledger bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: calm }}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 border-y border-brass/20 py-2 text-[13px] tracking-[0.04em] text-sand"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 font-semibold text-leaf">
              <span className="h-1.5 w-1.5 bg-rust" aria-hidden="true" />
              {site.reg}
            </span>
            <span className="hidden h-3 w-px bg-brass/30 sm:inline-block" aria-hidden="true" />
            <span className="hidden text-sand/85 sm:inline">{site.tagline}</span>
          </div>
          <span className="font-display text-[15px] tracking-[0.05em] text-gold/90">
            ආරෝග්‍යා පරමා ලාභා
          </span>
        </motion.div>

        {/* Main asymmetrical editorial composition */}
        <div className="grid flex-1 items-center gap-9 py-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12 lg:py-6 xl:gap-16">
          {/* Left column: Sculptural typography & purposeful CTAs */}
          <div className="flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: calm }}
              className="mb-4 flex items-center gap-3 text-[13px] font-semibold tracking-[0.1em] text-gold"
            >
              <span className="h-px w-9 bg-gold/70" aria-hidden="true" />
              <span>පරපුරෙන් ආ දේශීය හෙළ වෙදකම</span>
            </motion.div>

            {/* Asymmetrical two-register headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: calm }}
              className="w-full font-display font-extrabold text-paper"
            >
              <span className="block text-[clamp(50px,6.8vw,96px)] leading-[1.06] tracking-[-0.015em]">
                සෙත්සුව
              </span>
              <span className="mt-1 flex items-center gap-4 text-[clamp(42px,5.6vw,80px)] leading-[1.1] tracking-[-0.01em] text-leaf sm:mt-1 sm:pl-10 xl:pl-16">
                <FolioMark />
                <span>වෙද මැදුර</span>
              </span>
            </motion.h1>

            {/* Editorial thesis with left architectural accent rule */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: calm }}
              className="mt-6 max-w-[530px] border-l-2 border-rust pl-5"
            >
              <p className="text-[clamp(16px,1.3vw,18.5px)] leading-[1.7] text-leaf/90">
                පරපුරෙන් ආ දේශීය වෙදකමේ ප්‍රඥාව, උපාධිධාරී ආයුර්වේද වෛද්‍යවරියකගේ සැලකිල්ල සමඟ.
              </p>
              <p className="mt-1 text-[clamp(17px,1.4vw,19.5px)] font-semibold text-paper">
                ඔබේ වේදනාවේ මූලයටම සුවය.
              </p>
            </motion.div>

            {/* High-contrast CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: calm }}
              className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5"
            >
              <a
                href={`tel:${site.phones[0].tel}`}
                className="group inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-[4px] bg-gold px-7 py-3.5 text-[16px] font-bold text-night transition-colors duration-300 hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
              >
                <PhoneIcon className="shrink-0 transition-transform duration-300 group-hover:-rotate-12" />
                <span>වේලාවක් වෙන් කරගන්න</span>
              </a>

              <a
                href="#chikitsa"
                className="group inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-[4px] border border-brass/55 px-6 py-3.5 text-[16px] font-semibold text-paper transition-colors duration-300 hover:border-gold hover:bg-brass/10 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
              >
                <span>චිකිත්සා ගවේෂණය</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
            </motion.div>

            {/* Quiet physician signature line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42, ease: calm }}
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-sand"
            >
              <span className="font-semibold text-leaf">{site.doctor}</span>
              <span aria-hidden="true" className="text-brass/60">
                ·
              </span>
              <span>රජයේ මධ්‍යම බෙහෙත්ශාලාව, මහර</span>
            </motion.div>
          </div>

          {/* Right column: Curated authentic photography monograph plate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: calm }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            className="relative mx-auto w-full max-w-[460px] lg:ml-auto lg:mr-0"
          >
            {/* Outer architectural plate frame with brass corner ticks */}
            <div className="relative border border-brass/30 bg-deep p-2.5 sm:p-3">
              {/* Four subtle print-registration corner ticks */}
              <span aria-hidden="true" className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2 border-gold" />
              <span aria-hidden="true" className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t-2 border-r-2 border-gold" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-gold" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-gold" />

              {/* Unobstructed full-tonal photograph */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-night sm:aspect-[16/11] lg:aspect-[1/1.02]">
                <AnimatePresence initial={false} mode="sync">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, scale: 1.035 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: calm }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.src}
                      alt={current.alt}
                      fill
                      preload={index === 0}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 440px, (min-width: 640px) 460px, 100vw"
                      className="object-cover"
                      style={{ objectPosition: current.pos }}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Crisp top-left archival plate folio stamp */}
                <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 border border-brass/40 bg-deep/90 px-2.5 py-1 text-[12px] text-gold">
                  <span className="font-sans font-semibold">පත</span>
                  <span className="font-mono text-[11px] tracking-[0.12em] tabular-nums">
                    {current.id} / 0{plates.length}
                  </span>
                </div>
              </div>

              {/* Attached monograph placard & manual plate controls */}
              <div className="mt-2.5 border-t border-brass/20 pt-2.5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-h-[44px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={current.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.35, ease: calm }}
                      >
                        <p className="text-[15px] font-semibold leading-snug text-paper">
                          {current.title}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-snug text-sand/85">
                          {current.detail}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5" role="group" aria-label="ඡායාරූප මාරු කරන්න">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="පෙර ඡායාරූපය"
                      className="flex h-8 w-8 items-center justify-center border border-brass/35 text-leaf transition-colors hover:border-gold hover:bg-brass/10 hover:text-gold"
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M10 3.5L5.5 8L10 12.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="ඊළඟ ඡායාරූපය"
                      className="flex h-8 w-8 items-center justify-center border border-brass/35 text-leaf transition-colors hover:border-gold hover:bg-brass/10 hover:text-gold"
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M6 3.5L10.5 8L6 12.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Hairline plate progress selector */}
                <div className="mt-2.5 grid grid-cols-4 gap-2" role="tablist" aria-label="ඡායාරූප තේරීම">
                  {plates.map((plate, i) => {
                    const active = i === index;
                    return (
                      <button
                        key={plate.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={plate.title}
                        onClick={() => setIndex(i)}
                        className="group relative py-1.5 text-left"
                      >
                        <span className="relative block h-[2px] w-full overflow-hidden bg-brass/25">
                          {active && (
                            <motion.span
                              key={`${current.id}-${paused ? "p" : "r"}`}
                              className="absolute inset-y-0 left-0 bg-gold"
                              initial={{ width: paused ? "100%" : "0%" }}
                              animate={{ width: "100%" }}
                              transition={paused ? { duration: 0 } : { duration: PLATE_MS / 1000, ease: "linear" }}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom architectural trust & hours ledger (no floating glass cards) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: calm }}
          className="grid grid-cols-1 gap-4 border-t border-brass/20 pt-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-brass/20"
        >
          {pillars.map((item, i) => (
            <div
              key={item.num}
              className={`flex items-baseline gap-3.5 ${
                i === 0 ? "sm:pr-6" : i === 1 ? "sm:px-6" : "sm:pl-6"
              }`}
            >
              <span className="font-mono text-xs font-semibold tracking-[0.12em] text-gold">
                {item.num}
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-bold leading-snug text-paper">{item.title}</p>
                <p className="mt-0.5 text-[13.5px] leading-snug text-sand/85">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
