import { test } from "node:test";
import assert from "node:assert/strict";
import { buildStations, type Station } from "./timeline";
import type { Article, PostData } from "./static-data";

function article(id: string, fields: Partial<PostData> = {}): Article {
  return {
    minutes: 3,
    post: {
      id,
      slug: id,
      title: id,
      description: "",
      tags: [],
      publishedAt: "2026-01-01",
      ...fields,
    },
  };
}

function shape(stations: Station[]) {
  return stations.map((station) => {
    switch (station.type) {
      case "year":
        return `year ${station.year}`;
      case "thread":
        return `thread ${station.series.parts.map(({ post }) => post.id).join(",")}`;
      case "tiles":
        return `tiles ${station.articles.map(({ post }) => post.id).join(",")}`;
      case "post":
        return `post ${station.article.post.id}`;
    }
  });
}

test("a series becomes one thread in reading order at its latest part", () => {
  const part = (position: number) => ({ title: "엔진", position });
  const stations = buildStations([
    article("2주차", { series: part(3), publishedAt: "2026-03-29" }),
    article("1주차", { series: part(2), publishedAt: "2026-03-16" }),
    article("이유", { series: part(1), publishedAt: "2025-12-31" }),
    article("스터디", { publishedAt: "2025-11-30" }),
  ]);
  assert.deepEqual(shape(stations), [
    "year 2026",
    "thread 이유,1주차,2주차",
    "year 2025",
    "post 스터디",
  ]);
});

test("consecutive measured records share one tile row", () => {
  const result = { label: "시간", before: "13분", after: "6분" };
  const stations = buildStations([
    article("메모리", { result, publishedAt: "2026-02-27" }),
    article("배포", { result, publishedAt: "2026-02-26" }),
    article("사이", { publishedAt: "2026-02-20" }),
    article("따로", { result, publishedAt: "2026-02-10" }),
  ]);
  assert.deepEqual(shape(stations), [
    "year 2026",
    "tiles 메모리,배포",
    "post 사이",
    "tiles 따로",
  ]);
});

test("filtering cannot merge measurements across years or absorb a series", () => {
  const result = { label: "시간", before: "13분", after: "6분" };
  const stations = buildStations([
    article("배포", { result }),
    article("메모리", { result, publishedAt: "2025-09-01" }),
    article("2", {
      result,
      series: { title: "앱", position: 2 },
      publishedAt: "2025-02-01",
    }),
    article("1", {
      series: { title: "앱", position: 1 },
      publishedAt: "2025-01-01",
    }),
  ]);
  assert.deepEqual(shape(stations), [
    "year 2026",
    "tiles 배포",
    "year 2025",
    "tiles 메모리",
    "thread 1,2",
  ]);
});

test("a single published part stays a regular station", () => {
  const stations = buildStations([
    article("혼자", {
      series: { title: "미완", position: 1 },
      publishedAt: "2026-01-05",
    }),
  ]);
  assert.deepEqual(shape(stations), ["year 2026", "post 혼자"]);
});
