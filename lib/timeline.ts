import { groupSeries, type Series } from "./series";
import type { Article } from "./static-data";

export type Station =
  | { type: "year"; year: string }
  | { type: "thread"; series: Series }
  | { type: "tiles"; articles: Article[] }
  | { type: "post"; article: Article };

export function buildStations(articles: Article[]): Station[] {
  const groups = groupSeries(articles);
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
    const series = post.series && groups.get(post.series.title);
    if (series && series.parts.length > 1) {
      series.parts.forEach((part) => used.add(part.post.id));
      stations.push({ type: "thread", series });
      continue;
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
