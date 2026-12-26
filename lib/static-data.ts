import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { parse } from "yaml";
import { z } from "zod";
import { seriesCatalog } from "../content/series";
import { readingMinutes } from "./reading-time";
import { indexSeries, type SeriesMembership } from "./series";

const metadata = z
  .object({
    id: z.string().min(1),
    slug: z
      .string()
      .regex(/^[a-zA-Z0-9_-]+$/)
      .refine(
        (slug) => !["default", "index"].includes(slug),
        "Reserved output name",
      ),
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    publishedAt: z.iso.date(),
    tags: z.array(z.string()).default([]),
    category: z.string().optional(),
    question: z.string().trim().min(1).optional(),
    draft: z.boolean().optional(),
    result: z
      .object({
        label: z.string().trim().min(1),
        before: z.string().trim().min(1),
        after: z.string().trim().min(1),
      })
      .strict()
      .optional(),
  })
  .strict();

export type PostData = z.infer<typeof metadata> & { series?: SeriesMembership };
export type Article = { post: PostData; minutes: number };
const root = path.join(process.cwd(), "content");

export function parseArticle(slug: string, source: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`Missing frontmatter: ${slug}`);
  const post = metadata.parse({ id: slug, ...parse(match[1]), slug });
  const body = match[2].trim();
  if (!post.draft && !body) throw new Error(`Empty article: ${slug}`);
  return { post, body };
}

const articles = cache(() => {
  const entries = readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map(({ name }) =>
      parseArticle(
        name,
        readFileSync(path.join(root, name, "index.mdx"), "utf8"),
      ),
    )
    .filter(({ post }) => !post.draft)
    .sort((a, b) => b.post.publishedAt.localeCompare(a.post.publishedAt));
  if (!entries.length) throw new Error("No published articles");
  const ids = new Set(entries.map(({ post }) => post.id));
  if (ids.size !== entries.length) throw new Error("Duplicate article id");
  const memberships = indexSeries(
    seriesCatalog,
    entries.map(({ post }) => post),
  );
  return entries.map(({ post, body }) => ({
    post: { ...post, series: memberships.get(post.slug) },
    body,
  }));
});

export async function getStaticDatabase() {
  const posts = articles().map(({ post }) => post);
  return { posts, lastUpdated: posts[0].publishedAt };
}

export function publishedArticles(): Article[] {
  return articles().map(({ post, body }) => ({
    post,
    minutes: readingMinutes(body),
  }));
}

export function getArticle(slug: string) {
  return articles().find(({ post }) => post.slug === slug);
}

export function relatedPosts(posts: PostData[], current: PostData) {
  const score = (post: PostData) =>
    post.tags.filter((tag) => current.tags.includes(tag)).length;
  return posts
    .filter((post) => post.id !== current.id)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 2);
}
