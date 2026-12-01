import Image from "next/image";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { Eyebrow } from "./Ornaments";
import { Reveal } from "./Reveal";

const articles = [
  {
    tag: "සන්ධි සෞඛ්‍යය",
    title: "ඔස්ටියෝ ආතරයිටිස් පිළිබඳ ඔබ දැනුවත්ද?",
    body: "සන්ධිවල කාටිලේජ ක්ෂය වීමෙන් අස්ථි එකිනෙක ඇතිල්ලීම නිසා වේදනාව, ඉදිමුම සහ චලනයේ අපහසුව ඇති කරන නිදන්ගත තත්ත්වයකි. බොහෝ විට වයස 50 පමණ සිට ආරම්භ වන අතර, කාන්තාවන්ට වැඩියෙන් බලපායි.",
    chips: ["සන්ධි අධිකව භාවිතය", "ජානමය සාධක", "දුර්වල ඉරියව්"],
    image: img.stoneMassage,
  },
  {
    tag: "පාදයේ වේදනාව",
    title: "උදේට නැගිටිනකොට කකුල තියන්න අපහසුද?",
    body: "උදෑසන පළමු පියවර තබන විට විලුඹේ ඇතිවන තියුණු වේදනාව නොසලකා හරින්න එපා. අග්නි කර්ම වැනි ආයුර්වේද ප්‍රතිකාර මගින් සහනය ලබා ගත හැකි ආකාරය ගැන කියවන්න.",
    chips: ["විලුඹේ කැක්කුම", "අග්නි කර්ම"],
    image: img.freshHerbs,
  },
];

export function Knowledge() {
  return (
    <section id="dhanuma" className="bg-ink text-leaf">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <Eyebrow tone="gold">සිව්වන පත · සුව දැනුම</Eyebrow>
            <h2 className="font-display text-[clamp(36px,4vw,54px)] font-extrabold leading-tight">දැනුවත් රෝගියා ඉක්මනින් සුවපත් වේ</h2>
          </div>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 font-bold text-gold">
            Facebook හි සියලු ලිපි
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.15}>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-muted bg-bark transition duration-500 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-[0_24px_50px_rgba(0,0,0,0.35)]"
              >
                <div className="relative aspect-[16/8] overflow-hidden">
                  <Image src={a.image} alt="" fill placeholder="blur" sizes="(min-width:768px) 580px, 100vw" className="object-cover transition duration-[1.2s] ease-[var(--ease-calm)] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-bark to-transparent" />
                  <span className="absolute left-6 top-5 rounded-full bg-night/70 px-3 py-1 text-sm font-bold text-gold backdrop-blur">{a.tag}</span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-8 pt-2">
                  <h3 className="font-display text-[30px] font-extrabold leading-tight">{a.title}</h3>
                  <p className="text-base text-mist">{a.body}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {a.chips.map((c) => (
                      <span key={c} className="rounded-full border border-[#7A5C38] px-3 py-1 text-[13px]">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
