import { publishedArticles } from "@/lib/static-data";
import { TimelineHome } from "@/components/blog/TimelineHome";
import { siteConfig } from "@/site.config";

export const metadata = {
  title: `${siteConfig.author} | 개발자 기술 블로그`,
  description: siteConfig.description,
  alternates: { canonical: siteConfig.url },
};

export default function Home() {
  return <TimelineHome articles={publishedArticles()} />;
}
