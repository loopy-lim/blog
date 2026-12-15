import { Suspense } from "react";
import { getStaticDatabase } from "@/lib/static-data";
import { BlogArchive } from "@/components/blog/BlogArchive";
import { formatDateString } from "@/lib/utils";
import { siteConfig } from "@/site.config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "기술적인 도전, 배움의 기록, 그리고 일상의 생각들을 공유합니다.",
  openGraph: {
    title: `Blog | ${siteConfig.title}`,
    description:
      "기술적인 도전, 배움의 기록, 그리고 일상의 생각들을 공유합니다.",
    url: `${siteConfig.url}/blog/`,
    siteName: siteConfig.title,
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/images/og/default.jpg",
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog | ${siteConfig.title}`,
    description:
      "기술적인 도전, 배움의 기록, 그리고 일상의 생각들을 공유합니다.",
    images: ["/images/og/default.jpg"],
  },
  alternates: {
    canonical: `${siteConfig.url}/blog/`,
  },
};

export default async function BlogPage() {
  return (
    <div className="page-width max-w-[56rem] py-12 sm:py-16">
      <div>
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">전체 글</h1>
        </header>

        <Suspense fallback={<PostListSkeleton />}>
          <PostList />
        </Suspense>
      </div>
    </div>
  );
}

function PostListSkeleton() {
  return (
    <div
      className="space-y-6"
      aria-label="글 목록 불러오는 중"
      aria-busy="true"
    >
      {[...Array(6)].map((_, i) => (
        <div key={i} className="border-border animate-pulse border-b py-6">
          <div className="bg-surface-alt mb-4 h-5 w-3/4 rounded" />
          <div className="bg-surface-alt mb-2 h-3 w-full rounded" />
          <div className="bg-surface-alt h-3 w-5/6 rounded" />
        </div>
      ))}
    </div>
  );
}

async function PostList() {
  try {
    const blogData = await getStaticDatabase();

    return (
      <BlogArchive
        posts={blogData.posts.map((post) => ({
          id: post.id,
          title: post.title,
          slug: post.slug,
          description: post.description,
          tags: post.tags,
          category: post.category,
          series: post.series,
          publishedAt: post.publishedAt,
          publishedAtLabel: post.publishedAt
            ? formatDateString(post.publishedAt)
            : "Recent",
        }))}
      />
    );
  } catch (error) {
    console.error("Error loading posts:", error);
    return (
      <div className="border-border border-t py-20 text-center" role="alert">
        <p className="text-foreground text-lg font-bold">
          글 목록을 불러오지 못했습니다.
        </p>
        <p className="text-muted mt-2 text-sm">잠시 후 다시 방문해 주세요.</p>
      </div>
    );
  }
}
