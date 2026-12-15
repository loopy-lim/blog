import Link from "next/link";

export interface PostSummary {
  id: string;
  title: string;
  slug: string;
  description?: string;
  publishedAt?: string;
  publishedAtLabel?: string;
  tags?: string[];
  coverImage?: string;
  category?: string;
  series?: string;
}

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="border-b">
      <Link
        href={`/blog/${post.slug}`}
        className="group grid gap-2 py-6 sm:grid-cols-[7rem_1fr] sm:gap-6 sm:py-8"
      >
        <time
          className="text-muted pt-1 text-sm tabular-nums"
          dateTime={post.publishedAt}
        >
          {post.publishedAtLabel}
        </time>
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
            {[post.category, post.series, ...(post.tags ?? [])]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      </Link>
    </article>
  );
}
