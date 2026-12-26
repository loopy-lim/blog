import Link from "next/link";
import type { SeriesMembership } from "@/lib/series";

export interface PostSummary {
  id: string;
  title: string;
  slug: string;
  description?: string;
  question?: string;
  publishedAt?: string;
  tags?: string[];
  category?: string;
  series?: SeriesMembership;
  minutes?: number;
}

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="border-b">
      <Link
        href={`/blog/${post.slug}`}
        className="group grid gap-2 py-6 sm:grid-cols-[7rem_1fr] sm:gap-6 sm:py-8"
      >
        <p className="text-muted flex flex-wrap gap-x-2 pt-1 font-mono text-[0.8125rem] tabular-nums sm:block">
          <time dateTime={post.publishedAt} className="text-foreground">
            {post.publishedAt?.replaceAll("-", ".")}
          </time>
          {post.minutes && (
            <span className="sm:mt-0.5 sm:block">{post.minutes}분</span>
          )}
        </p>
        <div className="min-w-0">
          <h3 className="group-hover:text-accent text-xl leading-snug font-bold tracking-tight transition-colors">
            {post.title}
          </h3>
          {post.description && (
            <p className="text-muted mt-2 line-clamp-2 text-[15px] leading-7">
              {post.description}
            </p>
          )}
          <p className="text-muted mt-3 text-xs empty:hidden">
            {[post.category, post.series?.title, ...(post.tags ?? [])]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      </Link>
    </article>
  );
}
