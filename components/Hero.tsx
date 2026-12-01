"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { Divider, Lamp, Leaf } from "./Ornaments";

const slides = [
  { src: img.olaMedical, label: "පුස්කොළ පොතේ ලියැවුණු වෙදකම", pos: "50% 55%" },
  { src: img.herbsHands, label: "අතින් තෝරාගත් ඖෂධ", pos: "50% 40%" },
  { src: img.lampCoconutLeaf, label: "පහනේ එළිය, සිතේ සැනසුම", pos: "60% 50%" },
  { src: img.herbBowls, label: "සොබාදහමේ ඖෂධ ද්‍රව්‍ය", pos: "50% 50%" },
];

const SLIDE_MS = 7000;

// Fixed positions so server and client render the same dust motes.
const motes = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  size: 2 + ((i * 7) % 4),
  dur: 11 + ((i * 5) % 9),
  delay: -((i * 13) % 17),
  dx: `${((i * 23) % 60) - 30}px`,
}));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index]);

  // Scroll parallax: photos sink, the leaf floats up and fades.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // Pointer tilt: the ola leaf turns gently toward the cursor.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotY = useTransform(sx, [-1, 1], [-5, 5]);
  const rotX = useTransform(sy, [-1, 1], [4, -4]);
  const lampL = useTransform(sx, [-1, 1], [-14, 14]);
  const lampR = useTransform(sx, [-1, 1], [14, -14]);

  function onPointerMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  }

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night pt-24 pb-10"
    >
      {/* Photo slideshow with slow Ken Burns zoom */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-20">
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.16 }}
              animate={{ scale: 1.03 }}
              transition={{ duration: SLIDE_MS / 1000 + 2.5, ease: "linear" }}
            >
              <Image
                src={slides[index].src}
                alt=""
                fill
                priority={index === 0}
                placeholder="blur"
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: slides[index].pos }}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Warm candle-lit overlay */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,rgba(30,20,12,0.55),rgba(30,20,12,0.9))]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-night to-transparent" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-night/90 to-transparent" />

      {/* Rising dust motes like lamp-light in the air */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {motes.map((m, i) => (
          <span
            key={i}
            className="mote absolute bottom-0 rounded-full bg-flame"
            style={
              {
                left: m.left,
                width: m.size,
                height: m.size,
                animationDuration: `${m.dur}s`,
                animationDelay: `${m.delay}s`,
                boxShadow: "0 0 8px 2px rgba(242,178,58,0.6)",
                "--dx": m.dx,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Drifting leaves */}
      <Leaf className="drift absolute left-[6%] top-[18%] opacity-60" w={70} />
      <Leaf className="drift d2 absolute right-[9%] top-[14%] opacity-50" w={56} tone="#6E8B3D" vein="#3E5520" />
      <Leaf className="drift d3 absolute bottom-[22%] left-[12%] opacity-40" w={48} tone="#6E8B3D" vein="#3E5520" />
      <Leaf className="drift absolute bottom-[26%] right-[14%] opacity-50" w={64} />

      {/* Lamps flanking the leaf */}
      <motion.div style={{ x: lampL }} className="absolute left-[2.5%] top-1/2 -mt-24 hidden xl:block">
        <Lamp />
      </motion.div>
      <motion.div style={{ x: lampR }} className="absolute right-[2.5%] top-1/2 -mt-24 hidden xl:block">
        <Lamp />
      </motion.div>

      {/* Title written on a long, narrow ola leaf, with the rest on the photo */}
      <motion.div style={{ y: cardY, opacity: fade }} className="relative mx-auto flex w-full max-w-[1120px] flex-1 flex-col items-center justify-center gap-6 px-4 text-center [perspective:1200px]">
        <span className="rise1 inline-flex items-center gap-3 rounded-full border border-gold/40 bg-night/40 px-4 py-1.5 text-sm font-bold tracking-[0.08em] text-gold backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          {site.reg}
        </span>

        <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="relative w-full">
          {/* A second leaf behind, as in a bound puskola bundle */}
          <div className="unfurl ola absolute inset-x-[3%] -bottom-3 top-3 -z-10 rotate-[-1.6deg] rounded-[40px] border-2 border-brass/70 brightness-[0.82] [--r:40px] sm:rounded-[200px] sm:[--r:200px]" />
          <div className="unfurl ola relative flex items-center justify-center rounded-[40px] border-2 border-brass px-10 py-7 shadow-[inset_0_0_60px_rgba(140,98,40,0.45),0_40px_80px_rgba(0,0,0,0.55)] [--r:40px] sm:rounded-[200px] sm:px-[clamp(70px,9vw,120px)] sm:py-9">
            <span className="ola-hole left-[clamp(14px,3.4vw,44px)] hidden sm:block" />
            <span className="ola-hole right-[clamp(14px,3.4vw,44px)] hidden sm:block" />
            <h1 className="ink font-display text-[clamp(42px,6.6vw,96px)] font-extrabold leading-[1.15] text-ink sm:whitespace-nowrap">
              {site.nameSpaced}
            </h1>
          </div>
          {/* Red cord with a brass bead hanging from the leaf hole */}
          <svg className="cord absolute left-[clamp(20px,3.9vw,50px)] top-1/2 mt-1.5 hidden sm:block" width="24" height="190" viewBox="0 0 24 190" aria-hidden="true">
            <path d="M12 0 C 6 60, 18 110, 12 160" stroke="#C0392B" strokeWidth="3" fill="none" />
            <circle cx="12" cy="166" r="8" fill="#D9A441" />
            <path d="M8 172 l-3 16 M12 174 v16 M16 172 l3 16" stroke="#C0392B" strokeWidth="2" />
          </svg>
        </motion.div>

        <Divider className="rise1 mt-2" color="#D9A441" />
        <p className="rise2 max-w-[660px] text-[clamp(17px,1.7vw,21px)] text-leaf [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]">
          පරපුරෙන් ආ දේශීය වෙදකමේ ප්‍රඥාව, උපාධිධාරී ආයුර්වේද වෛද්‍යවරියකගේ සැලකිල්ල සමඟ. ඔබේ වේදනාවේ මූලයටම සුවය.
        </p>
        <div className="rise3 flex flex-wrap justify-center gap-3">
          <a
            href={`tel:${site.phones[0].tel}`}
            className="group relative overflow-hidden rounded-full bg-gold px-7 py-3.5 font-bold text-night shadow-[0_10px_30px_rgba(217,164,65,0.35)] transition hover:-translate-y-0.5"
          >
            <span className="absolute inset-0 -translate-x-full bg-flame transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-0" />
            <span className="relative">වේලාවක් වෙන් කරගන්න</span>
          </a>
          <a
            href="#chikitsa"
            className="rounded-full border-2 border-leaf/70 px-6 py-3 font-bold text-leaf backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-leaf hover:bg-leaf/10"
          >
            චිකිත්සා ගවේෂණය
          </a>
        </div>
      </motion.div>

      {/* Trust badges */}
      <motion.div style={{ opacity: fade }} className="rise3 relative mx-auto mt-12 grid w-full max-w-[1020px] grid-cols-1 gap-3 px-4 sm:grid-cols-3">
        {[
          { t: "උපාධිධාරී වෛද්‍යවරිය", s: "ශ්‍රී ලාංකීය ආයුර්වේද උපාධිය", d: "M22 10L12 5 2 10l10 5 10-5z M6 12v5c3 2 9 2 12 0v-5" },
          { t: "ඖෂධ මෙහිදීම", s: "නිර්දේශිත ඖෂධ මිලදී ගත හැක", d: "M5 19c0-9 6-14 15-14c0 9-5 15-14 15 M5 19l8-8" },
          { t: "ඉරිදා දවස පුරා", s: "උදේ 9.00 සිට රාත්‍රී 9.00 දක්වා", d: "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20 M12 6v6l4 2" },
        ].map((b) => (
          <div key={b.t} className="flex items-center gap-3.5 rounded-2xl border border-leaf/15 bg-night/40 px-5 py-4 text-leaf backdrop-blur-md transition hover:border-gold/50 hover:bg-night/60">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#D9A441" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={b.d} />
            </svg>
            <span className="leading-snug">
              <b className="block">{b.t}</b>
              <span className="text-sm text-sand">{b.s}</span>
            </span>
          </div>
        ))}
      </motion.div>

      {/* Slide caption + selector */}
      <div className="relative mx-auto mt-6 flex w-full max-w-[1020px] flex-wrap items-center justify-between gap-3 px-4 text-sm text-sand">
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {slides[index].label}
          </motion.span>
        </AnimatePresence>
        <div className="flex items-center gap-2" role="group" aria-label="ඡායාරූප">
          {slides.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={s.label}
              aria-current={i === index}
              className="relative h-1 w-10 overflow-hidden rounded-full bg-leaf/20"
            >
              {i === index && (
                <motion.span
                  key={index}
                  className="absolute inset-y-0 left-0 bg-gold"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <a href="#about" className="bob absolute bottom-3 left-1/2 hidden -translate-x-1/2 text-leaf/60 md:block" aria-label="පහළට">
        <svg width="22" height="34" viewBox="0 0 22 34" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="1" y="1" width="20" height="32" rx="10" />
          <path d="M11 8v7" strokeLinecap="round" />
        </svg>
      </a>
    </section>
  );
}
