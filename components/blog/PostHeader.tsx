import { Layers } from "lucide-react";
import { ReadingTools } from "@/components/blog/ReadingTools";
import { ThreadStrip } from "@/components/blog/ThreadStrip";
import { ArticleDisclosure } from "./ArticleDisclosure";
import { formatDateString } from "@/lib/utils";
import type { SeriesNavigation } from "@/lib/series";
import type { PostData } from "@/lib/static-data";

interface PostHeaderProps {
  post: PostData;
  minutes: number;
  series?: SeriesNavigation;
}

export function PostHeader({ post, minutes, series }: PostHeaderProps) {
  const { title, publishedAt, category, tags } = post;
  return (
    <header className="mb-7 border-b pb-4 sm:mb-10">
      <div className="text-muted mb-4 flex flex-wrap items-center gap-3 text-sm">
        {series ? (
          <span className="text-accent">
            {series.title} · {series.position}편
          </span>
        ) : (
          category && <span>{category}</span>
        )}
        <time dateTime={publishedAt}>{formatDateString(publishedAt)}</time>
        {!series && tags.length > 0 && <span>{tags.join(" · ")}</span>}
      </div>
      <h1 className="text-[1.8rem] leading-[1.35] font-bold tracking-[-.035em] text-balance sm:text-[2.5rem]">
        {title}
      </h1>
      <ReadingTools minutes={minutes} />
      {series && <SeriesPanel series={series} />}
    </header>
  );
}

function SeriesPanel({ series }: { series: SeriesNavigation }) {
  const progress = (
    <span className="text-muted text-xs font-medium tabular-nums">
      {series.parts.length}편 중{" "}
      <span className="text-accent">{series.position}편</span>
    </span>
  );
  const links = <ThreadStrip series={series} />;
  return (
    <div className="mt-5">
      <div className="lg:hidden">
        <ArticleDisclosure icon={Layers} title="연재 순서" meta={progress}>
          {links}
        </ArticleDisclosure>
      </div>
      <div className="bg-surface hidden rounded-xl border px-5 pb-3 lg:block">
        <h2 className="mb-1 flex items-center gap-2.5 border-b py-3 text-sm font-semibold">
          <Layers size={18} className="text-accent" aria-hidden="true" />
          <span className="grow">연재 순서</span>
          {progress}
        </h2>
        {links}
      </div>
    </div>
  );
}
