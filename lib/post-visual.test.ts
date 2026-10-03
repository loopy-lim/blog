import { it as test } from "node:test";
import assert from "node:assert/strict";
import { getMetricPreview } from "./post-visual";

test("uses explicit measurements across memory units", () => {
  const metric = getMetricPreview(
    "Flutter OOM — 메모리 1.5GB → 700MB, 53% 절감",
  );
  assert.equal(metric?.before, "1.5GB");
  assert.equal(metric?.after, "700MB");
  assert.equal(metric?.beforeRatio, 1);
  assert.ok(Math.abs((metric?.afterRatio ?? 0) - 700 / 1500) < 0.001);
});
test("keeps compound durations intact", () => {
  const metric = getMetricPreview("CI/CD 13분 → 6분 39초");
  assert.equal(metric?.after, "6분 39초");
  assert.ok(Math.abs((metric?.afterRatio ?? 0) - 399 / 780) < 0.001);
});
test("does not invent comparisons from dates or a percentage", () => {
  assert.equal(getMetricPreview("2024년 회고"), null);
  assert.equal(getMetricPreview("CI/CD 49% 단축한 이야기"), null);
});
test("rejects different measurement families and handles zero safely", () => {
  assert.equal(getMetricPreview("1GB → 10초"), null);
  assert.equal(getMetricPreview("0MB → 0MB"), null);
  assert.equal(getMetricPreview("0MB → 700MB")?.afterRatio, 1);
});
