import { resume } from "@/lib/data";
import { DotCluster } from "./ui/DotCluster";

export function KeyAchievements() {
  return (
    <section
      className="border-border bg-surface-alt border-y py-10 sm:py-12"
      aria-labelledby="results-heading"
    >
      <div className="page-width">
        <h2
          id="results-heading"
          className="mb-8 flex items-center gap-3 text-lg font-bold"
        >
          <DotCluster />
          확인한 변화
        </h2>
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-0">
          {resume.keyAchievements.map((achievement) => (
            <div
              key={achievement.title}
              className="border-border border-t pt-6 sm:border-t-0 sm:border-l sm:px-6 sm:pt-0 sm:first:border-l-0 sm:first:pl-0 sm:last:pr-0"
            >
              <p className="text-muted mb-3 text-xs">{achievement.title}</p>
              <p className="text-3xl font-bold tracking-tight tabular-nums">
                {achievement.after}
              </p>
              <p className="text-accent mt-2 text-xs">
                {achievement.before} · {achievement.metric}
              </p>
              <p className="text-muted mt-4 text-sm leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
