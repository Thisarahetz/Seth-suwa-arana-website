"use client";

import { motion } from "motion/react";
import { site } from "@/lib/site";
import { Divider, PhoneIcon } from "./Ornaments";

const calm = [0.2, 0.8, 0.2, 1] as const;

/** Opening hours written on a scroll that unrolls between two wooden rods. */
export function Visit() {
  return (
    <section id="visit" className="relative overflow-hidden bg-night px-6 py-28">
      <div className="mx-auto mb-12 flex max-w-[1100px] flex-col items-center gap-3 text-center text-leaf">
        <span className="text-[15px] font-bold tracking-[0.06em] text-gold">පස්වන පත · පැමිණෙන්න</span>
        <h2 className="font-display text-[clamp(36px,4vw,54px)] font-extrabold leading-tight">ඔබව පිළිගැනීමට අපි සූදානම්</h2>
        <Divider color="#D9A441" />
      </div>

      <motion.div
        initial="rolled"
        whileInView="open"
        viewport={{ once: true, amount: 0.35 }}
        className="mx-auto flex max-w-[1100px] flex-col"
      >
        <motion.div
          variants={{ rolled: { y: 120 }, open: { y: 0 } }}
          transition={{ duration: 1.2, ease: calm }}
          className="relative z-10 h-[26px] rounded-[14px_14px_4px_4px] bg-[#6B3816] shadow-[inset_0_-4px_0_rgba(0,0,0,0.25),0_6px_12px_rgba(0,0,0,0.4)]"
        >
          <span className="absolute -left-3 top-1/2 h-8 w-5 -translate-y-1/2 rounded-full bg-[#8A4A1E]" />
          <span className="absolute -right-3 top-1/2 h-8 w-5 -translate-y-1/2 rounded-full bg-[#8A4A1E]" />
        </motion.div>

        <motion.div
          variants={{ rolled: { clipPath: "inset(50% 0 50% 0)" }, open: { clipPath: "inset(0% 0 0% 0)" } }}
          transition={{ duration: 1.2, ease: calm }}
          className="ola relative mx-2.5 grid gap-8 px-[clamp(28px,6vw,80px)] py-12 md:grid-cols-3"
        >
          {[
            {
              h: "විවෘත වේලාවන්",
              body: (
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-herb-light" />
                    <span>
                      <b>සතියේ දිනවල</b>
                      <br />
                      සවස 5.00 සිට රාත්‍රී 9.00 දක්වා
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-rust" />
                    <span>
                      <b>ඉරිදා</b>
                      <br />
                      උදේ 9.00 සිට රාත්‍රී 9.00 දක්වා
                    </span>
                  </div>
                </div>
              ),
            },
            {
              h: "අමතන්න",
              body: (
                <div className="flex flex-col gap-1">
                  {site.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="group inline-flex items-center gap-3 font-display text-[32px] font-extrabold text-ink">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-leaf transition group-hover:bg-rust">
                        <PhoneIcon />
                      </span>
                      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                        {p.label}
                      </span>
                    </a>
                  ))}
                </div>
              ),
            },
            {
              h: "ලිපිනය",
              body: (
                <div className="flex flex-col gap-3">
                  <span>
                    [වීදිය සහ අංකය],
                    <br />
                    ගනේමුල්ල, ගම්පහ
                  </span>
                  <a
                    href={site.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-24 items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-brass text-sm font-semibold text-muted transition hover:border-rust hover:bg-paper/50 hover:text-rust"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                    Google සිතියමෙන් බලන්න
                  </a>
                </div>
              ),
            },
          ].map((col, i) => (
            <motion.div
              key={col.h}
              variants={{ rolled: { opacity: 0, y: 16 }, open: { opacity: 1, y: 0 } }}
              transition={{ delay: 0.7 + i * 0.15, duration: 0.7, ease: calm }}
              className="flex flex-col gap-3"
            >
              <h3 className="font-display text-[30px] font-extrabold text-rust">{col.h}</h3>
              {col.body}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={{ rolled: { y: -120 }, open: { y: 0 } }}
          transition={{ duration: 1.2, ease: calm }}
          className="relative z-10 h-[26px] rounded-[4px_4px_14px_14px] bg-[#6B3816] shadow-[inset_0_4px_0_rgba(0,0,0,0.25),0_-6px_12px_rgba(0,0,0,0.3)]"
        >
          <span className="absolute -left-3 top-1/2 h-8 w-5 -translate-y-1/2 rounded-full bg-[#8A4A1E]" />
          <span className="absolute -right-3 top-1/2 h-8 w-5 -translate-y-1/2 rounded-full bg-[#8A4A1E]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
