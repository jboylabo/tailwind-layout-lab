"use client";

import { useState } from "react";
import { GuideDemo } from "./guide-demo";

const artwork = "block h-28 w-full bg-sky-100 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110 motion-safe:group-focus-within:scale-110 motion-safe:group-data-[pinned=true]:scale-110";
const caption = "absolute inset-x-0 bottom-0 bg-slate-950/85 px-3 py-2 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 group-data-[pinned=true]:opacity-100 motion-reduce:transition-none";
const explanationButton = "absolute top-2 right-2 rounded-md bg-white px-2 py-1 text-xs font-semibold text-slate-800";
const artworkFrame = "group relative overflow-hidden rounded-lg";
const switchLabel = "inline-flex w-fit cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700";
const switchTrack = "relative h-6 w-11 shrink-0 rounded-full bg-slate-500 transition-colors after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-indigo-700 peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-indigo-700 motion-reduce:transition-none motion-reduce:after:transition-none";

export function MotionPatterns() {
  const [pinned, setPinned] = useState(false);

  return (
    <GuideDemo number="03" title="親や兄弟の状態に連動させる" description="親の group で画像とキャプションを一緒に反応させます。フォーカスでも説明を出せるようにし、スイッチは先に置いた input の状態を peer で受け取ります。" code={`<div class="${artworkFrame}" data-pinned="${pinned}">
  <svg role="img" aria-label="山並み" class="${artwork}">…</svg>
  <button type="button" class="${explanationButton}" aria-pressed="${pinned}">説明を固定</button>
  <p class="${caption}">稜線に差し込む朝の光</p>
</div>
<label class="${switchLabel}">
  <input type="checkbox" role="switch" class="peer sr-only">
  <span aria-hidden="true" class="${switchTrack}"></span>
  メール通知
</label>`}>
      <div className={artworkFrame} data-pinned={pinned}>
        <svg viewBox="0 0 400 112" preserveAspectRatio="xMidYMid slice" role="img" aria-label="山並み" className={artwork}>
          <circle cx="272" cy="33" r="20" fill="#fbbf24" />
          <path d="M0 112 96 16l58 70 61-42 100 68Z" fill="#818cf8" />
          <path d="M118 112 266 35l134 77Z" fill="#6366f1" />
          <path d="M0 112 120 78l49 34Zm195 0 119-54 86 54Z" fill="#312e81" />
        </svg>
        <button type="button" aria-describedby="guide-artwork-caption" aria-pressed={pinned} className={explanationButton} onClick={() => setPinned(!pinned)}>説明を固定</button>
        <p id="guide-artwork-caption" className={caption}>稜線に差し込む朝の光</p>
      </div>
      <label className={switchLabel}>
        <input type="checkbox" role="switch" className="peer sr-only" />
        <span className={switchTrack} aria-hidden="true" /> メール通知
      </label>
    </GuideDemo>
  );
}

const shimmer = "pointer-events-none absolute inset-0 animate-guide-shimmer bg-linear-to-r from-transparent via-white/25 to-transparent motion-reduce:animate-none";
const float = "grid size-10 animate-guide-float place-items-center rounded-xl border border-white/25 bg-white/15 text-xl text-white motion-reduce:animate-none";

export function CustomMotion() {
  const [paused, setPaused] = useState(false);
  const [replay, setReplay] = useState(0);
  const playback = paused ? " [animation-play-state:paused]" : "";

  return (
    <GuideDemo number="04" title="シマーと浮遊をキーフレームで作る" description="@theme の --animate-* から独自の @keyframes を呼び出します。連続する動きには一時停止を用意し、motion-reduce:animate-none で端末の設定も尊重します。" code={`/* app/globals.css の @theme に定義 */
--animate-guide-shimmer: guide-shimmer 2.4s ease-in-out infinite;
--animate-guide-float: guide-float 2.4s ease-in-out infinite;

@keyframes guide-shimmer {
  0% { transform: translateX(-100%); }
  80%, 100% { transform: translateX(100%); }
}
@keyframes guide-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-0.5rem); }
}

<div class="relative overflow-hidden">
  <span aria-hidden="true" class="${shimmer}${playback}"></span>
  <span class="${float}${playback}">✦</span>
</div>`}>
      <div key={replay} className="relative grid min-h-28 place-items-center overflow-hidden rounded-lg bg-indigo-950 p-4">
        <span className={`${shimmer}${playback}`} aria-hidden="true" />
        <span className={`${float}${playback}`} aria-hidden="true">✦</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="button" onClick={() => setPaused(!paused)}>{paused ? "再開" : "一時停止"}</button>
        <button type="button" className="button" onClick={() => { setPaused(false); setReplay((current) => current + 1); }}>最初から再生</button>
        <span role="status" className="text-xs text-slate-600">{paused ? "一時停止中" : "再生中"}</span>
      </div>
      <p className="text-xs leading-5 text-slate-600">端末で「動きを減らす」が有効な場合は、静止した状態で表示されます。</p>
    </GuideDemo>
  );
}
