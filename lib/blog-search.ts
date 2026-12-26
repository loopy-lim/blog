import type { PostSummary } from "@/components/blog/PostCard";

export function searchPosts<T extends PostSummary>(
  posts: T[],
  query: string,
  tag: string,
  order: "newest" | "oldest",
): T[] {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return posts
    .filter((post) => {
      if (tag && !post.tags?.includes(tag)) return false;
      const text = [
        post.title,
        post.question,
        post.description,
        post.series?.title,
        post.category,
        ...(post.tags ?? []),
      ]
        .join(" ")
        .toLocaleLowerCase();
      return words.every((word) => text.includes(word));
    })
    .sort((a, b) => {
      const aTime = Date.parse(a.publishedAt ?? "") || 0;
      const bTime = Date.parse(b.publishedAt ?? "") || 0;
      return order === "newest" ? bTime - aTime : aTime - bTime;
    });
}
