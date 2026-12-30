import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);
// The phone address bar sliding away must not re-measure pinned sections mid-scroll
ScrollTrigger.config({ ignoreMobileResize: true });

/** One Lenis instance for the whole app, driven by GSAP's ticker so ScrollTrigger and Lenis never disagree. */
let lenis: Lenis | null = null;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export const getLenis = () => lenis;

export const scrollToTop = () => {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
};

export const scrollToTarget = (target: string | HTMLElement) => {
  if (lenis) lenis.scrollTo(target, { offset: -80, duration: 1.2 });
  else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

/** Scoped GSAP setup with cleanup. Reduced-motion visitors get the finished layout untouched. */
export const useMotion = (ref: RefObject<HTMLElement>, setup: (el: HTMLElement) => void | (() => void), key?: string) => {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => setup(el), el);
    return () => ctx.revert();
    // setup is recreated every render on purpose; only the key restarts it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
};

export { gsap, ScrollTrigger };
