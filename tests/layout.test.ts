import { deepEqual, equal, match, doesNotMatch, ok } from "node:assert/strict";
import { test } from "node:test";
import { block, challenges, stages, textNode, type PreviewNode } from "../lib/curriculum.ts";
import { previewDocument, viewportWidths } from "../lib/preview.ts";
import { getProgress, readCompletion, subscribeProgress, toggleCompletion } from "../lib/progress.ts";
import { applyReset, applyUndoReset, fieldValues, hasFieldChanges, nextModeOnEdit } from "../lib/workspace-state.ts";

test("four stages contain twelve unique challenges with matching editable fields", () => {
  deepEqual(stages.map(({ challenges }) => challenges.length), [3, 3, 3, 3]);
  equal(new Set(challenges.map(({ id }) => id)).size, 12);
  for (const { layout, fields, id } of challenges) {
    const used = new Set<string>();
    function walk(node: PreviewNode) {
      if ("field" in node) {
        used.add(node.field);
        for (const child of node.children) walk(child);
      }
    }
    walk(layout);
    deepEqual(used, new Set(Object.keys(fields)), id);
    ok(Object.values(fields).some(({ start, target }) => start !== target), id);
  }
});

test("preview loads Tailwind at runtime and supports mobile and tablet widths", () => {
  const html = previewDocument(block("root", block("child", textNode("ボックス"))));
  match(html, /<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@tailwindcss\/browser@4" defer>/);
  match(html, /data-field="root".*data-field="child".*ボックス/);
  match(html, /event\.source !== window\.parent/);
  deepEqual(viewportWidths, { mobile: 375, tablet: 768, desktop: 1024 });
  match(html, /<body tabindex="0">/);
  doesNotMatch(html, /scrollbar-width:\s*none/);
});

test("each of the twelve challenges has two or three distinct nonempty self-checks", () => {
  equal(challenges.length, 12);
  for (const { id, checks } of challenges) {
    ok(checks.length >= 2 && checks.length <= 3, id);
    equal(new Set(checks).size, checks.length, id);
    ok(checks.every((check) => check.trim() && /[ぁ-んァ-ヶ一-龯]/.test(check)), id);
  }
});

test("fieldValues selects starter or target values and handles no fields", () => {
  const fields = {
    root: { label: "コンテナ", start: "min-h-48", target: "min-h-48 flex" },
    item: { label: "ボックス", start: "", target: "rounded-lg" },
  };
  deepEqual(fieldValues(fields, "start"), { root: "min-h-48", item: "" });
  deepEqual(fieldValues(fields, "target"), { root: "min-h-48 flex", item: "rounded-lg" });
  deepEqual(fieldValues({}, "start"), {});
});

test("hasFieldChanges compares values and field membership, not key order", () => {
  const start = { root: "min-h-48", item: "" };
  equal(hasFieldChanges({ item: "", root: "min-h-48" }, start), false);
  equal(hasFieldChanges({ ...start, root: "flex" }, start), true);
  equal(hasFieldChanges({ root: "min-h-48" }, start), true);
  equal(hasFieldChanges({ root: "min-h-48", extra: "" }, start), true);
  equal(hasFieldChanges({}, {}), false);
  equal(hasFieldChanges({ root: "" }, {}), true);
});

test("editing in target mode switches to practice and preserves the other modes", () => {
  equal(nextModeOnEdit("target"), "practice");
  equal(nextModeOnEdit("practice"), "practice");
  equal(nextModeOnEdit("compare"), "compare");
});

test("reset saves the original values and undo consumes the snapshot", () => {
  const start = { root: "", item: "" };
  const edited = { classes: { root: "flex", item: "rounded-lg" }, beforeReset: null };
  const reset = applyReset(edited, start);
  deepEqual(reset, { classes: start, beforeReset: { root: "flex", item: "rounded-lg" } });
  deepEqual(edited, { classes: { root: "flex", item: "rounded-lg" }, beforeReset: null });
  equal(applyReset(reset, start), reset);
  const restored = applyUndoReset(reset);
  deepEqual(restored, edited);
  equal(applyUndoReset(restored), restored);
  const empty = { classes: {}, beforeReset: null };
  equal(applyReset(empty, {}), empty);
});

test("preview renders an empty structure and escapes markup", () => {
  match(previewDocument(block("root")), /data-field="root"><\/div>/);
  const html = previewDocument(block('"><iframe>', textNode("<img onerror='alert(1)'> &")));
  doesNotMatch(html, /<iframe>|<img/);
  match(html, /&quot;&gt;&lt;iframe&gt;/);
  match(html, /&lt;img onerror=&#39;alert\(1\)&#39;&gt; &amp;/);
});

test("progress handles absent, malformed, mixed, and normal data", () => {
  deepEqual(readCompletion(null), []);
  deepEqual(readCompletion("not JSON"), []);
  deepEqual(readCompletion("{}"), []);
  deepEqual(readCompletion('["flex-center",null,3]'), ["flex-center"]);
  deepEqual(readCompletion('["flex-center","flex-card"]'), ["flex-center", "flex-card"]);
});

test("a successful write after a failure makes storage authoritative for later toggles", () => {
  const browser = new EventTarget();
  let stored = '["flex-center"]';
  let writable = false;
  Object.assign(browser, { localStorage: {
    getItem: () => stored,
    setItem: (_key: string, value: string) => {
      if (!writable) throw new Error("disk full");
      stored = value;
    },
  } });
  Object.defineProperty(globalThis, "window", { configurable: true, value: browser });
  try {
    toggleCompletion("flex-navbar");
    equal(stored, '["flex-center"]');
    deepEqual(readCompletion(getProgress()), ["flex-center", "flex-navbar"]);

    writable = true;
    toggleCompletion("flex-card");
    equal(stored, '["flex-center","flex-navbar","flex-card"]');

    toggleCompletion("grid-gallery");
    equal(stored, '["flex-center","flex-navbar","flex-card","grid-gallery"]');

    stored = '["flex-card","grid-gallery","grid-bento"]';
    toggleCompletion("grid-gallery");
    equal(stored, '["flex-card","grid-bento"]');
  } finally {
    Reflect.deleteProperty(globalThis, "window");
  }
});

test("toggling stores progress, notifies subscribers, and falls back when storage fails", () => {
  const browser = new EventTarget();
  let stored: string | null = null;
  let writable = true;
  Object.assign(browser, { localStorage: {
    getItem: () => stored,
    setItem: (_key: string, value: string) => {
      if (!writable) throw new Error("disk full");
      stored = value;
    },
  } });
  Object.defineProperty(globalThis, "window", { configurable: true, value: browser });
  let updates = 0;
  const unsubscribe = subscribeProgress(() => updates++);
  try {
    toggleCompletion("flex-center");
    equal(stored, '["flex-center"]');
    toggleCompletion("flex-center");
    equal(stored, "[]");
    writable = false;
    toggleCompletion("flex-card");
    deepEqual(readCompletion(getProgress()), ["flex-card"]);
    equal(updates, 3);
  } finally {
    unsubscribe();
    Reflect.deleteProperty(globalThis, "window");
  }
});
