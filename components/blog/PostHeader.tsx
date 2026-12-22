import { ReadingTools } from "@/components/blog/ReadingTools";
import { ThreadStrip } from "@/components/blog/ThreadStrip";
import { formatDateString } from "@/lib/utils";
import type { Article, PostData } from "@/lib/static-data";

interface PostHeaderProps {
  post: PostData;
  minutes: number;
  parts: Article[];
}

export function PostHeader({ post, minutes, parts }: PostHeaderProps) {
  const { title, publishedAt, series, category, tags } = post;
  const inSeries = parts.length > 1;
  const position = parts.findIndex((part) => part.post.id === post.id);
  return (
    <header className="mb-7 border-b pb-4 sm:mb-10">
      <div className="text-muted mb-4 flex flex-wrap items-center gap-3 text-sm">
        {inSeries && series ? (
          <span className="text-accent">
            {series} · {position + 1}편
          </span>
        ) : (
          category && <span>{category}</span>
        )}
        <time dateTime={publishedAt}>{formatDateString(publishedAt)}</time>
        {!inSeries && tags.length > 0 && <span>{tags.join(" · ")}</span>}
      </div>
      <h1 className="text-[1.8rem] leading-[1.35] font-bold tracking-[-.035em] text-balance sm:text-[2.5rem]">
        {title}
      </h1>
      <ReadingTools minutes={minutes} />
      {inSeries && series && (
        <div className="mt-6 border-t pt-5">
          <details className="border-border bg-surface rounded-lg border lg:hidden">
            <summary className="min-h-11 px-4 py-3 text-sm font-bold">
              연재 순서 · {parts.length}편
            </summary>
            <div className="px-4 pb-4">
              <ThreadStrip
                series={series}
                parts={parts}
                currentId={post.id}
                framed={false}
                layout="stack"
              />
            </div>
          </details>
          <div className="hidden lg:block">
            <ThreadStrip
              series={series}
              parts={parts}
              currentId={post.id}
              layout="stack"
            />
          </div>
        </div>
      )}
    </header>
  );
}
