"use client";

import { useRef, useState } from "react";
import { GuideDemo, GuideOptions } from "./guide-demo";

const corners = [
  { value: "top-right", label: "右上", classes: "top-0 right-0 translate-x-1/3 -translate-y-1/2" },
  { value: "top-left", label: "左上", classes: "top-0 left-0 -translate-x-1/3 -translate-y-1/2" },
  { value: "bottom-right", label: "右下", classes: "right-0 bottom-0 translate-x-1/3 translate-y-1/2" },
  { value: "bottom-left", label: "左下", classes: "bottom-0 left-0 -translate-x-1/3 translate-y-1/2" },
] as const;

export function CornerBadge() {
  const [corner, setCorner] = useState<(typeof corners)[number]["value"]>("top-right");
  const placement = corners.find(({ value }) => value === corner)!.classes;
  const card = "relative mx-auto my-3 w-full max-w-56 rounded-xl border border-indigo-200 bg-white px-4 py-5";
  const badge = `absolute ${placement} rounded-full bg-indigo-700 px-2 py-1 text-[10px] font-bold text-white`;
  const action = "absolute right-3 bottom-3 grid size-8 place-items-center rounded-full bg-indigo-100 text-indigo-800 hover:bg-indigo-200";
  const [added, setAdded] = useState(false);

  return (
    <GuideDemo number="01" title="角にバッジを配置する" description="relative を付けたカードの角を基準にします。translate はバッジ自身のサイズに対する移動なので、ラベルの幅が変わっても角との関係を保てます。操作ボタンは内側に余白を残して固定します。" code={`<div class="${card}">
  <span class="${badge}">NEW</span>
  <button class="${action}">+</button>
</div>`}>
      <GuideOptions label="バッジの位置" choices={corners} value={corner} onChange={setCorner} />
      <div className="px-5">
        <div className={card}>
          <span className={badge}>NEW</span>
          <p className="pr-8 text-sm font-bold text-slate-800">プロジェクト</p>
          <p className="mt-1 pr-8 text-xs text-slate-600" role="status">{added ? "追加済み" : "アイテムなし"}</p>
          <button type="button" aria-pressed={added} aria-label="アイテムを追加" className={action} onClick={() => setAdded(!added)}>{added ? "✓" : "+"}</button>
        </div>
      </div>
    </GuideDemo>
  );
}

const modal = "fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-transparent p-4 open:grid open:place-items-center backdrop:bg-slate-950/60";
const modalPanel = "w-full max-w-sm rounded-xl bg-white p-5 shadow-xl";

export function CenteredModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <GuideDemo number="03" title="オーバーレイの真ん中に置く" description="inset-0 で画面を覆い、grid と place-items-center で中身の寸法に関係なく中央に置きます。実装には dialog を使うと、Escape で閉じたり、背景へのフォーカスを防いだりできます。" code={`<dialog class="${modal}">
  <div class="${modalPanel}">…</div>
</dialog>

<!-- ボタンから dialog.showModal() を呼ぶ -->`}>
      <div className="relative isolate grid min-h-28 place-items-center overflow-hidden rounded-lg bg-indigo-100">
        <div aria-hidden="true" className="absolute inset-0 -z-10 grid place-items-center"><div className="h-16 w-40 rounded-xl border border-dashed border-indigo-300 bg-white/40" /></div>
        <button type="button" className="button button-primary" onClick={() => dialog.current?.showModal()}>モーダルを開く</button>
      </div>
      <dialog ref={dialog} aria-labelledby="guide-modal-title" className={modal}>
        <div className={modalPanel}>
          <h3 id="guide-modal-title" className="font-bold">中央に配置されたパネル</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">画面の幅を変えても、パネルは中央に表示されます。</p>
          <form method="dialog" className="mt-4"><button className="button button-primary">閉じる</button></form>
        </div>
      </dialog>
    </GuideDemo>
  );
}
