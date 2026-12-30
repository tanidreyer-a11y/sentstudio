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
      <p className="flex-1 text-center font-sans text-[0.8rem] font-medium leading-snug">First visit? You get 10% off, valid sitewide.</p>
      <button onClick={dismiss} aria-label="Dismiss offer" className="grid h-11 w-12 shrink-0 place-items-center">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export default UrgencyBar;
