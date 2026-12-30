import type { Metadata } from "next";
import Link from "next/link";
import { GuideIcon, GuideShell, guideTopics } from "../../components/guide-shell";

export const metadata: Metadata = { title: "実践ガイド" };

const tags = ["relative / sticky / grid", "group-hover / disabled", "bg-linear-to-* / bg-clip-text", "transition / motion-reduce"];

export default function GuidesPage() {
  return (
    <GuideShell title="Tailwind CSS 実践ガイド" description="配置、ボタン、色、動き。よく使う４つのテクニックを、実際に操作できるプレビューとコピーできるコードで学びましょう。">
      <div className="mt-8 mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-bold tracking-tight">テクニックを選ぶ</h2>
        <p className="font-mono text-xs tracking-widest text-slate-600">01 — 04 / TECHNIQUES</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {guideTopics.map(({ id, number, label, english, detail, color }, index) => (
          <Link key={id} href={`/guides/${id}`} className="group flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-indigo-300">
            <div className={`relative grid h-28 place-items-center overflow-hidden rounded-xl ${color}`} aria-hidden="true">
              <span className="absolute top-3 left-3 font-mono text-xs font-bold">{number}</span>
              <TilePreview topic={id} />
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-indigo-700"><GuideIcon topic={id} className="size-4" />{english}</p>
            <h3 className="mt-1 text-lg font-bold tracking-tight text-slate-950">{label}</h3>
            <p className="mt-1 flex-1 text-sm leading-6 text-slate-600">{detail}</p>
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
              <code className="text-[10px] wrap-anywhere text-slate-600">{tags[index]}</code>
              <span className="text-indigo-700 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true">→</span>
            </div>
          </Link>
        ))}
      </div>
    </GuideShell>
  );
}

function TilePreview({ topic }: { topic: (typeof guideTopics)[number]["id"] }) {
  switch (topic) {
    case "positioning": return <div className="relative grid h-14 w-24 grid-cols-3 grid-rows-2 gap-1 rounded-lg border border-indigo-200 bg-white/80 p-1.5"><span className="col-span-2 row-span-2 rounded-sm bg-indigo-200" /><span className="rounded-sm bg-indigo-400" /><span className="rounded-sm bg-indigo-100" /><span className="absolute -top-1 -right-1 size-3 rounded-full bg-indigo-600 ring-2 ring-white" /></div>;
    case "buttons": return <div className="flex items-center gap-2"><span className="rounded-md bg-sky-700 px-3 py-1.5 text-xs font-bold text-white">Action →</span><span className="rounded-md border border-sky-300 bg-white px-2 py-1.5 text-xs font-bold">↗</span></div>;
    case "colors-gradients": return <div className="h-12 w-28 -rotate-6 rounded-xl bg-linear-to-r from-sky-400 via-indigo-500 to-violet-500 shadow-md shadow-indigo-200" />;
    case "animations": return <div className="flex items-center gap-2"><span className="size-4 rounded-full bg-indigo-200" /><span className="size-6 rounded-full bg-indigo-300" /><span className="size-8 rounded-full bg-indigo-500 ring-4 ring-indigo-100" /></div>;
  }
}
