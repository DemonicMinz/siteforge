"use client";

import * as React from "react";
import { Menu, X, ArrowUpRight, Calendar } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all",
          scrolled || open
            ? "border-b border-border/60 bg-background/85 backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <div className="container flex h-16 items-center justify-between md:h-20">
          <a href="#" className="flex items-center" aria-label="SiteForge home">
            <Logo />
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <span className="mx-2 h-5 w-px bg-border" aria-hidden="true" />
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu — rendered as a root sibling to escape the header's stacking context */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-[55] bg-background transition-opacity duration-300 md:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
        style={{ backgroundColor: "hsl(var(--background))" }}
        aria-hidden={!open}
      >
        <div className="container flex h-[calc(100dvh-4rem)] flex-col">
          <nav className="flex flex-1 flex-col pt-4">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "group flex items-center justify-between border-b border-border/60 py-5 transition-all duration-300",
                  open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                )}
                style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
              >
                <span className="font-display text-3xl tracking-tightest">
                  {l.label}
                </span>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </a>
            ))}
          </nav>

          <div
            className={cn(
              "pb-8 pt-6 transition-all duration-500",
              open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            )}
            style={{ transitionDelay: open ? "320ms" : "0ms" }}
          >
            <Button asChild size="lg" className="w-full">
              <a
                href="https://cal.com/siteforge/intro"
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
              >
                <Calendar className="h-4 w-4" />
                Book a free 15-min call
              </a>
            </Button>
            <p className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-brand" />
              1 spot remaining · May 2026
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
