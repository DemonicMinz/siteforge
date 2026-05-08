import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

type Project = {
  title: string;
  category: string;
  src: string;
  alt: string;
  year: string;
};

const projects: Project[] = [
  {
    title: "Sakura Ramen",
    category: "F&B / Restaurant",
    src: "/portfolio/sakura-ramen.svg",
    alt: "Sakura Ramen — concept design for a ramen shop",
    year: "2026",
  },
  {
    title: "Lumen Yoga",
    category: "Wellness / Studio",
    src: "/portfolio/lumen-yoga.svg",
    alt: "Lumen Yoga — concept design for a yoga studio",
    year: "2026",
  },
  {
    title: "Bright Smile Dental",
    category: "Healthcare / Clinic",
    src: "/portfolio/bright-smile-dental.svg",
    alt: "Bright Smile Dental — concept design for a dental clinic",
    year: "2026",
  },
];

function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <article className="group relative flex flex-col">
      <div
        className={
          "relative w-full overflow-hidden rounded-lg border border-border bg-muted active:scale-[0.995] " +
          (featured ? "aspect-[4/3] md:aspect-[16/10]" : "aspect-[4/3]")
        }
      >
        <Image
          src={project.src}
          alt={project.alt}
          fill
          sizes={featured ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
          className="object-cover transition-all duration-700 group-hover:scale-[1.025]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100" />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium opacity-100 backdrop-blur transition-opacity duration-300 sm:bottom-4 sm:right-4 sm:px-3 sm:text-xs md:opacity-0 md:group-hover:opacity-100">
          View concept
          <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        </span>
        <span className="absolute left-3 top-3 inline-flex items-center rounded-full border border-white/30 bg-black/40 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur sm:left-4 sm:top-4">
          Concept
        </span>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3 sm:mt-5">
        <div className="min-w-0">
          <h3
            className={
              "font-display tracking-tightest " +
              (featured ? "text-2xl sm:text-3xl md:text-4xl" : "text-lg sm:text-xl")
            }
          >
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground sm:mt-1.5">
            {project.category}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
          {project.year}
        </span>
      </div>
    </article>
  );
}

export function Portfolio() {
  const [featured, ...rest] = projects;
  return (
    <section
      id="portfolio"
      className="relative border-t border-border/60 bg-secondary/30 py-12 sm:py-14 md:py-20"
    >
      <div className="container">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-7">
              <SectionLabel number="02" label="Selected work" />
              <h2 className="mt-5 font-display text-[clamp(2rem,7vw,3.75rem)] leading-[1.02] tracking-tightest md:mt-6">
                Recent <span className="text-accent-italic">work</span>.
              </h2>
            </div>
            <p className="text-base text-muted-foreground md:col-span-5 md:text-right md:text-lg">
              Concept designs and unsolicited redesigns for Singapore brands.
              Real client work coming soon.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 sm:gap-10 md:mt-12">
          <Reveal>
            <ProjectCard project={featured} featured />
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2">
            {rest.map((p, idx) => (
              <Reveal key={p.title} delay={idx * 0.08}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
