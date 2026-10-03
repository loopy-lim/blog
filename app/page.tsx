import { Hero } from "@/components/Hero";
import { Contact } from "@/components/Contact";
import { RecentPosts } from "@/components/RecentPosts";
import { getStaticDatabase } from "@/lib/static-data";
import { formatDateString } from "@/lib/utils";
import { siteConfig } from "@/site.config";
import type { Metadata } from "next";
import { getLocalImagePath } from "@/lib/image-utils";

export const metadata: Metadata = {
  title: `${siteConfig.author} | 개발자 기술 블로그`,
  description: siteConfig.description,
  keywords: [
    siteConfig.author,
    "개발자",
    "기술 블로그",
    "React",
    "Flutter",
    "성능 최적화",
    "CI/CD",
  ],
  openGraph: {
    title: `${siteConfig.author} | 개발자 기술 블로그`,
    description: siteConfig.description,
    url: siteConfig.url,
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
    title: `${siteConfig.author} | 개발자 기술 블로그`,
    description: siteConfig.description,
    images: ["/images/og/default.jpg"],
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

// 포스트 타입 정의
interface BlogPost {
  id: string;
  title: string;
  description?: string;
  slug: string;
  publishedAt?: string;
  publishedAtLabel?: string;
  tags?: string[];
  coverImage?: string;
}

async function getRecentPosts(): Promise<BlogPost[]> {
  try {
    const blogData = await getStaticDatabase();
    const posts = blogData.posts.slice(0, 3);

    return posts.map((post) => ({
      id: post.id,
      title: post.title,
      description: post.description,
      slug: post.slug,
      publishedAt: post.publishedAt,
      publishedAtLabel: post.publishedAt
        ? formatDateString(post.publishedAt)
        : "Recent",
      tags: post.tags,
      coverImage: post.coverImage
        ? getLocalImagePath(post.coverImage)
        : undefined,
    }));
  } catch (error) {
    console.error("Error loading recent posts:", error);
    return [];
  }
}

export default async function Home() {
  let recentPosts: BlogPost[] = [];

  try {
    recentPosts = await getRecentPosts();
  } catch (error) {
    console.error("Error loading recent posts:", error);
  }

  return (
    <div>
      <Hero latestPost={recentPosts[0]} />
      <RecentPosts posts={recentPosts} />
      <Contact />
    </div>
  );
}
