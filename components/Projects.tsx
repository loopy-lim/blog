import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { resume, type CaseStudy } from "@/lib/data";
import { DotCluster } from "./ui/DotCluster";

export function Projects({ embedded = false }: { embedded?: boolean }) {
  const primary = resume.caseStudies.slice(0, 4);
  const supporting = resume.caseStudies.slice(4);
  const Heading = embedded ? "h2" : "h1";
  return (
    <section id="work" className="page-width scroll-mt-24 py-12 sm:py-16">
      <header className="mb-12 max-w-2xl">
        <p className="eyebrow mb-4 flex items-center gap-3">
          <DotCluster />
          SELECTED WORK
        </p>
        <Heading className="text-2xl font-bold tracking-tight sm:text-3xl">
          판단과 검증이 남은 작업
        </Heading>
        <p className="text-muted mt-5 text-base leading-relaxed">
          어떤 문제를 만났고, 왜 그 방법을 선택했는지. 구현 결과와 실제 확인한
          범위를 함께 정리했습니다.
        </p>
      </header>
      {!embedded && (
        <nav
          aria-label="작업 사례 바로가기"
          className="border-border mb-12 grid gap-x-8 border-y py-3 sm:grid-cols-2"
        >
          {primary.map((study, index) => (
            <a
              key={study.id}
              href={`#${study.id}`}
              className="text-link gap-4 py-2"
            >
              <span className="text-muted text-xs tabular-nums">
                0{index + 1}
              </span>
              <span>
                {study.company} · {study.name}
              </span>
            </a>
          ))}
        </nav>
      )}
      {embedded ? (
        <div className="border-border border-t">
          {primary.map((study, index) => (
            <details
              key={study.id}
              id={study.id}
              className="group border-border scroll-mt-24 border-b"
            >
              <summary className="grid grid-cols-[1fr_24px] items-start gap-4 py-6 sm:grid-cols-[40px_1fr_24px]">
                <span className="text-muted hidden pt-1 text-xs tabular-nums sm:block">
                  0{index + 1}
                </span>
                <span>
                  <span className="text-muted mb-2 block text-xs">
                    {study.company} · {study.period}
                  </span>
                  <span className="block text-xl font-bold">{study.name}</span>
                  <span className="text-muted mt-2 block text-sm">
                    {study.summary}
                  </span>
                  <span className="text-accent mt-3 block text-xs">
                    {study.results
                      .map((result) =>
                        "after" in result
                          ? `${result.before} → ${result.after}`
                          : result.value,
                      )
                      .join(" · ")}
                  </span>
                </span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="text-muted mt-1 shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="pb-8 sm:pl-10">
                <p className="text-muted mb-6 text-xs">
                  {study.role} · {study.tech.join(" / ")}
                </p>
                <StudyContent study={study} />
              </div>
            </details>
          ))}
        </div>
      ) : (
        <div className="space-y-16">
          {primary.map((study, index) => (
            <article
              key={study.id}
              id={study.id}
              className="border-border scroll-mt-24 border-b pb-12 last:border-0"
            >
              <div className="mb-8 flex items-start gap-5">
                <span className="text-muted mt-1 text-xl tabular-nums">
                  0{index + 1}
                </span>
                <div>
                  <p className="eyebrow mb-2">
                    {study.company} · {study.period}
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {study.name}
                  </h2>
                  <p className="text-muted mt-3 text-sm">
                    {study.role} · {study.tech.join(" / ")}
                  </p>
                </div>
              </div>
              <StudyContent study={study} />
            </article>
          ))}
        </div>
      )}
      <div className="border-border mt-12 border-t pt-8">
        <h2 className="mb-5 text-xl font-bold">함께 쌓아온 경험</h2>
        {supporting.map((study) => (
          <details
            key={study.id}
            id={study.id}
            className="group border-border scroll-mt-24 border-b"
          >
            <summary className="flex min-h-16 items-center justify-between gap-4 py-5">
              <span>
                <span className="text-muted mr-3 text-xs">{study.company}</span>
                <span className="text-base font-bold">{study.name}</span>
              </span>
              <ChevronDown
                size={18}
                aria-hidden="true"
                className="text-muted shrink-0 transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="pb-8">
              <p className="text-muted mb-6 text-xs">
                {study.period} · {study.role}
              </p>
              <StudyContent study={study} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function StudyContent({ study }: { study: CaseStudy }) {
  return (
    <div>
      <p className="border-accent mb-8 border-l-2 pl-4 text-base font-bold">
        {study.summary}
      </p>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-7">
          <div>
            <h3 className="mb-3 text-sm font-bold">문제</h3>
            <p className="text-muted text-sm leading-relaxed">
              {study.problem}
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-bold">선택한 방법</h3>
            <ul className="space-y-3">
              {study.approach.map((item) => (
                <li
                  key={item}
                  className="border-border text-muted border-l pl-4 text-sm leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-bold">구현과 확인</h3>
            <ul className="space-y-3">
              {study.solution.map((item) => (
                <li
                  key={item}
                  className="border-border text-muted border-l pl-4 text-sm leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <div className="border-border bg-surface rounded-lg border p-6">
            <h3 className="mb-5 text-sm font-bold">확인한 결과</h3>
            <dl className="space-y-5">
              {study.results.map((result) => (
                <div key={result.label}>
                  <dt className="text-muted text-xs">{result.label}</dt>
                  <dd className="mt-1 text-lg leading-relaxed font-bold">
                    {"after" in result ? (
                      <>
                        <span className="text-muted text-sm font-normal">
                          {result.before} →{" "}
                        </span>
                        {result.after}
                      </>
                    ) : (
                      result.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="text-muted mt-5 text-sm leading-relaxed">
            {study.learnings}
          </p>
          {study.links?.blog && (
            <Link href={study.links.blog} className="text-link mt-4">
              과정을 담은 글 <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
