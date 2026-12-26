import type { Article, PostData } from "./static-data";

export type SeriesCatalog = Record<string, readonly [string, ...string[]]>;
export type SeriesMembership = { title: string; position: number };
export type Series = { title: string; parts: Article[] };
export type SeriesNavigation = Series & {
  position: number;
  previous?: PostData;
  next?: PostData;
};

export function indexSeries(
  catalog: SeriesCatalog,
  posts: Pick<PostData, "slug" | "category">[],
) {
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  const membership = new Map<string, SeriesMembership>();
  for (const [title, slugs] of Object.entries(catalog)) {
    if (!title.trim()) throw new Error("Empty series title");
    const category = bySlug.get(slugs[0])?.category;
    for (const [index, slug] of slugs.entries()) {
      const post = bySlug.get(slug);
      if (!post)
        throw new Error(`Missing published article in ${title}: ${slug}`);
      if (membership.has(slug))
        throw new Error(`Duplicate series article: ${slug}`);
      if (post.category !== category)
        throw new Error(`Mixed categories in ${title}: ${slug}`);
      membership.set(slug, { title, position: index + 1 });
    }
  }
  return membership;
}

export function groupSeries(articles: Article[]) {
  const groups = new Map<string, Series>();
  for (const article of articles) {
    const { series } = article.post;
    if (!series) continue;
    const group = groups.get(series.title);
    if (group) group.parts.push(article);
    else groups.set(series.title, { title: series.title, parts: [article] });
  }
  for (const { title, parts } of groups.values()) {
    parts.sort(
      (a, b) => (a.post.series?.position ?? 0) - (b.post.series?.position ?? 0),
    );
    if (parts.some(({ post }, index) => post.series?.position !== index + 1))
      throw new Error(`Invalid reading order in ${title}`);
  }
  return groups;
}

export function seriesNavigation(
  articles: Article[],
  post: PostData,
): SeriesNavigation | undefined {
  if (!post.series) return;
  const { title, position } = post.series;
  const series = groupSeries(articles).get(title);
  if (!series || series.parts[position - 1]?.post.slug !== post.slug)
    throw new Error(`Article not found in ${title}: ${post.slug}`);
  if (series.parts.length < 2) return;
  return {
    ...series,
    position,
    previous: series.parts[position - 2]?.post,
    next: series.parts[position]?.post,
  };
}
