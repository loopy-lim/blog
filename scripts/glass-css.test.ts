import { it as test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import postcss from "postcss";
import tailwindcss from "@tailwindcss/postcss";
import autoprefixer from "autoprefixer";
import config from "../postcss.config.cjs";

test("keeps navbar blur for standard and WebKit browsers after production CSS optimization", async () => {
  const file = resolve("app/globals.css");
  const source = await readFile(file, "utf8");
  const plugins = Object.entries(config.plugins).map(([name, options]) => {
    if (!options || typeof options !== "object" || Array.isArray(options))
      throw new Error(`Invalid PostCSS options for ${name}`);
    if (name === "@tailwindcss/postcss")
      return tailwindcss({ ...options, optimize: { minify: true } });
    if (name === "autoprefixer") return autoprefixer(options);
    throw new Error(`Unsupported PostCSS plugin in glass regression: ${name}`);
  });
  const result = await postcss(plugins).process(source, { from: file });

  const filters = new Map<string, string>();
  result.root.walkRules((rule) => {
    if (!rule.selectors.includes(".nav-glass")) return;
    rule.walkDecls(/^(?:-webkit-)?backdrop-filter$/, (declaration) => {
      filters.set(declaration.prop, declaration.value);
    });
  });

  assert.match(filters.get("backdrop-filter") ?? "", /blur\(/);
  assert.match(filters.get("-webkit-backdrop-filter") ?? "", /blur\(/);
});
