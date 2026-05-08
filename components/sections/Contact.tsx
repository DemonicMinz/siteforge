import { Calendar, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

export function Contact() {
  return (
    <section id="contact" className="relative isolate border-t border-border/60 py-12 pb-28 sm:py-14 md:py-20 md:pb-20">
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-[400px] bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,_hsl(var(--primary)/0.12),_transparent_70%)]"
        aria-hidden="true"
      />

      <div className="container">
        <Reveal>
          <SectionLabel number="05" label="Contact" />

          <div className="mt-5 grid gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-7">
              <h2 className="font-display text-[clamp(2.25rem,9vw,4.75rem)] leading-[0.98] tracking-tightest">
                Let&apos;s build{" "}
                <span className="text-accent-italic">something</span>.
              </h2>
              <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg md:mt-5">
                Free 15-minute call. No obligation, no sales pitch. We&apos;ll
                talk about your business, what you need, and whether SiteForge
                is a fit.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-8">
                <Button asChild size="lg" className="active:scale-[0.99]">
                  <a
                    href="https://cal.com/siteforge/intro"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Calendar className="h-4 w-4" />
                    Book a free call
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="active:scale-[0.99]">
                  <a href="mailto:hello@siteforge.sg">
                    <Mail className="h-4 w-4" />
                    hello@siteforge.sg
                  </a>
                </Button>
              </div>
            </div>

            <aside className="md:col-span-5">
              <ul className="divide-y divide-border/60 border-y border-border/60">
                <li>
                  <a
                    href="mailto:hello@siteforge.sg"
                    className="group flex items-center justify-between py-5 text-base"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>Email</span>
                    </div>
                    <span className="flex items-center gap-2 text-muted-foreground transition-colors group-hover:text-foreground">
                      hello@siteforge.sg
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/6500000000"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between py-5 text-base"
                  >
                    <div className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 text-muted-foreground" />
                      <span>WhatsApp</span>
                    </div>
                    <span className="flex items-center gap-2 text-muted-foreground transition-colors group-hover:text-foreground">
                      Message me
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://cal.com/siteforge/intro"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between py-5 text-base"
                  >
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>Cal.com</span>
                    </div>
                    <span className="flex items-center gap-2 text-muted-foreground transition-colors group-hover:text-foreground">
                      Book a slot
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              </ul>

              <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-brand" />
                Currently accepting May projects · 1 spot remaining
              </p>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
