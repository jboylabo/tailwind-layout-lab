import type { Metadata } from "next";
import { Playground } from "../../components/playground";

export const metadata: Metadata = { title: "実験室" };

export default function PlaygroundPage() {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <p className="eyebrow">FREEFORM PLAYGROUND</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">実験室</h1>
        <p className="text-sm leading-7 text-slate-700 sm:text-base">正解はありません。ボックスを増やしたり減らしたりして、親と子のクラスの組み合わせを試しましょう。</p>
      </div>
      <Playground />
    </div>
  );
}
