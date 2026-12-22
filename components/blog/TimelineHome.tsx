import Link from "next/link";
import { Change } from "@/components/blog/Change";
import { ThreadStrip } from "@/components/blog/ThreadStrip";
import { buildStations, type Station } from "@/lib/timeline";
import type { Article } from "@/lib/static-data";
import { siteConfig } from "@/site.config";

const RAIL = "left-[calc(0.5rem-0.5px)]";

export function TimelineHome({ articles }: { articles: Article[] }) {
  const stations = buildStations(articles);
  return (
    <div className="page-width max-w-[60rem] pb-24">
      <header className="pt-10 pb-8 sm:pt-14 sm:pb-10">
        <h1 className="text-[2.125rem] font-bold tracking-[-.045em] sm:text-[2.875rem]">
          개발 기록
        </h1>
        <p className="text-muted mt-3 max-w-[42rem] text-base leading-7 sm:text-lg">
          프론트엔드 개발자 {siteConfig.author}입니다. 요즘은 Rust로
          JavaScript 엔진을 공부합니다.
        </p>
      </header>
      <ol>
        {stations.map((station, index) => (
          <StationRow
            key={station.type === "year" ? station.year : index}
            station={station}
            latestId={articles[0]?.post.id}
            isFirst={index === 0}
            isLast={index === stations.length - 1}
          />
        ))}
      </ol>
    </div>
  );
}

function StationRow({
  station,
  latestId,
  isFirst,
  isLast,
}: {
  station: Station;
  latestId?: string;
  isFirst: boolean;
  isLast: boolean;
}) {
  return (
    <li className="grid grid-cols-[2rem_1fr]">
      <span aria-hidden="true" className="relative">
        <span
          className={`bg-border absolute w-px ${RAIL} ${
            isFirst ? "top-10" : "top-0"
          } ${isLast ? "h-6" : "bottom-0"}`}
        />
        {station.type === "year" && (
          <span className={`bg-background absolute top-9 size-2 border ${RAIL}`} />
        )}
        {station.type === "post" && (
          <span
            className={`bg-background absolute top-[19px] size-2.5 rounded-full border border-muted ${RAIL}`}
          />
        )}
        {station.type === "tiles" && (
          <span className={`bg-accent absolute top-[26px] size-3 rounded-full ${RAIL}`} />
        )}
        {station.type === "thread" && (
          <span
            className={`bg-background border-accent absolute top-[27px] size-3.5 rounded-full border-[3px] ${RAIL}`}
          />
        )}
      </span>
      {station.type === "year" && (
        <p className="text-muted pt-8 font-mono text-xs">{station.year}</p>
      )}
      {station.type === "thread" && (
        <div className="pb-5">
          <ThreadStrip
            series={station.series}
            parts={station.parts}
            latestId={latestId}
            titled
            layout="responsive"
          />
        </div>
      )}
      {station.type === "tiles" && (
        <div
          className={`grid gap-4 ${
            station.articles.length > 1 ? "sm:grid-cols-2" : ""
          }`}
        >
          {station.articles.map((article) => (
            <ResultTile key={article.post.id} article={article} />
          ))}
        </div>
      )}
      {station.type === "post" && (
        <PostStation article={station.article} latestId={latestId} />
      )}
    </li>
  );
}

function Meta({ article, latestId }: { article: Article; latestId?: string }) {
  const { post, minutes } = article;
  return (
    <p className="text-muted flex flex-wrap gap-x-2 font-mono text-xs tabular-nums">
      <time dateTime={post.publishedAt}>
        {post.publishedAt.replaceAll("-", ".")}
      </time>
      {post.category && <span>{post.category}</span>}
      <span>{minutes}분</span>
      {post.id === latestId && (
        <span className="text-accent font-sans font-medium">최근 기록</span>
      )}
    </p>
  );
}

function ResultTile({ article }: { article: Article }) {
  const { post } = article;
  const { result } = post;
  if (!result) return null;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group border-border bg-surface hover:border-accent/60 block rounded-xl border p-5 transition-colors sm:p-6"
    >
      <Meta article={article} />
      <h2 className="group-hover:text-accent mt-2 text-lg leading-snug font-bold tracking-tight transition-colors">
        {post.title}
      </h2>
      <div className="mt-6">
        <Change
          size="tile"
          label={result.label}
          before={result.before}
          after={result.after}
        />
      </div>
      {post.description && (
        <p className="text-muted mt-5 text-sm leading-relaxed">
          {post.description}
        </p>
      )}
    </Link>
  );
}

function PostStation({
  article,
  latestId,
}: {
  article: Article;
  latestId?: string;
}) {
  const { post } = article;
  return (
    <Link href={`/blog/${post.slug}`} className="group block py-4">
      <Meta article={article} latestId={latestId} />
      <h2 className="group-hover:text-accent mt-1.5 text-[1.125rem] leading-snug font-semibold tracking-[-.02em] transition-colors sm:text-lg">
        {post.title}
      </h2>
      {post.series && (
        <p className="text-accent mt-1 text-xs font-medium">{post.series}</p>
      )}
      {post.description && (
        <p className="text-muted mt-1.5 max-w-[42rem] text-sm leading-relaxed">
          {post.description}
        </p>
      )}
    </Link>
  );
}
