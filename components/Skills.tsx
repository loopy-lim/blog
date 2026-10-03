import { resume } from "../lib/data";
import { DotCluster } from "./ui/DotCluster";

export function Skills() {
  const skillCategories = [
    { name: "제품 개발", keywords: resume.skills.main },
    { name: "상태와 실패", keywords: resume.skills.experienced },
    { name: "관측과 검증", keywords: resume.skills.tooling },
    { name: "빌드와 운영", keywords: resume.skills.deploy },
  ];

  return (
    <section
      id="background"
      className="border-border bg-surface-alt scroll-mt-24 border-y py-12 sm:py-16"
    >
      <div className="page-width">
        <div className="mb-8">
          <h2 className="text-foreground flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
            <DotCluster />
            사용한 기술과 방법
          </h2>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((skillGroup) => (
            <div key={skillGroup.name} className="flex flex-col items-start">
              <h3 className="text-accent mb-4 text-xs font-bold tracking-wide uppercase">
                {skillGroup.name}
              </h3>

              <div className="flex w-full flex-col gap-3">
                {skillGroup.keywords.map((keyword) => (
                  <div
                    key={keyword}
                    className="group border-border flex items-center justify-between border-b py-2 last:border-0"
                  >
                    <span className="text-muted text-sm">{keyword}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
