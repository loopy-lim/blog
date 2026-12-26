import type { Article, PostData } from "./static-data";

export function seriesPosts(posts: PostData[], series: string) {
  return posts
    .filter((post) => post.series === series)
    .sort(
      (a, b) =>
        (a.seriesOrder ?? Infinity) - (b.seriesOrder ?? Infinity) ||
        a.publishedAt.localeCompare(b.publishedAt),
    );
}

export type Station =
  | { type: "year"; year: string }
  | { type: "thread"; series: string; parts: Article[] }
  | { type: "tiles"; articles: Article[] }
  | { type: "post"; article: Article };

export function buildStations(articles: Article[]): Station[] {
  const posts = articles.map(({ post }) => post);
  const used = new Set<string>();
  const stations: Station[] = [];
  let year = "";
  for (const [index, article] of articles.entries()) {
    const { post } = article;
    if (used.has(post.id)) continue;
    const publishedYear = post.publishedAt.slice(0, 4);
    if (publishedYear !== year) {
      year = publishedYear;
      stations.push({ type: "year", year });
    }
    if (post.series) {
      const parts = seriesPosts(posts, post.series)
        .map((part) => articles.find(({ post: p }) => p.id === part.id))
        .filter((part): part is Article => !!part);
      if (parts.length > 1) {
        parts.forEach((part) => used.add(part.post.id));
        stations.push({ type: "thread", series: post.series, parts });
        continue;
      }
    }
    if (post.result) {
      const group = [article];
      const next = articles[index + 1];
      if (
        next?.post.result &&
        !next.post.series &&
        next.post.publishedAt.startsWith(year) &&
        !used.has(next.post.id)
      )
        group.push(next);
      group.forEach((part) => used.add(part.post.id));
      stations.push({ type: "tiles", articles: group });
      continue;
    }
    stations.push({ type: "post", article });
  }
  return stations;
}
