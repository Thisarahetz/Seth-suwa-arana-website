"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { site } from "@/lib/site";
import { PhoneIcon } from "./Ornaments";

/** Floating call button on small screens, shown once the visitor leaves the banner. */
export function CallButton() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 500));

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={`tel:${site.phones[0].tel}`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="pulse-ring fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-night shadow-[0_10px_24px_rgba(0,0,0,0.4)] sm:hidden"
          aria-label={`${site.phones[0].label} අමතන්න`}
        >
          <PhoneIcon className="h-6 w-6" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
