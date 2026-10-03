import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PostImage } from "./PostImage";

export interface PostSummary {
  id: string;
  title: string;
  slug: string;
  description?: string;
  publishedAt?: string;
  publishedAtLabel?: string;
  tags?: string[];
  coverImage?: string;
}

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="group border-border border-b last:border-0">
      <Link
        href={`/blog/${post.slug}`}
        className={`dot-card relative grid items-center gap-5 rounded-lg py-7 transition-colors sm:gap-8 sm:py-8 ${post.coverImage ? "sm:grid-cols-[1fr_200px]" : "grid-cols-[1fr_20px]"}`}
      >
        <div className="min-w-0 flex-1">
          <div className="text-muted mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <time dateTime={post.publishedAt}>
              {post.publishedAtLabel || "최근 기록"}
            </time>
            {post.tags?.length ? <span aria-hidden="true">·</span> : null}
            <span>{post.tags?.slice(0, 2).join(" / ")}</span>
          </div>
          <h3 className="dot-card-title decoration-foreground/40 text-lg leading-relaxed font-bold tracking-tight underline-offset-4 group-hover:underline sm:text-xl">
            {post.title}
          </h3>
          {post.description && (
            <p className="text-muted mt-2 line-clamp-2 text-sm leading-relaxed">
              {post.description}
            </p>
          )}
        </div>
        {post.coverImage ? (
          <div className="border-border relative aspect-[16/9] overflow-hidden rounded-lg border sm:aspect-[4/3]">
            <PostImage key={post.coverImage} src={post.coverImage} />
          </div>
        ) : (
          <ArrowUpRight
            size={20}
            aria-hidden="true"
            className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        )}
      </Link>
    </article>
  );
}
