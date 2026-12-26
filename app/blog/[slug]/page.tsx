import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import {
  getArticle,
  publishedArticles,
  relatedPosts,
  type Article,
  type PostData,
} from "@/lib/static-data";
import { seriesPosts } from "@/lib/timeline";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { BlogPostingJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { PostHeader } from "@/components/blog/PostHeader";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { siteConfig } from "@/site.config";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return publishedArticles().map(({ post }) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const { title, description, publishedAt, tags } = article.post;
  const image = `${siteConfig.url}/images/og/${slug}.jpg`;
  return {
    title,
    description,
    authors: [{ name: siteConfig.author }],
    keywords: tags,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: publishedAt,
      tags,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    alternates: { canonical: `${siteConfig.url}/blog/${slug}/` },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const { post, body } = article;
  const articles = publishedArticles();
  const current = articles.find(({ post: { id } }) => id === post.id);
  if (!current) notFound();
  const posts = articles.map(({ post: data }) => data);
  const { title, description, publishedAt, series } = post;
  const parts = series
    ? seriesPosts(posts, series)
        .map((part) => articles.find(({ post: data }) => data.id === part.id))
        .filter((part): part is Article => !!part)
    : [];
  const position = parts.findIndex((part) => part.post.id === post.id);
  const related =
    parts.length > 1
      ? [parts[position + 1]?.post, parts[position - 1]?.post].filter(
          (part): part is PostData => !!part,
        )
      : relatedPosts(posts, post);
  const url = `${siteConfig.url}/blog/${slug}/`;
  return (
    <div className="page-width max-w-[60rem] pt-5 pb-16 sm:pt-10">
      <BlogPostingJsonLd
        {...{
          title,
          description,
          publishedAt,
          url,
          author: siteConfig.author,
          images: [`${siteConfig.url}/images/og/${slug}.jpg`],
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "홈", url: siteConfig.url },
          { name: "글", url: `${siteConfig.url}/blog/` },
          { name: title, url },
        ]}
      />
      <Link href="/blog" className="text-link mb-4">
        <ChevronLeft size={16} aria-hidden="true" />
        전체 글
      </Link>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_200px] xl:gap-16">
        <article className="mx-auto w-full max-w-[44rem] min-w-0">
          <PostHeader
            post={post}
            minutes={current.minutes}
            parts={parts}
          />
          <div className="mb-8 lg:hidden">
            <TableOfContents collapsible />
          </div>
          <div className="article-content">
            <ArticleBody source={body} />
          </div>
          <RelatedPosts
            posts={related}
            nextId={parts[position + 1]?.post.id}
            series={parts.length > 1 ? series : undefined}
          />
          <Link href="/blog" className="text-link mt-10">
            <ChevronLeft size={16} aria-hidden="true" />
            목록으로 돌아가기
          </Link>
        </article>
        <aside className="sticky top-24 hidden max-h-[calc(100vh-8rem)] overflow-y-auto lg:block">
          <TableOfContents />
        </aside>
      </div>
    </div>
  );
}
