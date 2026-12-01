import Image from "next/image";
import { img } from "@/lib/images";
import { conditions } from "@/lib/site";
import { Eyebrow } from "./Ornaments";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

export function Conditions() {
  return (
    <section id="roga" className="grain relative isolate overflow-hidden bg-bark text-leaf">
      <Image src={img.coconutLeaf} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-[0.12] mix-blend-luminosity" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-night via-night/80 to-night" />
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 py-28">
        <Reveal className="flex flex-col items-center gap-3 text-center">
          <Eyebrow tone="gold">දෙවන පත · සර්වාංග රෝග</Eyebrow>
          <h2 className="font-display text-[clamp(36px,4vw,54px)] font-extrabold">ප්‍රතිකාර ලබා ගත හැකි රෝග</h2>
        </Reveal>

        <RevealGroup stagger={0.06} className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-x-6 gap-y-5">
          {conditions.map((c, i) => (
            <RevealItem key={c}>
              <div
                className={`ola group relative cursor-default rounded-full px-11 py-4 text-center font-display text-[22px] font-bold text-ink transition duration-500 ease-[var(--ease-calm)] hover:!rotate-0 hover:-translate-y-1.5 hover:shadow-[0_16px_30px_rgba(0,0,0,0.4)] ${
                  i % 2 ? "rotate-[1.2deg]" : "-rotate-[1.4deg]"
                }`}
              >
                <span className="absolute left-4 top-1/2 -mt-[5px] h-2.5 w-2.5 rounded-full bg-night" />
                <span className="absolute right-4 top-1/2 -mt-[5px] h-2.5 w-2.5 rounded-full bg-night opacity-0 transition group-hover:opacity-100" />
                {c}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="flex flex-col items-center gap-4 text-center">
          <p className="text-gold">මෙහිදී ඖෂධද මිලදී ගත හැකිය.</p>
          <p className="max-w-xl text-[15px] text-mist">ඔබේ රෝගය මෙහි සඳහන් නැතත්, අමතා විමසන්න. පළමු පරීක්ෂාවෙන් පසු සුදුසුම ප්‍රතිකාරය වෛද්‍යවරිය නිර්දේශ කරනු ඇත.</p>
        </Reveal>
      </div>
    </section>
  );
}
