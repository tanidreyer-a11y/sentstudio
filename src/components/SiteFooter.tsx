import { useRef } from "react";
import { gsap, useMotion } from "@/lib/motion";
import { LOGO_VIEWBOX, logoPaths } from "@/lib/logo-paths";
import { STORES } from "@/data/stores";
import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";
import { DISCLAIMER } from "@/lib/seo";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "For him", path: "/catalog/men" },
      { label: "For her", path: "/catalog/women" },
      { label: "Exclusive collection", path: "/exclusive" },
      { label: "Craft your own", path: "/craft-your-own" },
    ],
  },
  {
    title: "Help me choose",
    links: [
      { label: "Find my scent", path: "/find-my-scent" },
      { label: "Scent quiz", path: "/quiz" },
      { label: "Reviews", path: "/reviews" },
      { label: "Journal", path: "/blog" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "About", path: "/about" },
      { label: "Contact", path: "/contact" },
    ],
  },
];

const SiteFooter = () => {
  const mark = useRef<HTMLDivElement>(null);
  useMotion(mark, (el) => {
    gsap.timeline({ defaults: { ease: "power2.out", duration: 1 }, scrollTrigger: { trigger: el, start: "top bottom", end: "bottom 97%", scrub: true } })
      .from(".ft-top", { y: -190, opacity: 0 }, 0)
      .from(".ft-bottom", { y: 190, opacity: 0 }, 0)
      .from(".ft-scent", { x: -420, opacity: 0 }, 0)
      .from(".ft-studio", { x: 420, opacity: 0 }, 0);
  });
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div className="mx-auto max-w-[1500px] px-5 pb-10 pt-16 md:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 max-w-sm md:col-span-1">
            <p className="font-display text-3xl leading-tight text-foreground">
              Designer character, made to stay on your skin.
            </p>
            <a
              href="https://instagram.com/scentstudio_floracentre"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-gold-light"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} />
              @scentstudio_floracentre
            </a>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="mb-5 text-sm text-muted-foreground">{col.title}</h2>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="inline-flex min-h-10 items-center text-[0.95rem] text-foreground/85 transition-[color,transform] duration-200 hover:translate-x-1 hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-border pt-10 text-sm text-muted-foreground md:grid-cols-3">
          {STORES.map((store) => (
            <div key={store.id}>
              <p className="text-foreground">{store.name}</p>
              {store.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ))}
          <div>
            <a href="mailto:scentstudio.fragrance@gmail.com" className="block transition-colors hover:text-primary">
              scentstudio.fragrance@gmail.com
            </a>
            <a href="https://wa.me/27761328213" target="_blank" rel="noopener noreferrer" className="mt-1 block text-primary transition-colors hover:text-gold-light">
              WhatsApp 076 132 8213
            </a>
          </div>
        </div>
      </div>

      {/* The opening's logo comes back together: the page ends the way it began */}
      <div ref={mark} aria-hidden className="pointer-events-none select-none overflow-hidden px-5 pb-12 pt-6 md:pb-16">
        <svg viewBox={LOGO_VIEWBOX} className="mx-auto w-[min(62vw,360px)] overflow-visible text-[hsl(var(--gold))]">
          {(["top", "bottom", "scent", "studio"] as const).map((k) => <path key={k} className={`ft-${k}`} d={logoPaths[k]} fill="currentColor" fillRule="evenodd" />)}
        </svg>
      </div>

      <div className="relative bg-background"><div className="mx-auto max-w-[1500px] border-t border-border px-5 py-6 md:px-10">
        <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground/80">{DISCLAIMER}</p>
        <p className="mt-3 text-xs text-muted-foreground">© {new Date().getFullYear()} Scent Studio. All rights reserved.</p>
      </div></div>
    </footer>
  );
};

export default SiteFooter;
