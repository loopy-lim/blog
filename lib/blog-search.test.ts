import { it as test } from "node:test";
import assert from "node:assert/strict";
import { searchPosts } from "./blog-search";

const posts = [
  {
    id: "1",
    slug: "react",
    title: "React 성능",
    description: "렌더링 병목 해결",
    tags: ["React"],
    publishedAt: "2026-02-01",
  },
  {
    id: "2",
    slug: "flutter",
    title: "Flutter OOM",
    question: "사진을 줄여도 왜 메모리가 계속 늘까?",
    description: "메모리 성능 개선",
    tags: ["Flutter", "Performance"],
    publishedAt: "2026-03-01",
  },
  {
    id: "3",
    slug: "bun",
    title: "Bun 전환",
    description: "배포 시간 개선",
    tags: ["Performance"],
    publishedAt: "2026-01-01",
  },
];

test("matches every search word across title, description and tags without case sensitivity", () => {
  assert.deepEqual(
    searchPosts(posts, "  FLUTTER   개선 ", "", "newest").map((p) => p.id),
    ["2"],
  );
});
test("finds the question displayed on the homepage together with a tag", () => {
  assert.deepEqual(searchPosts(posts, "사진을 줄여도", "Flutter", "newest"), [
    posts[1],
  ]);
});
test("combines the selected tag with the search text", () => {
  assert.deepEqual(
    searchPosts(posts, "개선", "Performance", "newest").map((p) => p.id),
    ["2", "3"],
  );
  assert.deepEqual(searchPosts(posts, "개선", "React", "newest"), []);
});
test("sorts chronologically without modifying the source list", () => {
  assert.deepEqual(
    searchPosts(posts, "", "", "oldest").map((p) => p.id),
    ["3", "1", "2"],
  );
  assert.deepEqual(
    posts.map((p) => p.id),
    ["1", "2", "3"],
  );
});
