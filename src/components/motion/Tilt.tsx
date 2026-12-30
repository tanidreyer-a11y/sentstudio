import { useRef } from "react";
import { gsap, useMotion } from "@/lib/motion";

type Props = { children: React.ReactNode; className?: string; max?: number };

/** Leans towards the pointer and settles back. Mouse only; touch and reduced motion get a flat panel. */
const Tilt = ({ children, className, max = 6 }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, (el) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    gsap.set(el, { transformPerspective: 1000 });
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.7, ease: "power3.out" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.7, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
      rx((0.5 - (e.clientY - r.top) / r.height) * 2 * max);
    };
    const leave = () => { rx(0); ry(0); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  });
  return <div ref={ref} className={className}>{children}</div>;
};
export default Tilt;
