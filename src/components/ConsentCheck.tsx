import { useId } from "react";

type Props = { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode };

/** Never pre-ticked. The form it sits in stays blocked until the visitor ticks it. */
const ConsentCheck = ({ checked, onChange, children }: Props) => {
  const id = useId();
  return (
    <div className="flex items-start gap-3 text-left">
      <input id={id} type="checkbox" required checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#e6be82]" />
      <label htmlFor={id} className="text-sm leading-relaxed text-muted-foreground">{children}</label>
    </div>
  );
};
export default ConsentCheck;
