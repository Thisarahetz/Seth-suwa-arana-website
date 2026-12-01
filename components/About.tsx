"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { Eyebrow, Leaf } from "./Ornaments";
import { Reveal } from "./Reveal";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yBig = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const ySmall = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const rot = useTransform(scrollYProgress, [0, 1], [-6, 4]);

  return (
    <section id="about" className="ola-lines relative overflow-hidden bg-cream">
      <Leaf className="drift d2 absolute right-[4%] top-16 opacity-30" w={90} tone="#6E8B3D" vein="#3E5520" />
      <div ref={ref} className="mx-auto grid max-w-[1200px] items-center gap-16 px-6 py-28 lg:grid-cols-[1fr_1.1fr]">
        {/* Photo collage */}
        <div className="relative mx-auto h-[520px] w-full max-w-[500px]">
          <motion.div style={{ y: yBig }} className="absolute inset-y-0 left-0 w-[78%] overflow-hidden rounded-t-[220px] rounded-b-[28px] border-[6px] border-paper shadow-[0_30px_60px_rgba(43,29,18,0.3)]">
            <Image src={img.herbsHands} alt="ඖෂධ ද්‍රව්‍ය මිශ්‍ර කරන අත්" fill placeholder="blur" sizes="(min-width:1024px) 400px, 80vw" className="object-cover transition-transform duration-[2s] ease-[var(--ease-calm)] hover:scale-105" />
          </motion.div>
          <motion.div style={{ y: ySmall, rotate: rot }} className="absolute bottom-6 right-0 w-[52%] overflow-hidden rounded-[24px] border-[6px] border-paper shadow-[0_24px_50px_rgba(43,29,18,0.35)]">
            <div className="relative aspect-[4/3]">
              <Image src={img.oilsJasmine} alt="ඖෂධීය තෙල් සහ පිච්ච මල්" fill placeholder="blur" sizes="260px" className="object-cover" />
            </div>
          </motion.div>
          {/* Wax seal badge */}
          <motion.div
            initial={{ scale: 0, rotate: -40 }}
            whileInView={{ scale: 1, rotate: -8 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 140, damping: 12, delay: 0.4 }}
            className="absolute right-[18%] top-6 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-rust text-center font-display leading-tight text-paper shadow-[0_10px_24px_rgba(110,39,10,0.45),inset_0_0_0_4px_rgba(246,231,193,0.25)]"
          >
            <span className="text-[13px]">ලියාපදිංචි</span>
            <span className="text-2xl font-extrabold">10511</span>
            <span className="text-[13px]">වෙද මැදුර</span>
          </motion.div>
        </div>

        <div className="flex flex-col gap-5">
          <Reveal>
            <Eyebrow>පළමු පත · අප ගැන</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-[clamp(36px,4vw,54px)] font-extrabold leading-[1.15]">ශරීරයටත් මනසටත් සමබර සුවයක්</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p>
              ගම්පහ, ගනේමුල්ල ප්‍රදේශයේ පිහිටි සෙත්සුව ආයුර්වේද වෙද මැදුර, වාත රෝග, සන්ධි වේදනා, චර්ම රෝග සහ නිදන්ගත රෝග සඳහා
              සාම්ප්‍රදායික ආයුර්වේද ප්‍රතිකාර සපයන ලියාපදිංචි මධ්‍යස්ථානයකි. රෝගයේ මූලය හඳුනාගෙන, ඔබට ම ගැළපෙන ප්‍රතිකාර ක්‍රමයක්
              සැලසුම් කිරීම අපගේ පිළිවෙතයි.
            </p>
          </Reveal>

          <Reveal delay={0.3} className="grid grid-cols-3 gap-3 py-2">
            {[
              { k: "මූලය", v: "රෝග මූලය හඳුනා ගැනීම" },
              { k: "සමබරතාව", v: "වාත · පිත · සෙම" },
              { k: "සැලකිල්ල", v: "පුද්ගලික ප්‍රතිකාර" },
            ].map((x) => (
              <div key={x.k} className="rounded-2xl border border-brass/40 bg-paper/60 p-4 text-center transition hover:-translate-y-1 hover:border-brass hover:bg-paper">
                <div className="font-display text-2xl font-extrabold text-rust">{x.k}</div>
                <div className="text-sm leading-snug text-muted">{x.v}</div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.4}>
            <div className="ola relative flex flex-wrap items-center gap-5 rounded-[120px] border-2 border-brass px-16 py-6 shadow-[inset_0_0_36px_rgba(140,98,40,0.35),0_14px_30px_rgba(43,29,18,0.18)] transition duration-500 hover:-translate-y-1.5">
              <span className="absolute left-6 top-1/2 -mt-[7px] h-3.5 w-3.5 rounded-full border-2 border-brass bg-cream" />
              <span className="absolute right-6 top-1/2 -mt-[7px] h-3.5 w-3.5 rounded-full border-2 border-brass bg-cream" />
              <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-full border-[3px] border-rust bg-[#E2C98A] p-1.5 text-center text-[11px] leading-tight text-muted">
                [වෛද්‍යවරියගේ ඡායාරූපය]
              </div>
              <div className="flex min-w-0 flex-[1_1_220px] flex-col leading-normal">
                <span className="font-display text-2xl font-extrabold">{site.doctor}</span>
                <span className="text-[15px] text-muted">ආයුර්වේද වෛද්‍ය උපාධිධාරී · රජයේ මධ්‍යම බෙහෙත්ශාලාව, මහර</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
