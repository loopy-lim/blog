import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  getStaticPostBySlug,
  getStaticAllPostSlugs,
  getRelatedPosts,
} from "@/lib/static-data";
import { NotionContent } from "@/components/blog/NotionContent";
import { BlogPostingJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { ReadingTools } from "@/components/blog/ReadingTools";
import { DotCluster } from "@/components/ui/DotCluster";
import { PostImage } from "@/components/blog/PostImage";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import Link from "next/link";
import { formatDateString } from "@/lib/utils";
import { getLocalImagePath } from "@/lib/image-utils";
import { siteConfig } from "@/site.config";
import { ChevronLeft } from "lucide-react";

function toAbsoluteSiteUrl(urlOrPath: string): string {
  try {
    return new URL(urlOrPath, siteConfig.url).toString();
  } catch {
    return `${siteConfig.url}${urlOrPath.startsWith("/") ? "" : "/"}${urlOrPath}`;
  }
}

function safeGetLocalImagePath(
  imageUrl: string | null | undefined,
): string | null {
  if (!imageUrl) return null;
  try {
    return getLocalImagePath(imageUrl);
  } catch (error) {
    console.error("Error resolving cover image path:", imageUrl, error);
    return null;
  }
}

export async function generateStaticParams() {
  try {
    return await getStaticAllPostSlugs();
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  try {
    const { slug } = await params;
    const post = await getStaticPostBySlug(slug);
    if (!post) return {};

    const title = post.title || "Untitled";
    const description = post.description || "";
    const ogImageUrl = `${siteConfig.url}/images/og/${slug}.jpg`;

    return {
      title,
      description,
      authors: [{ name: siteConfig.author }],
      keywords: post.tags?.join(", "),
      openGraph: {
        title,
        description,
        type: "article",
        publishedTime: post.publishedAt,
        tags: post.tags,
        images: [{ url: ogImageUrl, width: 1200, height: 630, alt: title }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [ogImageUrl],
      },
      alternates: {
        canonical: `${siteConfig.url}/blog/${slug}/`,
      },
    };
  } catch {
    return {};
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  try {
    const { slug } = await params;
    const post = await getStaticPostBySlug(slug);
    if (!post) notFound();

    const title = post.title || "Untitled";
    const publishedAt = post.publishedAt;
    const tags = post.tags || [];
    const coverUrl = post.coverImage;
    const localCoverImage = safeGetLocalImagePath(coverUrl);
    const jsonLdImage = localCoverImage
      ? toAbsoluteSiteUrl(localCoverImage)
      : null;

    const relatedPosts = (await getRelatedPosts(slug, tags, 4)).map(
      (relatedPost) => ({
        ...relatedPost,
        coverImage: relatedPost.coverImage
          ? (safeGetLocalImagePath(relatedPost.coverImage) ?? undefined)
          : undefined,
      }),
    );

    const jsonLdData = {
      title,
      description: post.description || "",
      publishedAt: publishedAt || new Date().toISOString(),
      author: siteConfig.author,
      images: jsonLdImage ? [jsonLdImage] : [],
      url: `${siteConfig.url}/blog/${slug}/`,
    };

    const breadcrumbData = [
      { name: "Home", url: siteConfig.url },
      { name: "Blog", url: `${siteConfig.url}/blog/` },
      { name: title, url: `${siteConfig.url}/blog/${slug}/` },
    ];

    return (
      <div className="min-h-screen">
        <BlogPostingJsonLd {...jsonLdData} />
        <BreadcrumbJsonLd items={breadcrumbData} />
        <ReadingProgress key={slug} />

        <div className="page-width py-10 sm:py-16">
          <Link href="/blog" className="text-link mb-8">
            <ChevronLeft size={16} aria-hidden="true" /> 모든 기록
          </Link>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_200px] xl:gap-16">
            <article className="max-w-3xl min-w-0">
              <header className="border-border mb-10 border-b pb-10 sm:mb-12">
                {localCoverImage && (
                  <div className="border-border mb-8 aspect-[16/6] overflow-hidden rounded-xl border">
                    <PostImage
                      key={localCoverImage}
                      src={localCoverImage}
                      eager
                    />
                  </div>
                )}
                <div className="text-muted mb-4 flex flex-wrap items-center gap-3 text-xs">
                  <DotCluster />
                  <time dateTime={publishedAt}>
                    {publishedAt ? formatDateString(publishedAt) : "최근 기록"}
                  </time>
                  {tags.length > 0 && <span aria-hidden="true">·</span>}
                  <span>{tags.join(" / ")}</span>
                </div>
                <h1 className="text-3xl leading-[1.4] font-bold tracking-tight sm:text-4xl">
                  {title}
                </h1>
                {post.description && (
                  <p className="text-muted mt-5 text-base leading-relaxed">
                    {post.description}
                  </p>
                )}
                <ReadingTools key={slug} />
              </header>
              <div className="mb-8 lg:hidden">
                <TableOfContents collapsible />
              </div>
              <div className="article-content border-border bg-surface rounded-xl border p-5 sm:p-8">
                <Suspense fallback={<PostSkeleton />}>
                  <NotionContent pageId={post.id} />
                </Suspense>
              </div>
              <RelatedPosts posts={relatedPosts} />
              <Link href="/blog" className="text-link mt-10">
                <ChevronLeft size={16} aria-hidden="true" /> 목록으로 돌아가기
              </Link>
            </article>
            <aside className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto lg:block">
              <TableOfContents />
            </aside>
          </div>
        </div>
      </div>
    );
  } catch {
    notFound();
  }
}

function PostSkeleton() {
  return (
    <div className="w-full animate-pulse space-y-10">
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-surface-alt h-4 w-full rounded-md"></div>
        ))}
      </div>
      <div className="bg-surface-alt h-64 w-full rounded-xl"></div>
    </div>
  );
}
