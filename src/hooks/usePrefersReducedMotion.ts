import { useEffect, useState, type RefObject } from "react";

/**
 * Detect whether the user prefers reduced motion.
 * Used to skip non-essential Three.js scenes and heavy animations.
 */
export function usePrefersReducedMotion(): boolean {
  const [prefers, setPrefers] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setPrefers(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return prefers;
}

/**
 * Track whether an element is in the viewport.
 * Used to lazy-mount and pause heavy Canvas scenes.
 */
export function useInView(
  ref: RefObject<Element | null>,
  options: IntersectionObserverInit = { rootMargin: "100px" }
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        setInView(entry.isIntersecting);
      }
    }, options);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, options]);

  return inView;
}
