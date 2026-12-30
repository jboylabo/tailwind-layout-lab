import Link from "next/link";
import { Curriculum } from "../components/curriculum";
import { challenges, stages } from "../lib/curriculum";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="relative isolate overflow-hidden rounded-3xl bg-indigo-950 px-6 py-9 text-white sm:px-10 sm:py-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#4f46e5,transparent_65%)]" />
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_310px]">
          <div>
            <p className="eyebrow text-indigo-200">TAILWIND CSS / LAYOUT PRACTICE</p>
            <h1 className="mt-3 text-3xl leading-tight font-bold tracking-tight sm:text-5xl sm:leading-tight">見て、考えて、<br />自分の手で組む。</h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">コピペから一歩進んで、自分でレイアウトを組んでみよう。お手本を見ながらクラスを入力し、画面幅を変えて仕上がりを確かめよう。</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/challenges/${challenges[0].id}`} className="button border-white bg-white text-indigo-950 focus-visible:outline-white">最初の課題へ <span aria-hidden="true" className="ml-2">→</span></Link>
              <Link href="/playground" className="button border-white/30 bg-white/10 text-white hover:bg-white/15 hover:text-white focus-visible:outline-white">自由に試す</Link>
            </div>
          </div>
          <div aria-hidden="true" className="hidden h-52 grid-cols-3 grid-rows-3 gap-2.5 rounded-2xl border border-white/20 bg-white/5 p-3 lg:grid">
            <div className="col-span-3 rounded-md border border-indigo-300/40 bg-indigo-300/25" />
            <div className="row-span-2 rounded-md border border-indigo-300/30 bg-indigo-300/15" />
            <div className="col-span-2 rounded-md border border-cyan-300/40 bg-cyan-300/25" />
            <div className="rounded-md border border-indigo-300/30 bg-indigo-300/15" />
            <div className="rounded-md border border-indigo-300/30 bg-indigo-300/15" />
          </div>
        </div>
      </section>
      <Curriculum stages={stages} />
    </div>
  );
}
