"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import type { Challenge } from "../lib/curriculum";
import { getProgress, getServerProgress, readCompletion, subscribeProgress, toggleCompletion } from "../lib/progress";
import { applyReset, applyUndoReset, fieldValues, hasFieldChanges, nextModeOnEdit, type PreviewMode } from "../lib/workspace-state";
import { ClassInput } from "./class-input";
import { Preview, PreviewControls, usePreviewSettings } from "./preview";

const previewModes = { compare: "並べて比較", practice: "あなたのプレビュー", target: "お手本" } as const;

export function Workspace({ challenge, stage, index, total, previous, next }: {
  challenge: Challenge; stage: number; index: number; total: number; previous?: string; next?: string;
}) {
  const [start] = useState(() => fieldValues(challenge.fields, "start"));
  const [target] = useState(() => fieldValues(challenge.fields, "target"));
  const [editor, setEditor] = useState(() => ({ classes: start, beforeReset: null as Record<string, string> | null }));
  const [mode, setMode] = useState<PreviewMode>("compare");
  const [checked, setChecked] = useState<boolean[]>([]);
  const settings = usePreviewSettings();
  const done = readCompletion(useSyncExternalStore(subscribeProgress, getProgress, getServerProgress)).includes(challenge.id);

  function editField(id: string, value: string) {
    setEditor((current) => ({ classes: { ...current.classes, [id]: value }, beforeReset: null }));
    setMode(nextModeOnEdit);
  }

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
              <ClassInput key={id} label={label} value={editor.classes[id]} onChange={(value) => editField(id, value)} />
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="button" disabled={!hasFieldChanges(editor.classes, start)}
              onClick={() => {
                setEditor((current) => applyReset(current, start));
                setChecked([]);
              }}>入力をリセット</button>
            {editor.beforeReset && (
              <button type="button" className="button" onClick={() => setEditor(applyUndoReset)}>リセットを元に戻す</button>
            )}
          </div>
        </section>
        <section className="panel space-y-2" aria-labelledby="hint-title">
          <h2 id="hint-title" className="mb-3 text-lg font-bold">困ったときのヒント</h2>
          {[
            ["ヒント 1 · 考え方のヒント", <p key="thinking">{challenge.thinking}</p>],
            ["ヒント 2 · 使うクラスのヒント", <p key="utilities">{challenge.utilities}</p>],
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
            {(Object.keys(previewModes) as PreviewMode[]).map((option) => (
              <button key={option} type="button" className="segment" aria-pressed={mode === option}
                onClick={() => setMode(option)}>{previewModes[option]}</button>
            ))}
          </div>
        </div>
        <PreviewControls {...settings} />
        <div className={mode === "compare" ? "grid gap-4 xl:grid-cols-2" : undefined}>
          {(["practice", "target"] as const).filter((option) => mode === "compare" || mode === option).map((option) => (
            <div key={option} className="min-w-0 space-y-2">
              <h3 className="text-sm font-semibold">{previewModes[option]}</h3>
              <Preview title={previewModes[option]} layout={challenge.layout} classes={option === "practice" ? editor.classes : target}
                viewport={settings.viewport} wireframe={settings.wireframe} />
            </div>
          ))}
        </div>
        <p className="text-xs leading-5 text-slate-600">「全幅」はプレビュー枠の幅（最低 1024px）です。枠に収まらない場合は横にスクロールできます。</p>
      </section>
      <section className="panel space-y-3" aria-labelledby="checks-title">
        <h2 id="checks-title" className="text-lg font-bold">確認ポイント</h2>
        <p className="text-sm text-slate-600">自分のプレビューでゴールを確認してから、完了にしましょう。</p>
        <ul className="space-y-2">
          {challenge.checks.map((check, checkIndex) => (
            <li key={check}>
              <label className="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
                <input type="checkbox" checked={checked[checkIndex] ?? false}
                  onChange={(event) => {
                    const next = event.target.checked;
                    setChecked((current) => {
                      const updated = [...current];
                      updated[checkIndex] = next;
                      return updated;
                    });
                  }} className="mt-0.5 size-4 shrink-0 accent-indigo-600" />
                {check}
              </label>
            </li>
          ))}
        </ul>
        <button type="button" className={done ? "button" : "button button-primary"} onClick={() => toggleCompletion(challenge.id)}>
          {done ? "完了を取り消す" : "完了にする"}
        </button>
      </section>
      <nav aria-label="課題間の移動" className="flex flex-wrap items-center justify-between gap-2">
        {previous ? <Link href={`/challenges/${previous}`} className="button">← 前の課題</Link> : <span />}
        {next ? <Link href={`/challenges/${next}`} className="button button-primary">次の課題 →</Link> : <Link href="/" className="button">カリキュラムへ戻る →</Link>}
      </nav>
    </div>
  );
}
