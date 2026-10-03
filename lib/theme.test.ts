import { describe, it as test } from "node:test";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
import { themeInitScript } from "./theme";

function loadTheme(
  saved: string | null,
  systemDark: boolean,
  storageBlocked = false,
) {
  const root = {
    dataset: {} as Record<string, string>,
    style: {} as Record<string, string>,
  };
  runInNewContext(themeInitScript, {
    document: { documentElement: root },
    localStorage: {
      getItem: () => {
        if (storageBlocked) throw new Error("Storage unavailable");
        return saved;
      },
    },
    window: { matchMedia: () => ({ matches: systemDark }) },
  });
  return root;
}

describe("theme before the first paint", () => {
  test("uses the dark system preference on a first visit", () => {
    assert.equal(loadTheme(null, true).dataset.theme, "dark");
  });
  test("respects an explicit light choice on a dark system", () => {
    assert.equal(loadTheme("light", true).dataset.theme, "light");
  });
  test("respects an explicit dark choice on a light system", () => {
    assert.equal(loadTheme("dark", false).dataset.theme, "dark");
  });
  test("still follows the system when storage is blocked", () => {
    assert.equal(loadTheme(null, true, true).dataset.theme, "dark");
  });
  test("recovers from an invalid saved preference", () => {
    assert.equal(loadTheme("invalid", false).dataset.themePreference, "system");
    assert.equal(loadTheme("invalid", false).dataset.theme, "light");
  });
});
