import { test } from "node:test";
import assert from "node:assert/strict";
import { searchPosts } from "./blog-search";
import { indexSeries, seriesNavigation } from "./series";
import { parseArticle, publishedArticles } from "./static-data";
import { buildStations } from "./timeline";

const posts = [{ slug: "intro" }, { slug: "parser" }, { slug: "runner" }];

test("catalog order is independent of dates and leaves standalone posts alone", () => {
  const index = indexSeries({ 엔진: ["parser", "intro"] }, posts);
  assert.deepEqual(index.get("parser"), { title: "엔진", position: 1 });
  assert.deepEqual(index.get("intro"), { title: "엔진", position: 2 });
  assert.equal(index.has("runner"), false);
});

test("series reject unknown articles, duplicate membership and split categories", () => {
  assert.throws(() => indexSeries({ 엔진: ["missing"] }, posts), /missing/);
  assert.throws(
    () => indexSeries({ 엔진: ["intro", "intro"] }, posts),
    /Duplicate/,
  );
  assert.throws(
    () => indexSeries({ 엔진: ["intro"], 언어: ["intro"] }, posts),
    /Duplicate/,
  );
  assert.throws(
    () =>
      indexSeries({ 엔진: ["intro", "parser"] }, [
        { slug: "intro", category: "연구 노트" },
        { slug: "parser", category: "개발" },
      ]),
    /Mixed categories/,
  );
  assert.throws(() => indexSeries({ " ": ["intro"] }, posts), /Empty/);
});

test("navigation rejects a missing part instead of silently renumbering", () => {
  const articles = publishedArticles();
  const second = articles.find(({ post }) => post.series?.position === 2);
  assert.ok(second);
  assert.throws(
    () => seriesNavigation([second], second.post),
    /Invalid reading order/,
  );
  assert.throws(() => seriesNavigation([], second.post), /Article not found/);
});

test("frontmatter cannot override the catalog", () => {
  for (const field of ["series: 엔진", "seriesOrder: 2"]) {
    assert.throws(
      () =>
        parseArticle(
          "intro",
          `---
title: 도입
description: 요약
publishedAt: 2026-03-11
${field}
---
본문`,
        ),
      /Unrecognized key/,
    );
  }
});

test("home, article navigation and search agree on the published series", () => {
  const articles = publishedArticles();
  const station = buildStations(articles).find(
    (item) =>
      item.type === "thread" &&
      item.series.title === "Rust로 JavaScript 엔진 이해하기",
  );
  assert.ok(station?.type === "thread");
  const { parts } = station.series;
  assert.deepEqual(
    parts.slice(0, 3).map(({ post }) => post.slug),
    [
      "why-i-study-rust-javascript-engine-and-test262",
      "rust-test262-week1-frontmatter-parser",
      "rust-test262-week2-runner-flow",
    ],
  );
  for (const [index, { post }] of parts.entries()) {
    const navigation = seriesNavigation(articles, post);
    assert.ok(navigation);
    assert.equal(navigation.position, index + 1);
    assert.deepEqual(navigation.parts, parts);
    assert.equal(navigation.previous, parts[index - 1]?.post);
    assert.equal(navigation.next, parts[index + 1]?.post);
  }
  const standalone = articles.find(({ post }) => !post.series);
  assert.ok(standalone);
  assert.equal(seriesNavigation(articles, standalone.post), undefined);
  const untagged = parts.map(({ post }) => ({ ...post, tags: [] }));
  assert.equal(
    searchPosts(untagged, "엔진 연구 노트", "", "newest").length,
    parts.length,
  );
});
