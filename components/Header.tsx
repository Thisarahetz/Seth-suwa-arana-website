"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { LampMark, PhoneIcon } from "./Ornaments";

export function Header() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));

  // Highlight the nav link of the section in view.
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background,box-shadow,backdrop-filter] duration-500 ${
        solid || open ? "bg-night/90 shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-rust via-gold to-flame" />
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-3 md:px-6">
        <a href="#top" className="flex items-center gap-2.5 text-leaf no-underline">
          <LampMark />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[22px] font-extrabold md:text-2xl">{site.name}</span>
            <span className="text-xs text-sand">{site.tagline}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="ප්‍රධාන මෙනුව">
          {nav.map((n) => {
            const isActive = active === n.href.slice(1);
            return (
              <a
                key={n.href}
                href={n.href}
                className={`relative rounded-full px-3.5 py-1.5 text-[15px] font-medium transition-colors ${
                  isActive ? "text-night" : "text-leaf hover:text-gold"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-leaf"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {n.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phones[0].tel}`}
            className="hidden items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[15px] font-bold text-night transition hover:-translate-y-0.5 hover:bg-flame sm:flex"
          >
            <PhoneIcon />
            {site.phones[0].label}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-leaf/30 text-leaf lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "මෙනුව වසන්න" : "මෙනුව විවෘත කරන්න"}
          >
            <span className={`absolute h-0.5 w-5 bg-current transition ${open ? "rotate-45" : "-translate-y-1.5"}`} />
            <span className={`absolute h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
            <span className={`absolute h-0.5 w-5 bg-current transition ${open ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="ජංගම මෙනුව"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100svh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden bg-night lg:hidden"
          >
            <ul className="flex flex-col gap-2 px-6 pt-6">
              {nav.map((n, i) => (
                <motion.li
                  key={n.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="ola relative block rounded-full px-12 py-3 text-center font-display text-2xl font-bold text-ink"
                  >
                    <span className="ola-hole left-4 !h-3 !w-3 !-mt-1.5" />
                    {n.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-4">
                <a href={`tel:${site.phones[0].tel}`} className="flex items-center justify-center gap-2 rounded-full bg-gold py-3.5 font-bold text-night">
                  <PhoneIcon /> {site.phones[0].label} අමතන්න
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
