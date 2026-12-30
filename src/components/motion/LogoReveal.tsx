import { useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { LOGO_VIEWBOX, logoPaths } from "@/lib/logo-paths";

const KEY = "ss-intro";
/** When the screen starts to open; the hero's own entrance is timed from this. */
export const REVEAL_OPENS = 1.05;

/** True once per visit, and never for reduced motion. */
export const shouldReveal = () => {
  if (typeof window === "undefined" || prefersReducedMotion()) return false;
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
};

const parts = [
  ["top", "lr-top"],
  ["bottom", "lr-bottom"],
  ["scent", "lr-scent"],
  ["studio", "lr-studio"],
] as const;

/** The emblem's top drops in, its base rises, the name sharpens; then every part leaves the way it opens the page. */
const LogoReveal = () => {
  const [on, setOn] = useState(shouldReveal);
  if (!on) return null;
  const done = () => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* private mode: it simply plays again */
    }
    setOn(false);
  };
  return (
    <div aria-hidden className="logo-reveal pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      <div className="lr-panel lr-panel-top absolute inset-x-0 top-0 h-[50.1%]" />
      <div className="lr-panel lr-panel-bottom absolute inset-x-0 bottom-0 h-[50.1%]" onAnimationEnd={done} />
      {parts.map(([key, cls]) => (
        <div key={key} className={`lr-part ${cls} absolute inset-0 grid place-items-center`}>
          <svg viewBox={LOGO_VIEWBOX} className="w-[min(64vw,430px)] overflow-visible text-[hsl(var(--gold))]">
            <path d={logoPaths[key]} fill="currentColor" fillRule="evenodd" />
          </svg>
        </div>
      ))}
    </div>
  );
};
export default LogoReveal;
