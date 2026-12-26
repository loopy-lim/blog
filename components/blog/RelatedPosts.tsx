import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { SeriesNavigation } from "@/lib/series";
import type { PostData } from "@/lib/static-data";

type RelatedPostsProps =
  | { series: SeriesNavigation; posts?: never }
  | { posts: PostData[]; series?: never };

export function RelatedPosts({ posts, series }: RelatedPostsProps) {
  const links = series
    ? [
        { post: series.next, label: "다음 편", icon: ArrowRight },
        { post: series.previous, label: "이전 편", icon: ArrowLeft },
      ]
    : posts.map((post) => ({ post, label: null, icon: null }));
  if (!links.length) return null;
  return (
    <nav aria-label="이어서 읽기" className="mt-16 border-t pt-7">
      <h2 className="mb-2 text-xl font-bold tracking-tight">
        {series?.title ?? "이어서 읽기"}
      </h2>
      {links.map(
        ({ post, label, icon: Icon }) =>
          post && (
            <Link
              key={post.id}
              href={`/blog/${post.slug}/`}
              className="hover:text-accent flex items-baseline gap-4 border-b py-4"
            >
              {Icon && (
                <span className="text-muted inline-flex shrink-0 items-center gap-1.5 text-sm">
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </span>
              )}
              <span className="min-w-0 wrap-anywhere">{post.title}</span>
            </Link>
          ),
      )}
    </nav>
  );
}
