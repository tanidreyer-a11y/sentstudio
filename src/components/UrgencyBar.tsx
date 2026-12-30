import { useEffect, useState } from "react";
import { X } from "lucide-react";

const KEY = "scentUrgencyBarDismissed";

const UrgencyBar = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return;
    setShow(true);
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(KEY, "1");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="flex items-center bg-primary pl-12 text-primary-foreground">
      <p className="flex-1 text-center font-sans py-1 text-[0.75rem] font-medium leading-snug">First visit? You get 10% off, valid sitewide.</p>
      <button onClick={dismiss} aria-label="Dismiss offer" className="relative grid h-7 w-12 shrink-0 place-items-center after:absolute after:inset-x-0 after:-bottom-4 after:top-0">
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

export default UrgencyBar;
