import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { measureRatios } from "./post-visual";
import { getArticle, getStaticDatabase, parseArticle } from "./static-data";

const header = `---
title: 로컬 글
description: 본문 요약
publishedAt: 2026-03-11`;

test("published posts need a body and a real date; drafts may be empty", () => {
  assert.throws(() => parseArticle("sample", `${header}\n---\n`));
  assert.throws(() =>
    parseArticle("sample", `${header.replace("03-11", "02-30")}\n---\n본문`),
  );
  assert.equal(
    parseArticle("sample", `${header}\ndraft: true\n---\n`).post.draft,
    true,
  );
  assert.equal(
    parseArticle("sample", `${header}\n---\n본문\n\n---\n\n다음 문단`).body,
    "본문\n\n---\n\n다음 문단",
  );
});

test("public metadata, content and local figures agree", async () => {
  const { posts } = await getStaticDatabase();
  for (const post of posts) {
    assert.ok(!post.draft);
    const article = getArticle(post.slug);
    assert.ok(article?.body);
    assert.equal(article.post.id, post.id);
    for (const [, src] of article.body.matchAll(/<Figure src="([^"]+)"/g)) {
      assert.match(src, /^\/media\/[\w.-]+$/);
      assert.ok(existsSync("public" + src), src);
    }
  }
  assert.equal(getArticle("../package.json"), undefined);
});

test("declared results compare values of one measurement family", async () => {
  const { posts } = await getStaticDatabase();
  const results = posts.flatMap(({ result }) => (result ? [result] : []));
  assert.ok(results.length > 0);
  for (const { label, before, after } of results) {
    assert.ok(measureRatios(before, after), `${label}: ${before} → ${after}`);
  }
});
