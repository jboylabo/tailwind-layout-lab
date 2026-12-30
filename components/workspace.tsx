"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import type { Challenge } from "../lib/curriculum";
import { getProgress, getServerProgress, readCompletion, subscribeProgress, toggleCompletion } from "../lib/progress";
import { ClassInput } from "./class-input";
import { Preview, PreviewControls, usePreviewSettings } from "./preview";

function fieldValues(fields: Challenge["fields"], key: "start" | "target") {
  return Object.fromEntries(Object.entries(fields).map(([id, field]) => [id, field[key]]));
}

export function Workspace({ challenge, stage, index, total, previous, next }: {
  challenge: Challenge; stage: number; index: number; total: number; previous?: string; next?: string;
}) {
  const [classes, setClasses] = useState(() => fieldValues(challenge.fields, "start"));
  const [mode, setMode] = useState<"practice" | "target">("practice");
  const settings = usePreviewSettings();
  const done = readCompletion(useSyncExternalStore(subscribeProgress, getProgress, getServerProgress)).includes(challenge.id);
  const previewTitle = mode === "practice" ? "あなたのプレビュー" : "お手本";

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Link href="/" className="text-sm font-semibold text-indigo-700 hover:underline">← カリキュラム</Link>
        <p className="eyebrow">STAGE {String(stage).padStart(2, "0")} / CHALLENGE {index} OF {total}</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{challenge.title}</h1>
        <p className="max-w-3xl text-sm leading-7 text-slate-700 sm:text-base">{challenge.goal}</p>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-[1fr_1fr]">
        <section className="panel space-y-4" aria-labelledby="editor-title">
          <div>
            <h2 id="editor-title" className="text-lg font-bold">クラスを入力する</h2>
            <p className="mt-1 text-sm text-slate-600">クラスを半角スペースで区切って入力します。</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.entries(challenge.fields).map(([id, { label }]) => (
              <ClassInput key={id} label={label} value={classes[id]} onChange={(value) => setClasses((current) => ({ ...current, [id]: value }))} />
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="button" onClick={() => setClasses(fieldValues(challenge.fields, "start"))}>入力をリセット</button>
            <button type="button" className={done ? "button" : "button button-primary"} onClick={() => toggleCompletion(challenge.id)}>
              {done ? "完了を取り消す" : "完了にする"}
            </button>
          </div>
        </section>
        <section className="panel space-y-2" aria-labelledby="hint-title">
          <h2 id="hint-title" className="mb-3 text-lg font-bold">困ったときのヒント</h2>
          {[
            ["ヒント 1 · 考え方のヒント", <p key="thinking">{challenge.thinking}</p>],
            ["ヒント 2 · 使うクラスのヒント", <p key="utilities">{challenge.utilities}</p>],
            ["お手本を見る · 参考解答", (
              <dl key="solution" className="space-y-2">
                {Object.entries(challenge.fields).map(([id, { label, target }]) => (
                  <div key={id}>
                    <dt className="font-semibold">{label}</dt>
                    <dd><code className="break-all">{target || "（指定なし）"}</code></dd>
                  </div>
                ))}
              </dl>
            )],
          ].map(([title, content], rowIndex) => (
            <details key={rowIndex} className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm">
              <summary className="font-semibold text-indigo-800">{title}</summary>
              <div className="mt-2 leading-6 text-slate-700">{content}</div>
            </details>
          ))}
        </section>
      </div>
      <section className="panel space-y-4" aria-labelledby="preview-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="preview-title" className="text-lg font-bold">プレビューを比較する</h2>
          <div role="group" aria-label="比較するプレビュー" className="flex flex-wrap gap-1 rounded-xl bg-indigo-50 p-1">
            <button type="button" className="segment" aria-pressed={mode === "practice"} onClick={() => setMode("practice")}>あなたのプレビュー</button>
            <button type="button" className="segment" aria-pressed={mode === "target"} onClick={() => setMode("target")}>お手本</button>
          </div>
        </div>
        <PreviewControls {...settings} />
        <Preview title={previewTitle} layout={challenge.layout} classes={mode === "practice" ? classes : fieldValues(challenge.fields, "target")}
          viewport={settings.viewport} wireframe={settings.wireframe} />
        <p className="text-xs leading-5 text-slate-600">「全幅」はプレビュー枠の幅（最低 1024px）です。枠に収まらない場合は横にスクロールできます。</p>
      </section>
      <nav aria-label="課題間の移動" className="flex flex-wrap items-center justify-between gap-2">
        {previous ? <Link href={`/challenges/${previous}`} className="button">← 前の課題</Link> : <span />}
        {next ? <Link href={`/challenges/${next}`} className="button button-primary">次の課題 →</Link> : <Link href="/" className="button">カリキュラムへ戻る →</Link>}
      </nav>
    </div>
  );
}
