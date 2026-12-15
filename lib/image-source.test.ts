import { it as test } from "node:test";
import assert from "node:assert/strict";
import { imageSource, resolveImage } from "./image-source";

const base = "https://prod-files-secure.s3.us-west-2.amazonaws.com/post/cover.png";
const signed = `${base}?X-Amz-Signature=first&X-Amz-Expires=3600`;

test("rotated Notion signatures resolve to the same downloaded file", () => {
  const { key } = imageSource(signed);
  assert.equal(key, base);
  const local = "/images/notion/cover.png";
  const rotated = `${base}?X-Amz-Signature=second`;
  assert.equal(resolveImage(rotated, { [key]: local }), local);
});

test("a cache miss never publishes an expiring S3 URL", () => {
  assert.equal(resolveImage(signed, {}), undefined);
  const other = "https://another.s3.amazonaws.com/a.jpg?X-Amz-Signature=x";
  assert.equal(resolveImage(other, {}), undefined);
});

test("external image variants keep their query and original fallback", () => {
  const url = "https://example.org/image?w=240";
  assert.equal(imageSource(url).key, url);
  const map = { "https://example.org/image?w=800": "/large.jpg" };
  assert.equal(resolveImage(url, map), url);
});
