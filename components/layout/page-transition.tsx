"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";

/** Content fades up; on client navigations an accent wipe sweeps across first. */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [prev, setPrev] = useState(pathname);
  const [wipe, setWipe] = useState(0);

  // Derived-state update during render: bump the wipe key when the route changes.
  if (prev !== pathname) {
    setPrev(pathname);
    if (!reduce) setWipe((n) => n + 1);
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {wipe > 0 && (
          <motion.div
            key={wipe}
            aria-hidden="true"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
            style={{ transformOrigin: "top" }}
            className="pointer-events-none fixed inset-0 z-[90] border-b-4 border-[#FFB066] bg-[linear-gradient(160deg,#1A1B5E_0%,#4B3F91_100%)]"
          />
        )}
      </AnimatePresence>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
