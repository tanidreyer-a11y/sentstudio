import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { text: string; to: string; label: string; id: string; className?: string };

/** Round button with its caption turning slowly around it. */
const RingBadge = ({ text, to, label, id, className }: Props) => (
  <Link to={to} aria-label={label} className={cn("relative grid h-28 w-28 place-items-center rounded-full bg-noir/60 transition-transform duration-200 active:scale-[0.97]", className)}>
    <svg viewBox="0 0 120 120" aria-hidden className="ring-spin absolute inset-0 h-full w-full text-foreground/80">
      <defs>
        <path id={id} d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
      </defs>
      <text fill="currentColor" fontSize="10.5" style={{ fontFamily: "var(--font-sans)" }}>
        <textPath href={`#${id}`} textLength="282">{text}</textPath>
      </text>
    </svg>
    <span className="grid h-12 w-12 place-items-center rounded-full text-primary-foreground" style={{ background: "linear-gradient(160deg,#f8e8cb,#dcb482 55%,#c8aa6e)" }}>
      <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden />
    </span>
  </Link>
);
export default RingBadge;
