import { deepEqual, equal } from "node:assert/strict";
import { test } from "node:test";
import { copyGuideCode } from "../lib/guide-copy.ts";

test("copies the displayed snippet without changing whitespace", async () => {
  const writes: string[] = [];
  const snippet = '<div class="bg-linear-to-r from-sky-400 to-indigo-500">\n  グラデーション\n</div>';
  equal(await copyGuideCode(snippet, { async writeText(text) { writes.push(text); } }), "copied");
  deepEqual(writes, [snippet]);
});

test("does not write an empty snippet", async () => {
  const writes: string[] = [];
  equal(await copyGuideCode("", { async writeText(text) { writes.push(text); } }), "empty");
  deepEqual(writes, []);
});

test("signals clipboard unavailability or permission errors", async () => {
  equal(await copyGuideCode("relative"), "failed");
  equal(await copyGuideCode("relative", { async writeText() { throw new Error("permission denied"); } }), "failed");
});
