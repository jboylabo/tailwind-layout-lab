"use client";

import { useState } from "react";
import { GuideDemo, GuideOptions } from "./guide-demo";

const base = "inline-flex items-center justify-center gap-2 border font-semibold transition-colors motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50";
const variants = [
  { value: "primary", label: "Primary", classes: "border-transparent bg-sky-700 text-white enabled:hover:bg-sky-800" },
  { value: "secondary", label: "Secondary", classes: "border-transparent bg-sky-100 text-sky-900 enabled:hover:bg-sky-200" },
  { value: "outline", label: "Outline", classes: "border-slate-300 bg-white text-slate-800 enabled:hover:border-sky-500" },
  { value: "ghost", label: "Ghost", classes: "border-transparent text-slate-700 enabled:hover:bg-slate-200" },
  { value: "destructive", label: "Destructive", classes: "border-transparent bg-red-700 text-white enabled:hover:bg-red-800" },
] as const;
const sizes = [
  { value: "small", label: "小", classes: "min-h-8 px-2.5 text-xs" },
  { value: "medium", label: "中", classes: "min-h-10 px-3.5 text-sm" },
  { value: "large", label: "大", classes: "min-h-12 px-5 text-base" },
] as const;
const shapes = [
  { value: "soft", label: "角丸", classes: "rounded-lg" },
  { value: "pill", label: "Pill", classes: "rounded-full" },
] as const;
const states = [{ value: "ready", label: "通常" }, { value: "disabled", label: "無効" }, { value: "loading", label: "処理中" }] as const;
const spinner = "size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none";
const arrow = "inline-block motion-safe:transition-transform motion-safe:group-hover:translate-x-1";

function buttonCode(classes: string, content: string, attributes = "") {
  return `<button type="button" class="${classes}"${attributes}>${content}</button>`;
}

const spinnerCode = `<span aria-hidden="true" class="${spinner}"></span> 処理中…`;

export function ButtonStudio() {
  const [variant, setVariant] = useState<(typeof variants)[number]["value"]>("primary");
  const [size, setSize] = useState<(typeof sizes)[number]["value"]>("medium");
  const [shape, setShape] = useState<(typeof shapes)[number]["value"]>("soft");
  const [state, setState] = useState<(typeof states)[number]["value"]>("ready");
  const [saved, setSaved] = useState(false);
  const classes = [base, variants.find(({ value }) => value === variant)!.classes, sizes.find(({ value }) => value === size)!.classes, shapes.find(({ value }) => value === shape)!.classes].join(" ");
  const loading = state === "loading";
  const disabled = state !== "ready";

  return (
    <GuideDemo number="01" title="Button Studio" description="共通の土台に、役割・サイズ・形・状態を足していきます。処理中はスピナーだけでなくテキストも変え、disabled で二重送信を防ぎます。" code={buttonCode(classes, loading ? spinnerCode : "変更を保存", loading ? ' disabled aria-busy="true"' : disabled ? " disabled" : "")}>
      <GuideOptions label="スタイル" choices={variants} value={variant} onChange={setVariant} />
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <GuideOptions label="サイズ" choices={sizes} value={size} onChange={setSize} />
        <GuideOptions label="形" choices={shapes} value={shape} onChange={setShape} />
        <GuideOptions label="状態" choices={states} value={state} onChange={(value) => { setState(value); setSaved(false); }} />
      </div>
      <div className="grid min-h-24 place-items-center gap-1 rounded-lg border border-sky-100 bg-white px-3 py-3">
        <button type="button" className={classes} disabled={disabled} aria-busy={loading || undefined} onClick={() => setSaved(true)}>{loading && <span className={spinner} aria-hidden="true" />}{loading ? "処理中…" : "変更を保存"}</button>
        <p role="status" className="min-h-4 text-xs text-sky-800">{saved ? "変更を保存しました（デモ）" : ""}</p>
      </div>
    </GuideDemo>
  );
}

const galleryExamples = [
  ...variants.map(({ label, classes }) => ({ label, classes: `${base} ${classes} ${sizes[0].classes} rounded-lg` })),
  { label: "Pill", classes: `${base} ${variants[1].classes} ${sizes[0].classes} rounded-full` },
  { label: "Icon + Arrow", classes: `group ${base} ${variants[0].classes} ${sizes[0].classes} rounded-lg` },
  { label: "Loading", classes: `${base} ${variants[0].classes} ${sizes[0].classes} rounded-lg` },
];

export function ButtonGallery() {
  const [selected, setSelected] = useState("Primary");
  const example = galleryExamples.find(({ label }) => label === selected)!;
  const content = selected === "Icon + Arrow" ? `<span aria-hidden="true">✦</span> Icon + Arrow <span aria-hidden="true" class="${arrow}">→</span>` : selected === "Loading" ? spinnerCode : selected;

  return (
    <GuideDemo number="02" title="役割に合わせたバリエーション" description="主要な操作を塗りつぶし、補助操作は輪郭や背景だけで表現します。破壊的な操作は色だけに頼らず、実装では「削除」などの明確なラベルを付けます。作例を押すとコードが切り替わります。" code={buttonCode(example.classes, content, selected === "Loading" ? ' disabled aria-busy="true"' : "")}>
      <div className="flex flex-wrap items-start gap-2 rounded-lg border border-sky-100 bg-white p-3">
        {galleryExamples.map(({ label, classes }) => label === "Loading" ? (
          <div key={label} className="flex flex-wrap items-center gap-1">
            <button type="button" className={classes} disabled aria-busy="true"><span className={spinner} aria-hidden="true" />処理中…</button>
            <button type="button" aria-pressed={selected === label} className="rounded-md border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 hover:border-sky-400" onClick={() => setSelected(label)}>Loading のコード</button>
          </div>
        ) : <button key={label} type="button" className={classes} aria-pressed={selected === label} onClick={() => setSelected(label)}>{label === "Icon + Arrow" && <span aria-hidden="true">✦</span>}{label}{label === "Icon + Arrow" && <span className={arrow} aria-hidden="true">→</span>}</button>)}
      </div>
      <p role="status" className="text-xs text-slate-600">表示中のコード: {selected}</p>
    </GuideDemo>
  );
}

const formats = ["日", "週", "月"] as const;
const group = "inline-flex divide-x divide-slate-200 rounded-lg border border-slate-200 bg-white";
const groupButton = "px-3 py-2 text-xs font-semibold text-slate-700 first:rounded-l-lg last:rounded-r-lg hover:bg-slate-100 aria-pressed:bg-sky-100 aria-pressed:text-sky-900";

export function ButtonGroup() {
  const [selected, setSelected] = useState<(typeof formats)[number]>("週");
  return (
    <GuideDemo number="03" title="関連する操作をグループ化する" description="同じ対象を切り替える操作は境界線を共有させます。aria-pressed を見た目にも反映すれば、選択状態を支援技術にも視覚的にも伝えられます。" code={`<div role="group" aria-label="表示期間" class="${group}">
${formats.map((format) => `  ${buttonCode(groupButton, format, ` aria-pressed="${selected === format}"`)}`).join("\n")}
</div>`}>
      <div className="grid min-h-24 place-items-center gap-1 rounded-lg border border-sky-100 bg-white px-3 py-3">
        <div role="group" aria-label="表示期間" className={group}>
          {formats.map((format) => <button key={format} type="button" className={groupButton} aria-pressed={selected === format} onClick={() => setSelected(format)}>{format}</button>)}
        </div>
        <p role="status" className="text-xs text-slate-600">{selected}ごとの表示</p>
      </div>
    </GuideDemo>
  );
}
