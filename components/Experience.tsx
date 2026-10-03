import { resume } from "@/lib/data";
import { DotCluster } from "./ui/DotCluster";

export function Experience({ embedded = false }: { embedded?: boolean }) {
  const Heading = embedded ? "h2" : "h1";
  return (
    <section id="experience" className="page-width scroll-mt-24 py-12 sm:py-16">
      <header className="mb-8">
        <p className="eyebrow mb-3 flex items-center gap-3">
          <DotCluster />
          EXPERIENCE
        </p>
        <Heading className="text-2xl font-bold tracking-tight sm:text-3xl">
          제품을 만들며 쌓은 경험
        </Heading>
      </header>
      <div className="border-border border-t">
        {resume.experience.map((experience) => (
          <article
            key={experience.company}
            className="border-border grid gap-5 border-b py-8 md:grid-cols-[220px_1fr] md:gap-10"
          >
            <div>
              <p className="text-muted mb-3 text-xs tabular-nums">
                {experience.period}
              </p>
              <h3 className="flex items-center gap-3 text-xl font-bold">
                <span
                  className="bg-accent size-1.5 rounded-full"
                  aria-hidden="true"
                />
                {experience.company}
              </h3>
              <p className="text-muted mt-2 text-sm">{experience.position}</p>
            </div>
            <div>
              <p className="mb-5 text-base leading-relaxed">
                {experience.description}
              </p>
              <ul className="space-y-3">
                {experience.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="border-border text-muted border-l pl-4 text-sm leading-relaxed"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
