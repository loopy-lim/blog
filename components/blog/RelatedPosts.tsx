import Link from "next/link";
import type { PostData } from "@/lib/static-data";

interface RelatedPostsProps {
  posts: PostData[];
  series?: string;
  nextId?: string;
}

export function RelatedPosts({ posts, series, nextId }: RelatedPostsProps) {
  if (!posts.length) return null;
  return (
    <nav aria-label="이어서 읽기" className="mt-16 border-t pt-7">
      <h2 className="mb-2 text-xl font-bold tracking-tight">
        {series ?? "이어서 읽기"}
      </h2>
      {posts.map((post) => (
        <Link
          key={post.id}
          href={`/blog/${post.slug}`}
          className="hover:text-accent flex items-baseline gap-4 border-b py-4"
        >
          {series && (
            <span className="text-muted shrink-0 text-sm">
              {post.id === nextId ? "다음 편" : "이전 편"}
            </span>
          )}
          <span className="min-w-0 wrap-anywhere">{post.title}</span>
        </Link>
      ))}
    </nav>
  );
}
