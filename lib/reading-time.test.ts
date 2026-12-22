import { test } from "node:test";
import assert from "node:assert/strict";
import { readingMinutes } from "./reading-time";

test("reading time ignores markup and whitespace and never drops below one minute", () => {
  assert.equal(readingMinutes(""), 1);
  assert.equal(
    readingMinutes('<Figure src="/media/a.png" alt="그림" />\n\n'),
    1,
  );
  assert.equal(readingMinutes(`${"글".repeat(500)}\n\n## 소제목`), 2);
});
