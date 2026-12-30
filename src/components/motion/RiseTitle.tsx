import { useRef } from "react";
import { gsap, useMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Part = { text: string; em?: boolean; br?: boolean };
type Props = { parts: Part[]; id?: string; className?: string; as?: "h1" | "h2" };

/** Section title: letters climb out of their own baseline, left to right, once. */
const RiseTitle = ({ parts, id, className, as: Tag = "h2" }: Props) => {
  const ref = useRef<HTMLHeadingElement>(null);
  useMotion(ref, (el) => {
    const letters = el.querySelectorAll(".rt-l");
    gsap.from(letters, {
      yPercent: 115,
      duration: 0.8,
      ease: "expo.out",
      stagger: { amount: 0.35 },
      scrollTrigger: { trigger: el, start: "top 86%", once: true },
    });
  });
  return (
    <Tag ref={ref} id={id} className={cn("type-title text-foreground", className)}>
      <span className="sr-only">{parts.map((p) => p.text).join(" ")}</span>
      <span aria-hidden>
        {parts.map((p, i) => (
          <span key={i} className={cn(p.em && "italic gold-text")}>
            {p.br && <br />}
            {p.text.split(" ").map((word, w) => (
              <span key={w}>
                <span className="inline-block overflow-hidden whitespace-nowrap px-[0.04em] pb-[0.16em] align-bottom -mb-[0.16em]">
                  {word.split("").map((ch, c) => (
                    <span key={c} className="rt-l inline-block">{ch}</span>
                  ))}
                </span>{" "}
              </span>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  );
};
export default RiseTitle;
