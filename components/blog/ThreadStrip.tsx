import Link from "next/link";
import type { Article } from "@/lib/static-data";

interface ThreadStripProps {
  series: string;
  parts: Article[];
  currentId?: string;
  latestId?: string;
  titled?: boolean;
  framed?: boolean;
  layout: "responsive" | "stack";
}

export function ThreadStrip({
  series,
  parts,
  currentId,
  latestId,
  titled = false,
  framed = true,
  layout,
}: ThreadStripProps) {
  const columns = layout === "responsive";
  return (
    <nav
      aria-label="연재 순서"
      className={
        framed ? "border-border bg-surface rounded-xl border p-5 sm:p-6" : undefined
      }
    >
      {titled && (
        <p className="text-sm font-bold tracking-tight">
          {series}
          <span className="text-muted ml-2 text-xs font-normal">
            {parts.length}편
          </span>
        </p>
      )}
      <ol
        className={`relative ${titled ? "mt-4" : ""} ${
          columns ? "lg:grid lg:grid-cols-3 lg:gap-x-6" : ""
        }`}
      >
        <span
          aria-hidden="true"
          className={`bg-border absolute top-4 bottom-4 left-[13.5px] w-px ${
            columns ? "lg:hidden" : ""
          }`}
        />
        {columns && (
          <span
            aria-hidden="true"
            className="bg-border absolute inset-x-[14px] top-[13.5px] hidden h-px lg:block"
          />
        )}
        {parts.map((article, index) => {
          const { post, minutes } = article;
          const isCurrent = post.id === currentId;
          const isLatest = post.id === latestId;
          return (
            <li
              key={post.id}
              className={`relative pb-4 last:pb-0 ${
                columns ? "lg:pb-0" : "lg:pb-1"
              }`}
            >
              <Link
                href={`/blog/${post.slug}`}
                aria-current={isCurrent ? "page" : undefined}
                className={`group relative grid grid-cols-[1.75rem_1fr] gap-x-3 ${
                  columns ? "lg:mt-3" : "lg:grid-cols-[1.75rem_5.25rem_1fr] lg:py-2"
                }`}
              >
                <span
                  className={`relative z-10 grid size-7 place-items-center rounded-full border font-mono text-xs ${
                    isCurrent || isLatest
                      ? "border-accent bg-accent text-background"
                      : "border-border bg-surface text-muted"
                  }`}
                >
                  {index + 1}
                </span>
                {!columns && (
                  <time
                    dateTime={post.publishedAt}
                    className="text-muted hidden pt-1.5 font-mono text-xs tabular-nums lg:block"
                  >
                    {post.publishedAt.replaceAll("-", ".")}
                  </time>
                )}
                <span
                  className={`min-w-0 pt-1 text-sm leading-snug font-semibold tracking-[-.01em] transition-colors lg:line-clamp-2 ${
                    columns ? "" : "lg:col-start-3 lg:row-start-1"
                  } ${
                    currentId && !isCurrent
                      ? "text-muted group-hover:text-foreground"
                      : "text-foreground group-hover:text-accent"
                  }`}
                >
                  {post.title}
                </span>
                <span
                  className={`text-muted mt-1.5 flex flex-wrap gap-x-2 col-start-2 font-mono text-xs tabular-nums ${
                    columns ? "" : "lg:hidden"
                  }`}
                >
                  <time dateTime={post.publishedAt}>
                    {post.publishedAt.replaceAll("-", ".")}
                  </time>
                  <span>{minutes}분</span>
                  {isLatest && (
                    <span className="text-accent font-sans font-medium">
                      최근 기록
                    </span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
