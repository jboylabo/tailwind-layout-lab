import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "早見表" };

const entries = [
  { title: "Flex · 一方向に並べる", classes: "flex items-center gap-3", demo: "flex items-center gap-3", description: "flex は子を横に並べます。flex-col で縦方向に切り替えられます。" },
  { title: "Grid · 列と行で並べる", classes: "grid grid-cols-3 gap-2", demo: "grid grid-cols-3 gap-2", description: "grid-cols-3 は等幅の３列。子の col-span-2 は２列分を使います。" },
  { title: "Alignment · 軸に沿って揃える", classes: "flex justify-between items-center", demo: "flex h-24 justify-between items-center", description: "Flex では justify-* が主軸、items-* が交差軸の揃え方。flex-col では主軸が縦向きになります。" },
  { title: "Spacing · 余白をつくる", classes: "flex gap-4 p-4", demo: "flex gap-4 p-4", description: "gap は子同士の間隔。p は要素の内側、m は外側の余白。px は左右だけに適用されます。" },
  { title: "Responsive · 幅に応じて切り替える", classes: "grid grid-cols-1 gap-2 md:grid-cols-3", demo: "grid grid-cols-1 gap-2 md:grid-cols-3", description: "接頭辞のないクラスはすべての画面幅で適用されます。sm: は 640px 以上、md: は 768px 以上、lg: は 1024px 以上で設定を上書きします。" },
];

export default function CheatsheetPage() {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <p className="eyebrow">LAYOUT CHEAT SHEET</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">レイアウト早見表</h1>
        <p className="text-sm leading-7 text-slate-700 sm:text-base">よく使うクラスとレイアウトの見本です。まずは、親要素と子要素のどちらにクラスを指定するかを確認しましょう。</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {entries.map(({ title, classes, demo, description }) => (
          <article className="panel space-y-3" key={title}>
            <h2 className="text-lg font-bold">{title}</h2>
            <p className="text-sm leading-6 text-slate-700">{description}</p>
            <code className="block rounded-lg bg-slate-950 px-3 py-2 text-xs wrap-anywhere text-indigo-100">{classes}</code>
            <div className={`rounded-lg border border-indigo-200 bg-indigo-50 p-2 ${demo}`}>
              {["A", "B", "C"].map((letter) => <span className="rounded border border-indigo-300 bg-white px-3 py-1 text-center font-mono text-sm text-indigo-800" key={letter}>{letter}</span>)}
            </div>
          </article>
        ))}
      </div>
      <Link href="/playground" className="button button-primary">実験室で試す →</Link>
    </div>
  );
}
