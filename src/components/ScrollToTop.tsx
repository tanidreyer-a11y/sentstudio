import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { ScrollTrigger, scrollToTarget, scrollToTop } from "@/lib/motion";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    if (hash) {
      // e.g. /#shop-collection: wait a frame for the section to mount
      const id = window.setTimeout(() => scrollToTarget(hash), 60);
      return () => window.clearTimeout(id);
    }
    if (navType !== "POP") scrollToTop();
    // New page, new layout: measure scroll-driven sections again once images settle
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => window.clearTimeout(refresh);
  }, [pathname, hash, navType]);

  return null;
};

export default ScrollToTop;
