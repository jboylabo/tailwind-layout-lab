import Link from "next/link";
import type { ReactNode } from "react";

export const guideTopics = [
  { id: "positioning", number: "01", label: "配置", english: "Positioning", detail: "基準点を決め、重ねる・固定する・並べる。", color: "text-indigo-700 bg-indigo-50" },
  { id: "buttons", number: "02", label: "ボタン", english: "Buttons", detail: "役割と状態が伝わる、操作のデザイン。", color: "text-sky-700 bg-sky-50" },
  { id: "colors-gradients", number: "03", label: "色とグラデーション", english: "Colors & gradients", detail: "色の階調と光で、情報に奥行きを。", color: "text-violet-700 bg-violet-50" },
  { id: "animations", number: "04", label: "アニメーション", english: "Animations", detail: "動きで、操作への応答と変化を伝える。", color: "text-indigo-700 bg-indigo-50" },
] as const;

type Topic = (typeof guideTopics)[number]["id"];

export function GuideIcon({ topic, className }: { topic: Topic; className?: string }) {
  const paths = {
    positioning: "M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4M9 9h6v6H9z",
    buttons: "M4 4l6 16 2.5-7.5L20 10 4 4zm9 9 6 6",
    "colors-gradients": "M12 3l9 5-9 5-9-5 9-5zm-9 9 9 5 9-5M3 16l9 5 9-5",
    animations: "M2 12h5l3-8 4 16 3-8h5",
  };
  return <svg aria-hidden="true" className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[topic]} /></svg>;
}

export function GuideShell({ topic, title, description, children }: { topic?: Topic; title: string; description: string; children: ReactNode }) {
  const active = guideTopics.find(({ id }) => id === topic);
  const links = [{ id: undefined, label: "概要", href: "/guides" }, ...guideTopics.map(({ id, label }) => ({ id, label, href: `/guides/${id}` }))];

  return (
    <div>
      <nav aria-label="ガイドメニュー" className="flex flex-wrap gap-1 border-b border-slate-200">
        {links.map(({ id, label, href }) => (
          <Link key={href} href={href} aria-current={id === topic ? "page" : undefined} className="relative -mb-px border-b-2 border-transparent px-2.5 py-2.5 text-xs font-semibold whitespace-nowrap text-slate-600 hover:text-indigo-700 aria-[current=page]:border-indigo-600 aria-[current=page]:text-indigo-700 sm:px-4 sm:text-sm">{label}</Link>
        ))}
      </nav>
      <header className="relative isolate mt-5 overflow-hidden rounded-2xl border border-indigo-100 bg-white px-5 py-7 sm:px-9 sm:py-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_90%_0%,#e0e7ff,transparent_60%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 bg-[radial-gradient(#a5b4fc_1px,transparent_1px)] bg-size-[16px_16px] mask-l-from-5% mask-l-to-95% opacity-40" />
        {active && <span className={`absolute top-8 right-8 hidden size-16 place-items-center rounded-2xl border border-white bg-white/70 shadow-xs sm:grid ${active.color.split(" ")[0]}`}><GuideIcon topic={active.id} className="size-8" /></span>}
        <p className="eyebrow">{active ? `TECHNIQUE ${active.number} / ${active.english.toUpperCase()}` : "TAILWIND CSS V4 / FIELD GUIDE"}</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl sm:leading-tight">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{description}</p>
      </header>
      {children}
    </div>
  );
}
