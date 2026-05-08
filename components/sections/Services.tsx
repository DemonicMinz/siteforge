import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { cn } from "@/lib/utils";

type Tier = {
  name: string;
  price: string;
  blurb: string;
  features: string[];
  delivery: string;
  cta: string;
  highlighted?: boolean;
};

const tiers: Tier[] = [
  {
    name: "Starter",
    price: "S$700",
    blurb: "Perfect for shops, restaurants, and small businesses.",
    features: [
      "One-page mobile-friendly website",
      "Contact form",
      "Google Maps embed",
      "Basic SEO setup",
    ],
    delivery: "Delivered in 3 days",
    cta: "Get started",
  },
  {
    name: "Standard",
    price: "S$1,500",
    blurb: "For businesses that need more room to grow.",
    features: [
      "Up to 5 pages",
      "CMS — edit your own content",
      "Booking integration",
      "Newsletter signup",
      "Performance-optimized",
    ],
    delivery: "Delivered in 7 days",
    cta: "Get started",
    highlighted: true,
  },
  {
    name: "Custom",
    price: "From S$3,000",
    blurb: "Web apps, e-commerce, and custom integrations.",
    features: [
      "E-commerce (Shopify or custom)",
      "Custom features & integrations",
      "Multi-language support",
      "Quoted per project",
    ],
    delivery: "Tailored to your timeline",
    cta: "Discuss your project",
  },
];

export function Services() {
  return (
    <section id="services" className="relative border-t border-border/60 py-12 sm:py-14 md:py-20">
      <div className="container">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-7">
              <SectionLabel number="01" label="Pricing" />
              <h2 className="mt-5 font-display text-[clamp(2rem,7vw,3.75rem)] leading-[1.02] tracking-tightest md:mt-6">
                Simple,{" "}
                <span className="text-accent-italic">transparent</span>{" "}
                pricing.
              </h2>
            </div>
            <p className="text-base text-muted-foreground md:col-span-5 md:text-right md:text-lg">
              No hidden fees. No surprises. Just websites that work — quoted
              upfront, billed once.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:gap-5 md:mt-12 md:grid-cols-3">
          {tiers.map((t, idx) => (
            <Reveal key={t.name} delay={idx * 0.08}>
              <div
                className={cn(
                  "group relative flex h-full flex-col rounded-lg border p-5 transition-all duration-300 sm:p-6",
                  t.highlighted
                    ? "border-brand/60 bg-gradient-to-b from-brand/[0.06] to-transparent shadow-[0_8px_30px_-12px_hsl(var(--primary)/0.25)] md:-translate-y-2"
                    : "border-border bg-card hover:-translate-y-1 hover:border-border"
                )}
              >
                {t.highlighted && (
                  <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white sm:left-7">
                    <span className="h-1 w-1 rounded-full bg-white" />
                    Most Popular
                  </span>
                )}

                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-xl">{t.name}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {t.blurb}
                </p>

                <div className="mt-5 flex items-baseline gap-2 md:mt-6">
                  <span className="font-display text-4xl leading-none tracking-tightest sm:text-5xl">
                    {t.price}
                  </span>
                </div>
                <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
                  {t.delivery}
                </p>

                <div className="my-5 h-px w-full bg-border/70 md:my-6" />

                <ul className="flex flex-col gap-3 text-sm">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} />
                      <span className="leading-snug">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 md:pt-7">
                  <Button
                    asChild
                    variant={t.highlighted ? "default" : "outline"}
                    className="w-full active:scale-[0.99]"
                  >
                    <a href="#contact">
                      {t.cta}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-6 text-center text-xs text-muted-foreground sm:text-sm md:mt-8">
            All tiers include free hosting setup, one year of support, and two
            rounds of revisions.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
