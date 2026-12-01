"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { img } from "@/lib/images";
import { Eyebrow } from "./Ornaments";
import { Reveal } from "./Reveal";

const items = [
  { src: img.herbBowls, title: "ඖෂධ ද්‍රව්‍ය", text: "මුල්, පොතු, ඇට සහ කොළ — සොබාදහමෙන්ම ලැබෙන ඖෂධ." },
  { src: img.turmeric, title: "කහ සහ කුළුබඩු", text: "දිනපතා ආහාරයේත් ඖෂධයේත් කොටසක් වූ දේශීය ද්‍රව්‍ය." },
  { src: img.droniBed, title: "තෙල් ඔරුව (ද්‍රෝණිය)", text: "තෙල් ප්‍රතිකාර සඳහා සාම්ප්‍රදායිකව භාවිත වන ලී ඇඳ." },
  { src: img.apothecary, title: "ඖෂධ සංරක්ෂණය", text: "නිවැරදිව සකසා, ආරක්ෂිතව ගබඩා කළ ඖෂධ." },
  { src: img.freshHerbs, title: "නැවුම් ඖෂධ පැළෑටි", text: "නැවුම් කොළ, අතින් තෝරා, පිරිසිදුව සකසයි." },
  { src: img.whiteLotus, title: "සන්සුන් සිත", text: "නෙළුම් මලක් සේ, නිස්කලංක සිතක් සුවයේ පදනමයි." },
];

export function HerbGallery() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative overflow-hidden bg-night text-leaf">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-6 py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <Eyebrow tone="gold">ඖෂධ උයන</Eyebrow>
            <h2 className="font-display text-[clamp(36px,4vw,54px)] font-extrabold leading-tight">සොබාදහමේ සුව සුවඳ</h2>
          </div>
          <p className="max-w-md text-mist">ස්වභාවධර්මයේ ඖෂධ, පැරණි ක්‍රමවේද සහ නිහඬ පරිසරයක් — සුවය ගොඩනැගෙන්නේ මේ සියල්ල එකතු වූ විටයි.</p>
        </Reveal>

        {/* Desktop: panels widen on hover. Mobile: swipeable row. */}
        <div className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 md:mx-0 md:h-[520px] md:overflow-visible md:px-0 md:pb-0">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <motion.button
                key={it.title}
                type="button"
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                onClick={() => setOpen(i)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                className={`group relative h-[420px] w-[78vw] shrink-0 snap-center overflow-hidden rounded-[28px] text-left transition-[flex-grow] duration-700 ease-[var(--ease-calm)] md:h-full md:w-auto md:min-w-0 md:shrink ${
                  isOpen ? "md:flex-[4_1_0%]" : "md:flex-[1_1_0%]"
                }`}
                aria-label={it.title}
              >
                <Image
                  src={it.src}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width:768px) 50vw, 80vw"
                  className={`object-cover transition duration-[1.4s] ease-[var(--ease-calm)] ${isOpen ? "scale-105" : "scale-110 md:grayscale-[0.5]"}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className={`font-display text-2xl font-extrabold transition md:whitespace-nowrap ${isOpen ? "" : "md:[writing-mode:vertical-rl] md:rotate-180 md:text-xl"}`}>
                    {it.title}
                  </h3>
                  <p className={`mt-2 max-w-sm text-[15px] text-mist transition duration-500 ${isOpen ? "opacity-100 delay-300" : "md:opacity-0"}`}>{it.text}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
