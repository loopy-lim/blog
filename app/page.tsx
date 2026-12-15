import Link from "next/link";
import { getStaticDatabase, seriesPosts } from "@/lib/static-data";
import { siteConfig } from "@/site.config";

export const metadata = {
  title: `${siteConfig.author} | 개발자 기술 블로그`,
  description: siteConfig.description,
  alternates: { canonical: siteConfig.url },
};

export default async function Home() {
  const { posts } = await getStaticDatabase();
  const latest = posts.slice(0, 6);
  return (
    <div className="page-width max-w-[50rem] pb-24">
      <header className="pt-12 pb-10 sm:pt-16 sm:pb-14">
        <h1 className="text-[2.1rem] font-bold tracking-[-.045em] sm:text-[2.875rem]">
          개발 기록
        </h1>
        <p className="text-muted mt-3 text-base leading-7 sm:text-lg">
          프론트엔드 개발자 {siteConfig.author}입니다. 요즘은 Rust로 JavaScript
          엔진을 공부합니다.
        </p>
      </header>
      {latest.map((post, index) => {
        const first =
          post.series &&
          latest.findIndex((p) => p.series === post.series) === index
            ? seriesPosts(posts, post.series)[0]
            : null;
        return (
          <article
            key={post.id}
            className="grid gap-3 border-t py-7 sm:grid-cols-[20%_1fr] sm:py-9"
          >
            <time
              className="text-muted font-mono text-[13px] sm:pt-2"
              dateTime={post.publishedAt}
            >
              {post.publishedAt.replaceAll("-", ".")}
            </time>
            <div className="min-w-0">
              <Link className="group block" href={`/blog/${post.slug}`}>
                <h2 className="group-hover:text-accent text-[1.375rem] leading-snug font-bold tracking-[-.035em] transition-colors sm:text-[1.625rem]">
                  {post.title}
                </h2>
                <p className="text-muted mt-2 max-w-[35rem] text-base leading-[1.75] sm:text-[17px]">
                  {post.description}
                </p>
              </Link>
              {first && first !== post && (
                <Link
                  href={`/blog/${first.slug}`}
                  className="text-accent mt-3 inline-block py-1 text-sm hover:underline"
                >
                  연재 처음부터 읽기 →
                </Link>
              )}
            </div>
          </article>
        );
      })}
      <div className="border-t pt-6 text-right">
        <Link href="/blog" className="text-link">
          전체 글 {posts.length}편 보기 →
        </Link>
      </div>
    </div>
  );
}
