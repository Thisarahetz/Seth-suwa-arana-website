import Link from "next/link";
import { nav, site } from "@/lib/site";
import { LampMark, PhoneIcon } from "./Ornaments";

export function Footer() {
  return (
    <footer className="bg-deep text-sand">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5 text-leaf">
            <LampMark />
            <span className="font-display text-2xl font-extrabold">{site.name}</span>
          </div>
          <p className="max-w-sm text-[15px]">පරපුරෙන් ආ දේශීය වෙදකමේ ප්‍රඥාව, උපාධිධාරී ආයුර්වේද වෛද්‍යවරියකගේ සැලකිල්ල සමඟ.</p>
          <p className="text-sm text-sand/70">{site.reg}</p>
        </div>
        <nav className="flex flex-col gap-1.5 text-[15px]" aria-label="පාදක මෙනුව">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="w-fit transition hover:translate-x-1 hover:text-gold">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-2 text-[15px]">
          {site.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`} className="inline-flex items-center gap-2 font-bold text-leaf hover:text-gold">
              <PhoneIcon /> {p.label}
            </a>
          ))}
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
            Facebook පිටුව
          </a>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-2 px-6 py-5 text-[13px] text-sand/70">
          <span>© ගම්පහ සෙත්සුව ආයුර්වේද බෙහෙත් ශාලාව · {site.doctor}</span>
          <Link href="/credits" className="hover:text-gold">
            ඡායාරූප ණය (Photo credits)
          </Link>
        </div>
      </div>
    </footer>
  );
}
