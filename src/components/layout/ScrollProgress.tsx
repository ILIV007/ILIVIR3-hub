import { motion, useScroll, useSpring } from "motion/react";
import { useLang } from "@context/useLang";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const springProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const { dir } = useLang();
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className={`fixed top-0 left-0 right-0 h-0.5 bg-accent-cyan z-[60] ${dir === "rtl" ? "origin-right" : "origin-left"}`}
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : springProgress }}
      aria-hidden="true"
    />
  );
}
