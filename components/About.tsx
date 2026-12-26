import Link from "next/link";
import { resume } from "@/lib/data";
import { DotCluster } from "./ui/DotCluster";

export function About() {
  return (
    <section id="about" className="page-width py-12 sm:py-16">
      <div className="mb-6 max-w-[43rem]">
        <p className="eyebrow mb-4 flex items-center gap-3">
          <DotCluster />
          {resume.basics.name} · {resume.basics.label}
        </p>
        <h1 className="text-3xl leading-relaxed font-bold tracking-tight sm:text-4xl">
          {resume.basics.shortSummary}
        </h1>
        <div className="mt-6 space-y-4 text-base leading-[1.85] sm:text-lg">
          {resume.basics.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6">
          <Link
            href="/blog/flutter-oom-troubleshooting/"
            className="text-link text-accent"
          >
            Flutter 메모리 문제 추적기 →
          </Link>
          <Link
            href="/blog/rust-test262-week2-runner-flow/"
            className="text-link text-accent"
          >
            Rust로 만든 테스트 실행기 →
          </Link>
        </div>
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
      <h2 className="mb-6 text-2xl font-bold tracking-tight">제품을 만들 때</h2>
      <div className="border-border grid gap-8 border-t pt-8 lg:grid-cols-3">
        {resume.principles.map((principle, index) => (
          <div key={principle.title}>
            <span className="eyebrow">0{index + 1}</span>
            <h3 className="mt-4 text-lg font-bold">{principle.title}</h3>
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
