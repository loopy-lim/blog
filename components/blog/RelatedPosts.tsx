import Link from "next/link";
import { formatDateString } from "@/lib/utils";
import type { PostData } from "@/lib/static-data";
import { PostImage } from "./PostImage";
import { DotCluster } from "@/components/ui/DotCluster";

interface RelatedPostsProps {
  posts: PostData[];
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <div className="border-border mt-16 border-t pt-8">
      <h3 className="text-muted mb-6 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
        <DotCluster />
        이어서 읽기
      </h3>
      <div className="grid gap-6 sm:grid-cols-2">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="dot-card group hover:bg-surface-alt hover:border-border relative flex flex-col gap-4 rounded-xl border border-transparent p-4 transition-colors"
          >
            {/* Compact Thumbnail */}
            {post.coverImage && (
              <div className="bg-surface-alt border-border relative aspect-[21/9] w-full shrink-0 overflow-hidden rounded-lg border">
                <PostImage key={post.coverImage} src={post.coverImage} />
              </div>
            )}

            {/* Info */}
            <div className="min-w-0 flex-1">
              <div className="text-muted mb-1 text-xs font-bold tracking-wider uppercase tabular-nums">
                {post.publishedAt
                  ? formatDateString(post.publishedAt)
                  : "Recent"}
              </div>
              <h4 className="dot-card-title text-foreground line-clamp-2 text-[15px] leading-snug font-bold tracking-tight break-keep transition-opacity group-hover:underline">
                {post.title}
              </h4>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
