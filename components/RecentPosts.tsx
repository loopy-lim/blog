import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PostCard, type PostSummary } from "./blog/PostCard";
import { DotCluster } from "./ui/DotCluster";

export function RecentPosts({ posts }: { posts: PostSummary[] }) {
  if (!posts.length) return null;
  return (
    <section id="recent-posts" className="page-width pb-16 sm:pb-24">
      <div className="border-border flex items-center justify-between gap-4 border-b pb-5">
        <h2 className="flex items-center gap-3 text-lg font-bold tracking-tight">
          <DotCluster />
          최근 기록
        </h2>
        <Link href="/blog" className="text-link">
          모든 글 <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div>
        {posts.slice(0, 3).map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
