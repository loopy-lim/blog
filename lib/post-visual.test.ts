import { it as test } from "node:test";
import assert from "node:assert/strict";
import { measureRatios } from "./post-visual";

test("declared results share one baseline per measurement family", () => {
  const deploy = measureRatios("13분", "6분 39초");
  assert.equal(deploy?.beforeRatio, 1);
  assert.ok(Math.abs((deploy?.afterRatio ?? 0) - 399 / 780) < 1e-9);
  const memory = measureRatios("1.5GB", "700MB");
  assert.ok(Math.abs((memory?.afterRatio ?? 0) - 0.7 / 1.5) < 1e-9);
  assert.equal(measureRatios("13분", "700MB"), null);
  assert.equal(measureRatios("0분", "0분"), null);
});
