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
      { label: "Craft your own", path: "/#signature" },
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
  return (
    <footer className="relative overflow-hidden border-t border-border bg-noir">
      <div className="mx-auto max-w-[1500px] px-5 pb-10 pt-20 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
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
              <h2 className="type-label mb-5 text-muted-foreground">{col.title}</h2>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="text-[0.95rem] text-foreground/85 transition-colors hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 border-t border-border pt-10 text-sm text-muted-foreground md:grid-cols-3">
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

      {/* The wordmark closes the page, cut by the bottom edge */}
      <div aria-hidden className="pointer-events-none select-none px-3 leading-none">
        <p className="gold-foil whitespace-nowrap text-center font-display text-[16.5vw] leading-[0.78] tracking-[-0.04em] opacity-90">
          Scent Studio
        </p>
      </div>

      <div className="mx-auto max-w-[1500px] border-t border-border px-5 py-6 md:px-10">
        <p className="max-w-3xl text-[0.72rem] leading-relaxed text-muted-foreground/80">{DISCLAIMER}</p>
        <p className="mt-3 text-xs text-muted-foreground">© {new Date().getFullYear()} Scent Studio. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default SiteFooter;
