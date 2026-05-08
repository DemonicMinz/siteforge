import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

const steps = [
  {
    title: "Free 15-min call",
    body: "Tell me about your business and what you need.",
  },
  {
    title: "Fixed quote",
    body: "Clear price and timeline within 24 hours.",
  },
  {
    title: "I build in 5–7 days",
    body: "Progress updates throughout, nothing hidden.",
  },
  {
    title: "You review and launch",
    body: "Two rounds of revisions included before going live.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative border-t border-border/60 py-12 sm:py-14 md:py-20">
      <div className="container">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-7">
              <SectionLabel number="03" label="Process" />
              <h2 className="mt-5 font-display text-[clamp(2rem,7vw,3.75rem)] leading-[1.02] tracking-tightest md:mt-6">
                From idea to launch
                <br className="hidden sm:inline" />{" "}
                <span className="text-accent-italic">in less than two weeks</span>.
              </h2>
            </div>
            <p className="text-base text-muted-foreground md:col-span-5 md:text-right md:text-lg">
              Four steps. Same every time. No mystery, no delays.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 md:mt-12 md:grid-cols-4">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="group relative flex flex-col gap-4 bg-background p-5 transition-colors hover:bg-secondary/40 sm:gap-5 sm:p-6 md:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-5xl leading-none tracking-tightest text-brand md:text-6xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {i === 0
                      ? "Day 0"
                      : i === 1
                        ? "Day 1"
                        : i === 2
                          ? "Day 2–6"
                          : "Day 7"}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg tracking-tightest sm:text-xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
