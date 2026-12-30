import type { Metadata } from "next";
import { CustomMotion, MotionPatterns } from "../../../components/guide-animations";
import { GuideDemo } from "../../../components/guide-demo";
import { GuideShell } from "../../../components/guide-shell";

export const metadata: Metadata = { title: "アニメーションの実践ガイド" };

const lift = "grid min-h-24 w-full place-items-center rounded-lg border border-indigo-200 bg-white p-3 text-sm font-semibold text-indigo-900 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md active:translate-y-0 active:shadow-none motion-reduce:transition-none motion-reduce:hover:translate-y-0";
const ping = "absolute inset-0 animate-ping rounded-full bg-emerald-400 motion-reduce:animate-none";
const pulse = "grid w-full animate-pulse gap-1.5 motion-reduce:animate-none";
const spin = "inline-block size-4 animate-spin rounded-full border-2 border-indigo-700 border-r-transparent motion-reduce:animate-none";
const bounce = "inline-block animate-bounce text-indigo-700 motion-reduce:animate-none";

export default function AnimationsPage() {
  return (
    <GuideShell topic="animations" title="動きとアニメーション" description="押せること、処理中であること、状態が変わったこと。動きを装飾ではなく、画面からのフィードバックとして使います。">
      <GuideDemo number="01" title="ホバーと押下に反応するカード" description="hover で少し持ち上げ、active で元の位置に戻すと、押した瞬間が伝わります。300ms と ease-out で動きが自然に止まり、動きを減らす設定では移動を省きます。" code={`<button type="button" class="${lift}">
  ホバーして押す
</button>`}>
        <button type="button" className={lift}>ホバーして押す <span aria-hidden="true" className="text-xl">↗</span></button>
      </GuideDemo>
      <GuideDemo number="02" title="標準ユーティリティで状態を伝える" description="ping は稼働中、pulse は読み込み前の骨組み、spin は処理中、bounce は下方向への誘導に。動きを止めても意味が伝わるよう、テキストを添えます。" code={`<span class="relative inline-flex size-2">
  <span class="${ping}"></span>
  <span class="relative size-2 rounded-full bg-emerald-600"></span>
</span>
<div class="${pulse}">…</div>
<span class="${spin}"></span>
<span class="${bounce}">↓</span>`}>
        <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
          <div className="flex min-h-14 items-center gap-2 rounded-lg border border-slate-200 bg-white p-2.5"><span aria-hidden="true" className="relative inline-flex size-2"><span className={ping} /><span className="relative size-2 rounded-full bg-emerald-600" /></span>稼働中</div>
          <div className="grid min-h-14 items-center gap-1 rounded-lg border border-slate-200 bg-white p-2.5"><div className={pulse} aria-hidden="true"><span className="h-1.5 w-2/3 rounded-full bg-slate-300" /><span className="h-1.5 w-4/5 rounded-full bg-slate-200" /></div>読み込み待ち</div>
          <div className="flex min-h-14 items-center gap-2 rounded-lg border border-slate-200 bg-white p-2.5"><span aria-hidden="true" className={spin} />処理中</div>
          <div className="flex min-h-14 items-center gap-2 rounded-lg border border-slate-200 bg-white p-2.5"><span aria-hidden="true" className={bounce}>↓</span>下に続く</div>
        </div>
      </GuideDemo>
      <MotionPatterns />
      <CustomMotion />
    </GuideShell>
  );
}
