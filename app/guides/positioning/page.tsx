import type { Metadata } from "next";
import { GuideDemo } from "../../../components/guide-demo";
import { CenteredModal, CornerBadge } from "../../../components/guide-positioning";
import { GuideShell } from "../../../components/guide-shell";

export const metadata: Metadata = { title: "配置の実践ガイド" };

const stickyHeader = "sticky top-0 z-10 border-b border-sky-100 bg-white/80 px-3 py-2 backdrop-blur";
const stickySidebar = "sticky top-10 self-start rounded-md bg-sky-100 px-2 py-2 text-sky-900";
const bento = "grid grid-cols-12 grid-rows-2 gap-2";
const mainTile = "col-span-7 row-span-2 grid min-h-24 place-items-center rounded-lg bg-indigo-100 text-indigo-900";
const sideTile = "col-span-5 grid place-items-center rounded-lg bg-sky-100 text-sky-900";
const toolbar = "flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white p-2";
const toolbarAction = "ml-auto rounded-md bg-indigo-700 px-2 py-1 text-white";

export default function PositioningPage() {
  return (
    <GuideShell topic="positioning" title="要素の配置" description="重なるバッジ、スクロールに残る操作、視線を集める中央配置。基準にする箱を決めてから、要素を動かしましょう。">
      <CornerBadge />
      <GuideDemo number="02" title="ヘッダーとサイドバーを固定する" description="スクロールする箱の内側で sticky を使うと、読み進めてもナビゲーションが残ります。ヘッダーの高さの分だけサイドバーの top をずらし、self-start で引き伸ばしを防ぎます。" code={`<div class="relative h-44 overflow-auto">
  <header class="${stickyHeader}">目次</header>
  <div class="grid grid-cols-[5.5rem_1fr] gap-2 p-2">
    <aside class="${stickySidebar}">このページ</aside>
    <div class="grid gap-2">…</div>
  </div>
</div>`}>
        <div tabIndex={0} aria-label="スクロールで固定位置を確認" className="relative h-44 overflow-auto rounded-lg border border-sky-200 bg-white text-xs">
          <div className={stickyHeader}>ドキュメント <span className="float-right text-slate-500">↓ スクロール</span></div>
          <div className="grid grid-cols-[5.5rem_1fr] gap-2 p-2">
            <aside className={stickySidebar}>このページ</aside>
            <div className="grid gap-2">
              {["はじめに", "基準を決める", "重なりを調整する", "幅に合わせて整える", "まとめ"].map((item) => <div key={item} className="rounded-lg bg-slate-100 px-2 py-4 text-slate-700">{item}</div>)}
            </div>
          </div>
        </div>
      </GuideDemo>
      <CenteredModal />
      <GuideDemo number="04" title="非対称グリッドと分割ツールバー" description="12列のうち何列・何行を使うかで情報の優先度を表現します。ツールバーでは右側の要素に ml-auto を付けると、左側のボタンが増えても余白をまとめて吸収できます。" code={`<div class="${bento}">
  <div class="${mainTile}">メイン</div>
  <div class="${sideTile}">詳細</div>
  <div class="${sideTile}">補足</div>
</div>
<div class="${toolbar}">
  <span>検索 · フィルター</span>
  <span class="${toolbarAction}">共有</span>
</div>`}>
        <div className={bento}>
          <span className={mainTile}>メイン</span>
          <span className={sideTile}>詳細</span>
          <span className={sideTile}>補足</span>
        </div>
        <div className={`${toolbar} text-xs font-semibold text-slate-600`}>
          <span>検索</span><span>フィルター</span><span className={toolbarAction}>共有</span>
        </div>
      </GuideDemo>
    </GuideShell>
  );
}
