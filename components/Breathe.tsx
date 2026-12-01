import Image from "next/image";
import { img } from "@/lib/images";
import { Reveal } from "./Reveal";

/** A quiet pause: a lamp-lit orb that expands and settles at a slow breathing pace. */
export function Breathe() {
  return (
    <section className="grain relative isolate overflow-hidden bg-deep text-leaf" aria-label="මොහොතක් නිහඬව">
      <Image src={img.lampCoconutLeaf} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30 blur-[2px]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(20,13,7,0.3),rgba(20,13,7,0.92)_70%)]" />
      <div className="mx-auto grid max-w-[1100px] items-center gap-12 px-6 py-28 md:grid-cols-2">
        <Reveal className="flex flex-col gap-4">
          <span className="text-[15px] font-bold tracking-[0.06em] text-gold">මොහොතක් නිහඬව</span>
          <h2 className="font-display text-[clamp(34px,4vw,52px)] font-extrabold leading-tight">සුවය ඇරඹෙන්නේ සන්සුන් හුස්මකින්</h2>
          <p className="text-mist">
            ආයුර්වේදයේ සුවය ශරීරයට පමණක් සීමා නොවේ. මොහොතක් නවතින්න. කවය සමඟ හෙමින් හුස්ම ගෙන, හෙමින් පිට කරන්න. මනස සැහැල්ලු වන
            විට, ශරීරයත් සුවයට සූදානම් වේ.
          </p>
        </Reveal>

        <div className="relative mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center" aria-hidden="true">
          <span className="ripple absolute inset-[12%] rounded-full border border-gold/40" />
          <span className="ripple r2 absolute inset-[12%] rounded-full border border-gold/40" />
          <span className="ripple r3 absolute inset-[12%] rounded-full border border-gold/40" />
          <div className="breathe-orb absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_40%_35%,#FFF1C2,#F2B23A_40%,#9C3A12_85%)] opacity-90 shadow-[0_0_80px_20px_rgba(242,178,58,0.35)]" />
          <div className="relative grid place-items-center font-display text-2xl font-extrabold text-ink">
            <span className="breathe-in col-start-1 row-start-1">හුස්ම ගන්න</span>
            <span className="breathe-out col-start-1 row-start-1">හෙමින් පිට කරන්න</span>
          </div>
        </div>
      </div>
    </section>
  );
}
