import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Tailwind Layout Lab", template: "%s | Tailwind Layout Lab" },
  description: "見て、考えて、自分の手で組む。Tailwind CSS のレイアウト実践ラボ。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <a className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-white focus:p-3" href="#main">本文へ移動</a>
        <header className="border-b border-slate-200 bg-white">
          <div className="page-width flex min-h-16 flex-wrap items-center justify-between gap-x-5 gap-y-2 py-2.5">
            <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight text-slate-950">
              <span className="grid size-8 grid-cols-2 grid-rows-2 gap-0.5 rounded-lg bg-indigo-600 p-1.5" aria-hidden="true">
                <span className="row-span-2 rounded-[2px] bg-white/90" /><span className="rounded-[2px] bg-white/70" /><span className="rounded-[2px] bg-white/40" />
              </span>
              Tailwind Layout Lab
            </Link>
            <nav aria-label="メインメニュー" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-semibold text-slate-600 sm:gap-x-6">
              <Link href="/" className="inline-flex min-h-11 items-center hover:text-indigo-700">カリキュラム</Link>
              <Link href="/playground" className="inline-flex min-h-11 items-center hover:text-indigo-700">実験室</Link>
              <Link href="/cheatsheet" className="inline-flex min-h-11 items-center hover:text-indigo-700">早見表</Link>
              <Link href="/guides" className="inline-flex min-h-11 items-center hover:text-indigo-700">ガイド</Link>
            </nav>
          </div>
        </header>
        <main id="main" className="page-width py-8 sm:py-12">{children}</main>
        <footer className="page-width pb-8 text-xs text-slate-600">Tailwind Layout Lab · レイアウトは、手を動かして覚える。</footer>
      </body>
    </html>
  );
}
