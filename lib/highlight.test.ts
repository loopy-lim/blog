import { test } from "node:test";
import assert from "node:assert/strict";
import { highlightCode } from "./highlight";

test("token colors that fall below 4.5:1 on the code surface are replaced", async () => {
  const html = await highlightCode(
    "// 캐시를 비운다\ninterface Props {\n  data: string;\n}\nconst cache = new Map<string, Props>();",
    "tsx",
  );
  const colors = [
    ...html.matchAll(/color:(#[0-9A-F]{6});--shiki-dark:(#[0-9A-F]{6})/gi),
  ].map(([, light, dark]) => [light.toLowerCase(), dark.toLowerCase()]);
  assert.ok(colors.some(([light]) => light === "#b45309"), "orange variable");
  assert.ok(colors.some(([, dark]) => dark === "#8c959f"), "gray comment");
  assert.ok(
    colors.every(([light, dark]) => light !== "#e36209" && dark !== "#6a737d"),
  );
});
