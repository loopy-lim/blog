import Link from "next/link";
import { resume } from "@/lib/data";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { PostSummary } from "@/components/blog/PostCard";
import { HeroDots } from "@/components/ui/HeroDots";
import { PostVisual } from "@/components/blog/PostVisual";
import { DotMatrixLogo } from "@/components/ui/DotMatrixLogo";
import { DotCluster } from "@/components/ui/DotCluster";

export function Hero({ latestPost }: { latestPost?: PostSummary }) {
  return (
    <section className="relative overflow-hidden">
      <HeroDots />
      <div className="page-width relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <p className="text-muted mb-6 flex items-center gap-3 text-xs font-bold tracking-wide">
              <DotCluster />
              {resume.basics.name}의 개발 기록
            </p>
            <h1 className="text-[2.5rem] leading-[1.25] font-bold tracking-[-0.04em] sm:text-6xl lg:text-[4rem]">
              복잡한 문제를,
              <br />
              <span className="text-accent">명확한 경험으로.</span>
            </h1>
            <p className="text-foreground mt-7 max-w-lg text-base leading-relaxed sm:text-lg">
              상태와 실패를 설계하고, 같은 조건에서 결과를 확인합니다.
            </p>
            <p className="text-muted mt-3 max-w-lg text-sm leading-relaxed sm:text-base">
              {resume.basics.label} {resume.basics.name}입니다.
              <br className="hidden sm:block" />
              제품을 만들며 내린 판단과 문제를 풀어가는 과정을 기록합니다.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                href="/blog"
                className="group bg-foreground text-background inline-flex min-h-11 items-center gap-3 rounded-lg px-5 py-3 text-sm font-bold transition-opacity hover:opacity-85"
              >
                기록 살펴보기{" "}
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link href="/about#work" className="text-link">
                어떤 일을 했나요 <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {latestPost && (
            <div className="relative hidden lg:block">
              <Link
                href={`/blog/${latestPost.slug}`}
                className="hero-note group border-border bg-surface hover:border-accent/50 focus-visible:border-accent relative block overflow-hidden rounded-lg border p-6 transition-colors duration-200"
              >
                <span
                  className="note-corner border-accent absolute top-0 left-0 size-4 border-t border-l"
                  aria-hidden="true"
                />
                <span
                  className="note-corner border-accent absolute right-0 bottom-0 size-4 border-r border-b"
                  aria-hidden="true"
                />
                <div className="mb-5 flex items-start justify-between gap-4">
                  <span className="eyebrow">LATEST NOTE</span>
                  <DotMatrixLogo className="text-accent size-12" />
                </div>
                <div className="border-border mb-5 aspect-[2.3/1] overflow-hidden rounded-lg border">
                  <PostVisual
                    title={latestPost.title}
                    src={latestPost.coverImage}
                  />
                </div>
                <p className="text-muted mb-3 text-xs">
                  {latestPost.tags?.slice(0, 2).join(" / ")}
                </p>
                <h2 className="text-xl leading-relaxed font-bold tracking-tight underline-offset-4 group-hover:underline">
                  {latestPost.title}
                </h2>
                {latestPost.description && (
                  <p className="text-muted mt-4 line-clamp-2 text-sm leading-relaxed">
                    {latestPost.description}
                  </p>
                )}
                <div className="border-border text-muted mt-6 flex items-center justify-between border-t pt-4 text-xs">
                  <time dateTime={latestPost.publishedAt}>
                    {latestPost.publishedAtLabel}
                  </time>
                  <span className="text-foreground flex items-center gap-2">
                    읽어보기{" "}
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            </div>
          )}
        </div>
        <div className="border-border mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t pt-5 sm:mt-16">
          <p className="text-muted text-xs">
            Development / Product State / Quality
          </p>
          <a href="#recent-posts" className="text-link">
            최근 기록으로 <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
