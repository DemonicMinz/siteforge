"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const reduce = useReducedMotion();
  const item = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0 },
  };
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
  };

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid opacity-40 dark:opacity-50" aria-hidden="true" />
      <div
        className="absolute inset-x-0 top-0 -z-10 h-[480px] bg-[radial-gradient(ellipse_55%_50%_at_50%_0%,_hsl(var(--primary)/0.15),_transparent_70%)]"
        aria-hidden="true"
      />

      <motion.div
        className="container grid items-center gap-8 py-10 sm:py-12 md:grid-cols-12 md:gap-10 md:py-16 lg:py-20"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <div className="md:col-span-8">
          <motion.div
            variants={item}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:text-xs"
          >
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
              </span>
              Singapore Web Studio
            </span>
            <span className="hidden h-px w-8 bg-border sm:inline-block" aria-hidden="true" />
            <span>Available May 2026</span>
          </motion.div>

          <motion.h1
            variants={item}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-[16ch] text-balance font-display text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.98] tracking-tightest md:mt-6"
          >
            Modern websites <span className="text-accent-italic">for small</span>{" "}
            businesses.
          </motion.h1>

          <motion.p
            variants={item}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg md:mt-5 md:text-xl"
          >
            Fixed price. Delivered in 7 days. No hidden fees, no monthly retainers
            — just a website that earns its keep.
          </motion.p>

          <motion.div
            variants={item}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-5 md:mt-8"
          >
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href="#services">
                See pricing
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <a
              href="https://cal.com/siteforge/intro"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-md py-3 text-sm font-medium text-foreground sm:justify-start sm:py-0"
            >
              <Calendar className="h-4 w-4" />
              <span className="border-b border-foreground/30 pb-px transition-colors group-hover:border-foreground">
                Book a free 15-min call
              </span>
            </a>
          </motion.div>
        </div>

        <motion.aside
          variants={item}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="md:col-span-4"
        >
          <div className="rounded-lg border border-border/70 bg-card/60 p-5 backdrop-blur md:p-6">
            <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
              <span>This Week</span>
              <span className="font-mono tabular-nums text-brand">01 / 02</span>
            </div>
            <p className="mt-3 font-display text-xl leading-tight md:mt-4 md:text-2xl">
              Currently building a booking site for a Tiong Bahru cafe.
            </p>
            <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-border/60 pt-4 text-sm md:mt-6 md:gap-4 md:pt-5">
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                  Avg. delivery
                </dt>
                <dd className="mt-1 font-display text-lg md:text-xl">7 days</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                  From
                </dt>
                <dd className="mt-1 font-display text-lg md:text-xl">S$700</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                  Slots / mo
                </dt>
                <dd className="mt-1 font-display text-lg md:text-xl">3</dd>
              </div>
            </dl>
          </div>
        </motion.aside>
      </motion.div>
    </section>
  );
}
