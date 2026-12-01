"use client";

import { MotionConfig } from "motion/react";

export function Providers({ children }: { children: React.ReactNode }) {
  // Respect the visitor's "reduce motion" setting for every Motion animation.
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
