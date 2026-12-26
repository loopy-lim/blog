import { test } from "node:test";
import assert from "node:assert/strict";
import type { PostData } from "./static-data";
import { seriesPosts } from "./timeline";
import { searchPosts } from "./blog-search";

function part(id: string, seriesOrder?: number): PostData {
  return {
    id,
    title: id,
    slug: id,
    description: "",
    tags: [],
    series: "JavaScript 엔진",
    category: "연구노트",
    seriesOrder,
    publishedAt: `2026-03-0${id}`,
  };
}

test("series order takes priority, then unnumbered posts follow by date", () => {
  const posts = [
    part("4"),
    part("3", 1),
    part("2"),
    part("1", 2),
    { ...part("5"), series: "React" },
  ];
  assert.deepEqual(
    seriesPosts(posts, "JavaScript 엔진").map((post) => post.id),
    ["3", "1", "2", "4"],
  );
  assert.equal(posts[0].id, "4");
});

test("archive search matches series and category without tags", () => {
  const posts = [part("1")];
  assert.deepEqual(searchPosts(posts, "엔진 연구노트", "", "newest"), posts);
});
