import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-border/60 bg-secondary/30 py-12 sm:py-14 md:py-20"
    >
      <div className="container">
        <Reveal>
          <div className="grid items-start gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <div className="space-y-5 md:sticky md:top-24 md:space-y-6">
                <div className="relative mx-auto h-44 w-44 sm:h-52 sm:w-52 md:mx-0 md:h-56 md:w-56">
                  <div className="absolute inset-0 -rotate-3 rounded-lg bg-brand/20" />
                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-brand/30 to-brand/5 ring-1 ring-border">
                    <svg
                      viewBox="0 0 200 200"
                      className="h-full w-full text-brand/70"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <circle cx="100" cy="80" r="38" />
                      <path d="M40 180 a60 60 0 0 1 120 0 z" />
                    </svg>
                  </div>
                </div>

                <dl className="grid grid-cols-3 gap-3 text-sm sm:gap-4 md:max-w-xs">
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                      Based in
                    </dt>
                    <dd className="mt-1 font-display text-base sm:text-lg">Singapore</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                      Pricing
                    </dt>
                    <dd className="mt-1 font-display text-base sm:text-lg">Fixed</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                      Delivery
                    </dt>
                    <dd className="mt-1 font-display text-base sm:text-lg">7 days</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="md:col-span-8">
              <SectionLabel number="04" label="About" />
              <p className="mt-5 max-w-3xl text-balance font-display text-[clamp(1.625rem,5.5vw,3rem)] leading-[1.15] tracking-tightest md:mt-6">
                <span className="text-accent-italic">&ldquo;Most agencies are too expensive.</span>{" "}
                Most freelancers are too slow. SiteForge solves both.&rdquo;
              </p>

              <div className="mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg md:mt-10 md:space-y-5">
                <p>
                  Hi, I&apos;m <span className="text-foreground">Minz</span>. I
                  build fast, modern websites for small businesses across
                  Singapore.
                </p>
                <p>
                  After working with founders and shop owners, I noticed the same
                  problem repeated everywhere: clean briefs turning into
                  six-month projects. Quoted prices doubling. Sites that look
                  great on launch day and crumble six months later.
                </p>
                <p>
                  Every SiteForge project is fixed-price, delivered in days not
                  months, and built with the same modern tools used by the best
                  startups. You get a website that earns its keep — and I get
                  to keep doing what I love.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/60 pt-5 md:mt-8 md:gap-4">
                <span className="font-display text-2xl italic text-foreground">
                  Minz
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
                  Founder · SiteForge
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
