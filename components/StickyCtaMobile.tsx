"use client";

import * as React from "react";
import { Calendar, ArrowRight } from "lucide-react";

export function StickyCtaMobile() {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      // Show after the first ~viewport height of scroll, hide near the contact section
      const y = window.scrollY;
      const vh = window.innerHeight;
      const contact = document.getElementById("contact");
      const contactTop = contact ? contact.getBoundingClientRect().top + y : Infinity;
      const docBottomDistance = contactTop - y - vh;
      setShow(y > vh * 0.7 && docBottomDistance > 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={
        "fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-background/90 backdrop-blur-md transition-transform duration-300 md:hidden " +
        (show ? "translate-y-0" : "translate-y-full")
      }
      style={{ paddingBottom: "max(env(safe-area-inset-bottom), 0.5rem)" }}
      aria-hidden={!show}
    >
      <div className="container flex items-center justify-between gap-3 py-3">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <span className="mr-1.5 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-brand" />
            1 spot left · May
          </p>
          <p className="truncate font-display text-base">From S$700 · 7-day delivery</p>
        </div>
        <a
          href="#contact"
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-brand-dark active:scale-[0.98]"
        >
          <Calendar className="h-4 w-4" />
          Book a call
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
