"use client";

import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { img } from "@/lib/images";
import { Divider, Eyebrow } from "./Ornaments";

const steps: { n: string; title: string; body: string; image: StaticImageData; alt: string; caption: string }[] = [
  {
    n: "01",
    title: "පුස්කොළ පොතේ ලියැවුණු දැනුම",
    body: "රෝග හඳුනා ගැනීම, ඖෂධ වට්ටෝරු සහ ප්‍රතිකාර ක්‍රම, අපේ පැරැන්නෝ පුස්කොළ පත්වල කටුවෙන් ලියා ආරක්ෂා කළහ. ඒ එක් එක් පතක, සියවස් ගණනක අත්දැකීම් රැඳී ඇත.",
    image: img.olaOpen,
    alt: "සිංහල පුස්කොළ වෛද්‍ය පොතක විවෘත පත්",
    caption: "සිංහල පුස්කොළ වෛද්‍ය පොත",
  },
  {
    n: "02",
    title: "පරපුරෙන් පරපුරට",
    body: "දේශීය වෙදකම පවුලෙන් පවුලට, ගුරුවරයාගෙන් ශිෂ්‍යයාට ගලා ආවකි. සෙත්සුව වෙද මැදුර එම පරපුරේ ප්‍රඥාව ගෞරවයෙන් ඉදිරියට ගෙන යයි.",
    image: img.olaCover,
    alt: "පුස්කොළ පොතක සිතුවම් කළ ලී කවරය",
    caption: "පුස්කොළ පොතක සිතුවම් කළ ලෑලි කවරය",
  },
  {
    n: "03",
    title: "පුරාණ රෝහල් සම්ප්‍රදාය",
    body: "පැරණි ලංකාවේ රෝගීන් රැක බලා ගත් රෝහල්වල නටබුන් අදටත් දක්නට ලැබේ. ඖෂධ පැනිවල රෝගීන් ගිල්වා ප්‍රතිකාර කළ ගල් බෙහෙත් ඔරු ඒ සම්ප්‍රදායේ සාක්ෂියි.",
    image: img.ancientHospital,
    alt: "පැරණි ලාංකීය රෝහලක නටබුන් සහ ගල් බෙහෙත් ඔරුව",
    caption: "පැරණි රෝහල් නටබුන් · ගල් බෙහෙත් ඔරුව",
  },
  {
    n: "04",
    title: "අද, ඔබ වෙනුවෙන්",
    body: "ඒ පැරණි දැනුම, ආයුර්වේද වෛද්‍ය උපාධියේ විධිමත් පුහුණුව සමඟ එක් කර, ඔබේ ශරීරයට සහ ජීවන රටාවට ගැළපෙන ප්‍රතිකාරයක් ලෙස අපි සකසමු.",
    image: img.olaMedical,
    alt: "19 වන සියවසේ ශ්‍රී ලාංකීය පුස්කොළ වෛද්‍ය පොතක්",
    caption: "19 වන සියවසේ ලාංකීය වෛද්‍ය පුස්කොළ පොතක්",
  },
];

export function Heritage() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length))));
  });

  return (
    <section id="urumaya" className="relative bg-night text-leaf">
      <div className="mx-auto max-w-[1200px] px-6 pt-28">
        <div className="flex flex-col items-center gap-3 text-center">
          <Eyebrow tone="gold">උරුමය · පුස්කොළ පොත</Eyebrow>
          <h2 className="font-display text-[clamp(36px,4vw,54px)] font-extrabold leading-tight">පුස්කොළයේ සිට ඔබේ සුවය දක්වා</h2>
          <Divider color="#D9A441" />
        </div>
      </div>

      <div ref={ref} className="mx-auto grid max-w-[1200px] gap-10 px-6 pb-28 pt-12 lg:grid-cols-2 lg:gap-16">
        {/* Sticky photo frame (desktop) */}
        <div className="hidden lg:block">
          <div className="sticky top-[14vh] h-[72vh]">
            <div className="relative h-full overflow-hidden rounded-[32px] border border-brass/40 shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08, filter: "sepia(0.6) blur(4px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "sepia(0.15) blur(0px)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <Image src={steps[active].image} alt={steps[active].alt} fill placeholder="blur" sizes="600px" className="object-cover" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent px-6 pb-5 pt-16 text-sm text-sand">
                {steps[active].caption}
              </div>
              {/* Progress string */}
              <div className="absolute right-5 top-5 flex flex-col gap-2">
                {steps.map((s, i) => (
                  <span key={s.n} className={`h-2.5 w-2.5 rounded-full border border-gold transition ${i <= active ? "bg-gold" : "bg-transparent"}`} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Steps written on ola leaves */}
        <div className="flex flex-col gap-10 lg:gap-[28vh] lg:py-[12vh]">
          {steps.map((s, i) => (
            <motion.article
              key={s.n}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              className={`transition-opacity duration-700 ${active === i ? "lg:opacity-100" : "lg:opacity-40"}`}
            >
              <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-3xl lg:hidden">
                <Image src={s.image} alt={s.alt} fill placeholder="blur" sizes="100vw" className="object-cover" />
              </div>
              <div className="ola relative rounded-[48px] border-2 border-brass px-12 py-8 text-ink">
                <span className="ola-hole left-4 !h-3.5 !w-3.5 !-mt-[7px]" />
                <span className="ola-hole right-4 !h-3.5 !w-3.5 !-mt-[7px]" />
                <span className="font-display text-5xl font-extrabold text-rust/80">{s.n}</span>
                <h3 className="mt-1 font-display text-[30px] font-extrabold leading-tight">{s.title}</h3>
                <p className="mt-3 text-[16px] text-[#4A3622]">{s.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
