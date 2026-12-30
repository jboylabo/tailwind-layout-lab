"use client";

import { useState } from "react";
import { GuideDemo, GuideOptions } from "./guide-demo";

const shades = [
  { value: "50", classes: "bg-sky-50" },
  { value: "100", classes: "bg-sky-100" },
  { value: "200", classes: "bg-sky-200" },
  { value: "300", classes: "bg-sky-300" },
  { value: "400", classes: "bg-sky-400" },
  { value: "500", classes: "bg-sky-500" },
  { value: "600", classes: "bg-sky-600" },
  { value: "700", classes: "bg-sky-700" },
  { value: "800", classes: "bg-sky-800" },
  { value: "900", classes: "bg-sky-900" },
  { value: "950", classes: "bg-sky-950" },
] as const;
const surface = "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-950";
const chip = "inline-block rounded-full bg-sky-500/15 px-2 py-1 text-xs text-sky-900 ring-1 ring-inset ring-sky-500/30";

export function ColorScale() {
  const [shade, setShade] = useState<(typeof shades)[number]["value"]>("500");
  const selected = shades.find(({ value }) => value === shade)!;
  return (
    <GuideDemo number="01" title="50–950 の階調から色を選ぶ" description="薄い色を面、少し濃い色を枠、濃い色を文字に割り当てると、同系色でも役割が分かれます。/15 や /30 は色だけを透かすので、バッジの文字は薄くなりません。" code={`<span class="block h-8 rounded-md ${selected.classes}"></span>

<div class="${surface}">
  ステータス
  <span class="${chip}">確認済み</span>
</div>`}>
      <fieldset>
        <legend className="mb-2 text-xs font-semibold text-slate-600">Sky の階調を選ぶ</legend>
        <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-11">
          {shades.map(({ value, classes }) => (
            <button key={value} type="button" aria-pressed={shade === value} aria-label={`Sky ${value}`} onClick={() => setShade(value)} className="min-w-0 rounded-md text-[10px] font-semibold text-slate-600 hover:text-sky-900 aria-pressed:text-sky-900">
              <span className={`block h-8 rounded-md border border-sky-950/10 ${classes} ${shade === value ? "ring-2 ring-sky-700 ring-offset-1" : ""}`} />
              <span className="mt-1 block">{value}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <div className={surface}><span>ステータス</span><span className={chip}>確認済み</span></div>
    </GuideDemo>
  );
}

const directions = [
  { value: "r", label: "右 →", classes: "bg-linear-to-r" },
  { value: "b", label: "下 ↓", classes: "bg-linear-to-b" },
  { value: "br", label: "右下 ↘", classes: "bg-linear-to-br" },
  { value: "tl", label: "左上 ↖", classes: "bg-linear-to-tl" },
] as const;
const presets = [
  { value: "ocean", label: "Ocean", classes: "from-sky-400 via-indigo-500 to-violet-500" },
  { value: "sunset", label: "Sunset", classes: "from-amber-300 via-orange-400 to-rose-500" },
  { value: "forest", label: "Forest", classes: "from-lime-300 via-emerald-400 to-teal-600" },
] as const;

export function GradientMixer() {
  const [direction, setDirection] = useState<(typeof directions)[number]["value"]>("br");
  const [preset, setPreset] = useState<(typeof presets)[number]["value"]>("ocean");
  const classes = `grid min-h-24 place-items-center rounded-lg p-4 ${directions.find(({ value }) => value === direction)!.classes} ${presets.find(({ value }) => value === preset)!.classes}`;
  const label = "rounded-full bg-slate-950/80 px-3 py-1 font-mono text-xs text-white";

  return (
    <GuideDemo number="02" title="線形グラデーションを組み立てる" description="v4 では bg-linear-to-* で方向を指定します。from・via・to を別々に選べるので、端の色を保ったまま中間の色だけ替えられます。" code={`<div class="${classes}">
  <span class="${label}">Linear gradient</span>
</div>`}>
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <GuideOptions label="方向" choices={directions} value={direction} onChange={setDirection} />
        <GuideOptions label="配色" choices={presets} value={preset} onChange={setPreset} />
      </div>
      <div className={classes}><span className={label}>Linear gradient</span></div>
    </GuideDemo>
  );
}
