import { statSync, writeFileSync } from "node:fs";
import { getStaticDatabase } from "../lib/static-data";
import { siteConfig } from "../site.config";

function xml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const { posts, lastUpdated } = await getStaticDatabase();
const url = xml(siteConfig.url);
const items = posts.map((post) => {
  const link = `${url}/blog/${post.slug}`;
  const image = `/images/og/${post.slug}.jpg`;
  return `  <item>
    <title>${xml(post.title)}</title>
    <link>${link}/</link>
    <guid isPermaLink="true">${link}</guid>
    <description>${xml(post.description)}</description>
    <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>${post.tags.map((tag) => `\n    <category>${xml(tag)}</category>`).join("")}
    <enclosure url="${url}${image}" type="image/jpeg" length="${statSync("public" + image).size}"/>
  </item>`;
});
writeFileSync(
  "public/feed.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(siteConfig.title)}</title>
    <link>${url}</link>
    <description>${xml(siteConfig.description)}</description>
    <language>ko-KR</language>
    <lastBuildDate>${new Date(lastUpdated).toUTCString()}</lastBuildDate>
    <atom:link href="${url}/feed.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
  </channel>
</rss>\n`,
);
