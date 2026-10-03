import { resume } from "@/lib/data";
import { DotCluster } from "./ui/DotCluster";

export function About() {
  return (
    <section id="about" className="page-width py-12 sm:py-16">
      <div className="mb-12 max-w-3xl">
        <p className="eyebrow mb-4 flex items-center gap-3">
          <DotCluster />
          {resume.basics.name} · {resume.basics.label}
        </p>
        <h1 className="text-3xl leading-relaxed font-bold tracking-tight sm:text-4xl">
          {resume.basics.shortSummary}
        </h1>
        <p className="text-muted mt-6 text-lg leading-relaxed">
          {resume.basics.about}
        </p>
      </div>
      <nav
        aria-label="소개 페이지 바로가기"
        className="mb-10 flex flex-wrap gap-x-6 gap-y-2"
      >
        <a className="text-link" href="#experience">
          경력
        </a>
        <a className="text-link" href="#work">
          주요 작업
        </a>
        <a className="text-link" href="#background">
          기술과 배경
        </a>
      </nav>
      <div className="border-border grid gap-8 border-t pt-8 lg:grid-cols-3">
        {resume.principles.map((principle, index) => (
          <div key={principle.title}>
            <span className="eyebrow">0{index + 1}</span>
            <h2 className="mt-4 text-lg font-bold">{principle.title}</h2>
            <p className="text-muted mt-3 text-sm leading-relaxed">
              {principle.description}
            </p>
            <p className="border-border mt-5 border-l pl-4 text-sm leading-relaxed">
              {principle.evidence}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
