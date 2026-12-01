"use client";

import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { Eyebrow } from "./Ornaments";
import { Reveal } from "./Reveal";

type Treatment = {
  id: string;
  label: string;
  sub: string;
  title: string;
  photo: StaticImageData;
  photoAlt: string;
  chips: string[];
  intro: string;
  hook?: string;
  steps?: string[];
  benefits?: string[];
  note?: React.ReactNode;
  art: React.ReactNode;
};

const KatiArt = (
  <svg role="img" aria-label="කඨී වස්ති: කොන්ද මත පිටි වළල්ල තුළ උණුසුම් තෙල්" width="100%" viewBox="0 0 320 220">
    <rect x="20" y="150" width="280" height="22" rx="6" fill="#6B4A2E" />
    <path d="M30 150 C 30 112, 60 100, 110 100 H250 C 286 100, 300 120, 298 150 Z" fill="#C98E62" />
    <ellipse cx="44" cy="118" rx="22" ry="18" fill="#B87E54" />
    <ellipse cx="190" cy="104" rx="56" ry="15" fill="#E8D8B0" stroke="#CDB98A" strokeWidth="3" />
    <ellipse className="oil" cx="190" cy="103" rx="42" ry="9" fill="#D69A2B" />
    <ellipse cx="176" cy="100" rx="12" ry="2.5" fill="#F6D27E" opacity=".8" />
    <path className="stm" d="M172 86 c -6 -8 6 -14 0 -22" stroke="#EBD9A8" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path className="stm b" d="M190 84 c -6 -8 6 -14 0 -22" stroke="#EBD9A8" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path className="stm c" d="M208 86 c -6 -8 6 -14 0 -22" stroke="#EBD9A8" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

const ShiroArt = (
  <svg role="img" aria-label="ශිරෝධාරා: නළල මතට ඖෂධීය තෙල් ධාරාවක්" width="100%" viewBox="0 0 320 220">
    <path d="M60 0 V22 M100 0 V22" stroke="#8A6038" strokeWidth="2" />
    <path d="M52 22 H108 C 106 52, 92 62, 80 62 C 68 62, 54 52, 52 22 Z" fill="#B87333" />
    <ellipse cx="80" cy="22" rx="28" ry="5" fill="#8A4A1E" />
    <path className="stream" d="M80 64 V126" stroke="#E8B547" strokeWidth="4" />
    <circle className="drp" cx="80" cy="72" r="3" fill="#F6D27E" />
    <circle className="drp b" cx="80" cy="72" r="3" fill="#F6D27E" />
    <rect x="20" y="168" width="280" height="22" rx="10" fill="#6B4A2E" />
    <ellipse cx="80" cy="146" rx="30" ry="24" fill="#C98E62" />
    <path d="M106 140 H270 C 290 140, 296 160, 280 168 H100 Z" fill="#E8E0CC" />
    <path d="M56 136 C 60 126, 72 122, 82 126" stroke="#2B1D12" strokeWidth="3" fill="none" />
  </svg>
);

const AgniArt = (
  <svg role="img" aria-label="අග්නි කර්ම: විලුඹට යොදන තාප ප්‍රතිකාරය" width="100%" viewBox="0 0 320 220">
    <path d="M60 30 C 56 70, 58 110, 70 140 C 76 160, 70 178, 84 186 H250 C 280 186, 284 166, 262 158 C 220 146, 170 140, 130 120 C 114 110, 112 70, 114 30 Z" fill="#C98E62" />
    <circle className="halo" cx="88" cy="168" r="16" fill="#E07A3A" opacity=".55" />
    <rect x="40" y="110" width="80" height="8" rx="4" fill="#8A8A8A" transform="rotate(-40 80 114)" />
    <path className="hw" d="M44 170 c 4 -6 -4 -10 0 -16" stroke="#F2B23A" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path className="hw b" d="M34 180 c 4 -6 -4 -10 0 -16" stroke="#F2B23A" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path className="hw c" d="M54 186 c 4 -6 -4 -10 0 -16" stroke="#F2B23A" strokeWidth="3" fill="none" strokeLinecap="round" />
    <rect x="20" y="192" width="280" height="10" rx="5" fill="#6B4A2E" />
  </svg>
);

const treatments: Treatment[] = [
  {
    id: "kati",
    label: "කඨී වස්ති",
    sub: "කොන්දේ වේදනාව",
    title: "කඨී වස්ති (Kati Vasti)",
    photo: img.oilsJasmine,
    photoAlt: "උණුසුම් ඖෂධීය තෙල් බෝතල්",
    chips: ["විනාඩි 30 සිට 45", "උණුසුම් ඖෂධීය තෙල්"],
    intro: "\"කඨී\" යනු කොන්දේ පහළ ප්‍රදේශයයි. \"වස්ති\" යනු රඳවා තබා ගැනීමයි. කොන්දේ පහළ ප්‍රදේශයේ වේදනා සහ ආබාධ සඳහා සිදු කරන සුවිශේෂී ආයුර්වේද ප්‍රතිකාරයකි.",
    steps: [
      "උඳු පිටියෙන් වේදනාව ඇති තැන වටා වළල්ලක් සකසයි.",
      "ඒ මැදට රත් කළ ඖෂධීය තෙල් වත් කරයි.",
      "තෙල් නිවෙන විට උණුසුම් තෙල් මාරු කරමින් රඳවා තබයි.",
    ],
    benefits: [
      "නිදන්ගත කොන්දේ වේදනාව සමනය",
      "සයිටිකා වැනි ස්නායු වේදනා අඩු කරයි",
      "තද ගතිය දුරු කර නම්‍යශීලී බව වැඩි කරයි",
      "රුධිර සංසරණය ක්‍රමවත් කරයි",
    ],
    note: (
      <>
        <b className="text-ink">ප්‍රතිකාර කරන තත්ත්වයන්:</b> Lumbago, Slipped Disc, Spondylosis, මාංශ පේශි ඇදීම් සහ තද ගතිය.
      </>
    ),
    art: KatiArt,
  },
  {
    id: "shiro",
    label: "ශිරෝධාරා",
    sub: "මනස සහ නින්ද",
    title: "ශිරෝධාරා (Shirodhara)",
    photo: img.dharaVessel,
    photoAlt: "ශිරෝධාරා සඳහා එල්ලා ඇති පිත්තල ධාරා පාත්‍රය",
    chips: ["විනාඩි 30 සිට 60", "තෛල · ක්ෂීර · තක්‍ර · ක්වාත ධාරා"],
    intro: "නළල මැදට ඖෂධීය තෙල් හෝ වෙනත් දියර ධාරාවක් ලෙස වත් කරමින් සිදු කරන පැරණි හා ප්‍රබල පංචකර්ම ප්‍රතිකාරයකි. මනස සන්සුන් කර ස්නායු පද්ධතියේ ක්‍රියාකාරිත්වය විධිමත් කරයි.",
    steps: [
      "රෝගියා විශේෂිත ඇඳක (දෝණියක) දිගා කරවයි.",
      "ඉහළ බඳුනකින් නියමිත වේගයකින් දියරය නළලට වත් කරයි.",
      "ධාරාව එහා මෙහා ගෙන යන අතර බොහෝ විට අභ්‍යංග සමඟ සිදු කරයි.",
    ],
    benefits: [
      "ආතතිය සහ කාංසාව අවම කරයි",
      "සුවදායක නින්දකට උපකාරී වේ",
      "නිදන්ගත හිසරදය සහ ඉරුවාරදය පාලනය",
      "මතක ශක්තිය සහ අවධානය වර්ධනය",
    ],
    art: ShiroArt,
  },
  {
    id: "agni",
    label: "අග්නි කර්ම",
    sub: "විලුඹේ කැක්කුම",
    title: "අග්නි කර්ම (Agni Karma)",
    photo: img.candles,
    photoAlt: "අඳුරේ දැල්වෙන ඉටිපහන් සහ මල්",
    chips: ["විලුඹේ කැක්කුම", "වෛද්‍ය අධීක්ෂණය යටතේ"],
    hook: "උදේට නැගිටිනකොට කකුල බිම තියන්න අපහසුද?",
    intro: "විලුඹේ කැක්කුම වැනි දිගුකාලීන වේදනා සඳහා, වේදනාව පවතින ස්ථානයට වෛද්‍යවරියගේ අධීක්ෂණය යටතේ විශේෂිත ක්‍රමයකට තාපය යොදන සාම්ප්‍රදායික ආයුර්වේද ප්‍රතිකාරයකි.",
    note: "ඔබගේ තත්ත්වයට මෙම ප්‍රතිකාරය ගැළපේදැයි දැන ගැනීමට, පළමුව වෛද්‍ය පරීක්ෂාවක් සඳහා පැමිණෙන්න.",
    art: AgniArt,
  },
];

const calm = [0.2, 0.8, 0.2, 1] as const;

export function Treatments() {
  const [picked, setPicked] = useState(treatments[0].id);
  const t = treatments.find((x) => x.id === picked)!;

  return (
    <section id="chikitsa" className="ola-lines relative overflow-hidden bg-cream">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-28">
        <Reveal className="flex flex-col items-center gap-3 text-center">
          <Eyebrow>තෙවන පත · පංචකර්ම සහ විශේෂ චිකිත්සා</Eyebrow>
          <h2 className="font-display text-[clamp(36px,4vw,54px)] font-extrabold leading-tight">ඔබේ වේදනාවට ගැළපෙන චිකිත්සාව</h2>
          <p className="text-muted">චිකිත්සාවක් තෝරා, එය සිදු කරන ආකාරය සහ ප්‍රතිලාභ බලන්න.</p>
        </Reveal>

        <div role="tablist" aria-label="චිකිත්සා" className="flex flex-wrap justify-center gap-3">
          {treatments.map((x) => {
            const active = x.id === picked;
            return (
              <button
                key={x.id}
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={active}
                aria-controls="chikitsa-panel"
                onClick={() => setPicked(x.id)}
                className={`relative flex min-h-14 flex-col items-center rounded-full border-2 px-8 py-2.5 leading-snug transition-colors duration-300 ${
                  active ? "border-rust text-paper" : "border-brass text-ink hover:border-rust hover:bg-paper/60"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute -inset-[2px] -z-0 rounded-full bg-rust shadow-[0_10px_24px_rgba(156,58,18,0.3)]"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                )}
                <span className="relative font-display text-[22px] font-extrabold">{x.label}</span>
                <span className={`relative text-[13px] ${active ? "" : "text-muted"}`}>{x.sub}</span>
              </button>
            );
          })}
        </div>

        <div id="chikitsa-panel" role="tabpanel" aria-labelledby={`tab-${t.id}`} className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
              transition={{ duration: 0.55, ease: calm }}
              className="grid gap-10 rounded-[40px] border-2 border-brass bg-paper p-[clamp(20px,4vw,48px)] shadow-[0_24px_48px_rgba(43,29,18,0.15)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            >
              <div className="flex flex-col gap-4">
                <div className="relative aspect-[4/3.4] overflow-hidden rounded-[28px]">
                  <motion.div
                    className="absolute inset-0"
                    initial={{ scale: 1.15 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.6, ease: calm }}
                  >
                    <Image src={t.photo} alt={t.photoAlt} fill placeholder="blur" sizes="(min-width:1024px) 480px, 90vw" className="object-cover" />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.7, ease: calm }}
                    className="absolute bottom-4 right-4 w-[46%] rounded-2xl border border-leaf/20 bg-night/85 p-2.5 shadow-xl backdrop-blur"
                  >
                    {t.art}
                  </motion.div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {t.chips.map((c) => (
                    <span key={c} className="rounded-full bg-leaf px-4 py-1.5 text-sm font-semibold">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex min-w-0 flex-col gap-4">
                <h3 className="font-display text-[clamp(30px,3.4vw,42px)] font-extrabold leading-tight text-rust">{t.title}</h3>
                {t.hook && <p className="font-display text-xl font-bold">{t.hook}</p>}
                <p>{t.intro}</p>
                {(t.steps || t.benefits) && (
                  <div className="grid gap-6 sm:grid-cols-2">
                    {t.steps && (
                      <div className="flex flex-col gap-2">
                        <b className="text-lg">සිදු කරන ආකාරය</b>
                        <ol className="flex flex-col gap-2 text-[15px]">
                          {t.steps.map((s, i) => (
                            <motion.li
                              key={s}
                              initial={{ opacity: 0, x: -12 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.25 + i * 0.1 }}
                              className="flex gap-3"
                            >
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rust text-xs font-bold text-paper">{i + 1}</span>
                              <span>{s}</span>
                            </motion.li>
                          ))}
                        </ol>
                      </div>
                    )}
                    {t.benefits && (
                      <div className="flex flex-col gap-2">
                        <b className="text-lg">ප්‍රධාන ප්‍රතිලාභ</b>
                        <ul className="flex flex-col gap-2 text-[15px]">
                          {t.benefits.map((b, i) => (
                            <motion.li
                              key={b}
                              initial={{ opacity: 0, x: -12 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.35 + i * 0.1 }}
                              className="flex gap-3"
                            >
                              <svg className="mt-1 shrink-0" width="16" height="16" viewBox="0 0 50 32" aria-hidden="true">
                                <path d="M0 16 C 10 0, 40 0, 50 16 C 40 32, 10 32, 0 16 Z" fill="#6E8B3D" />
                              </svg>
                              <span>{b}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
                {t.note && <p className="text-[15px] text-muted">{t.note}</p>}
                <a
                  href={`tel:${site.phones[0].tel}`}
                  className="mt-2 self-start rounded-full bg-ink px-6 py-3 font-bold text-leaf transition hover:-translate-y-0.5 hover:bg-rust"
                >
                  {site.phones[0].label} අමතන්න
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
