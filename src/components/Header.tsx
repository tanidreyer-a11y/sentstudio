import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import UrgencyBar from "@/components/UrgencyBar";
import SearchDialog from "@/components/SearchDialog";
import logoGold from "@/assets/logo-gold.webp";
import { isMothersDayActive, MOTHERS_DAY_CODE } from "@/lib/promotions";
import { getLenis } from "@/lib/motion";
import { cn } from "@/lib/utils";

export const navLinks = [
  { label: "Men", path: "/catalog/men" },
  { label: "Women", path: "/catalog/women" },
  { label: "Exclusive", path: "/exclusive" },
  { label: "Craft your own", path: "/craft-your-own" },
  { label: "Find my scent", path: "/find-my-scent" },
  { label: "Journal", path: "/blog" },
];

const moreLinks = [
  { label: "Scent quiz", path: "/quiz" },
  { label: "Reviews", path: "/reviews" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  useEffect(() => {
    const mark = document.createElement("div");
    mark.style.cssText = "position:absolute;top:0;left:0;width:1px;height:24px;pointer-events:none";
    document.body.prepend(mark);
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    io.observe(mark);
    return () => { io.disconnect(); mark.remove(); };
  }, []);

  // The menu sheet owns scrolling while it is open
  useEffect(() => {
    const lenis = getLenis();
    if (isOpen) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  useEffect(() => setIsOpen(false), [location.pathname, location.hash]);

  const isActive = (path: string) => !path.includes("#") && location.pathname.startsWith(path);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {isMothersDayActive() && (
          <div className="bg-primary px-4 py-2 text-center font-sans text-[10px] uppercase tracking-[0.15em] text-primary-foreground sm:text-xs">
            Mother's Day Weekend: 10% off 2+ perfumes (incl. one for her) · Code{" "}
            <span className="font-semibold">{MOTHERS_DAY_CODE}</span>
          </div>
        )}
        {!scrolled && !isOpen && !location.pathname.startsWith("/perfume/") && <UrgencyBar />}
        <nav
          aria-label="Main"
          className={cn(
            "transition-[background-color,border-color,backdrop-filter] duration-300",
            scrolled || isOpen
              ? "border-b border-border/60 bg-background/75 backdrop-blur-xl"
              : "border-b border-transparent bg-transparent",
          )}
        >
          <div className="mx-auto flex h-14 max-w-[1500px] items-center justify-between gap-6 px-5 md:h-[60px] md:px-10">
            <Link to="/" aria-label="Scent Studio home" className="shrink-0">
              <img src={logoGold} alt="Scent Studio Fine Fragrances" width={520} height={317} className="h-8 w-auto md:h-9" />
            </Link>

            <div className="hidden items-center gap-8 lg:flex">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  className={cn(
                    "nav-line relative py-2 font-sans text-[0.8rem] tracking-[0.06em] transition-colors duration-200",
                    isActive(item.path) ? "text-primary" : "text-foreground/75 hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                className="grid h-11 w-11 place-items-center text-foreground/80 transition-colors hover:text-primary"
                aria-label="Search fragrances"
              >
                <Search size={19} strokeWidth={1.5} />
              </button>
              <Link
                to="/cart"
                className="relative grid h-11 w-11 place-items-center text-foreground/80 transition-colors hover:text-primary"
                aria-label={`Cart, ${totalItems} item${totalItems === 1 ? "" : "s"}`}
              >
                <ShoppingBag size={19} strokeWidth={1.5} />
                {totalItems > 0 && (
                  <span className="absolute right-1 top-1 grid h-[1.1rem] min-w-[1.1rem] place-items-center rounded-full bg-primary px-1 font-sans text-[0.62rem] font-semibold text-primary-foreground">
                    {totalItems}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setIsOpen((v) => !v)}
                className="grid h-11 w-11 place-items-center lg:hidden"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
              >
                <span className="relative block h-3 w-6" aria-hidden>
                  <span className={cn("absolute left-0 top-0 h-px w-6 bg-foreground transition-transform duration-300", isOpen && "translate-y-[6px] rotate-45")} style={{ transitionTimingFunction: "var(--ease-out)" }} />
                  <span className={cn("absolute bottom-0 left-0 h-px w-6 bg-foreground transition-transform duration-300", isOpen && "-translate-y-[5px] -rotate-45")} style={{ transitionTimingFunction: "var(--ease-out)" }} />
                </span>
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile and tablet menu: a full sheet, links rise in a short stagger */}
        <div
          className={cn(
            "fixed inset-x-0 bottom-0 top-14 bg-background lg:hidden",
            "transition-[opacity,visibility] duration-300",
            isOpen ? "visible opacity-100" : "invisible opacity-0",
          )}
          data-lenis-prevent
        >
          <div className="flex h-full flex-col justify-between overflow-y-auto px-6 pb-10 pt-8">
            <ul className="space-y-1">
              {navLinks.map((item, i) => (
                <li
                  key={item.label}
                  className={cn("transition-[transform,opacity] duration-500", isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}
                  style={{ transitionDelay: isOpen ? `${60 + i * 45}ms` : "0ms", transitionTimingFunction: "var(--ease-out)" }}
                >
                  <Link to={item.path} className="block py-2 font-display text-[2.4rem] leading-tight text-foreground active:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-10 grid grid-cols-2 gap-3 border-t border-border pt-6">
              {moreLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="font-sans text-sm text-muted-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
};

export default Header;
