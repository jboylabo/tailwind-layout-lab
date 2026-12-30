import type { Metadata } from "next";
import { ColorScale, GradientMixer } from "../../../components/guide-colors";
import { GuideDemo } from "../../../components/guide-demo";
import { GuideShell } from "../../../components/guide-shell";

export const metadata: Metadata = { title: "色とグラデーションの実践ガイド" };

const textGradient = "bg-linear-to-r from-indigo-700 to-violet-700 bg-clip-text text-transparent";
const mesh = "relative isolate grid min-h-32 place-items-center overflow-hidden rounded-lg bg-slate-950 p-4";
const glow1 = "pointer-events-none absolute -top-12 left-1/4 -z-10 size-36 rounded-full bg-sky-400/70 blur-3xl";
const glow2 = "pointer-events-none absolute -right-4 -bottom-12 -z-10 size-36 rounded-full bg-violet-500/80 blur-3xl";
const border = "rounded-xl bg-linear-to-br from-sky-300 via-indigo-400 to-violet-400 p-px";
const inner = "rounded-[11px] bg-slate-950 px-4 py-3 text-sm font-semibold text-white";

export default function ColorsGradientsPage() {
  return (
    <GuideShell topic="colors-gradients" title="色とグラデーション" description="明るさの階調で情報を整理し、グラデーションで視線を導きます。Tailwind CSS v4 の色と方向のユーティリティを試しましょう。">
      <ColorScale />
      <GradientMixer />
      <GuideDemo number="03" title="文字だけにグラデーションをかける" description="bg-clip-text で背景を文字の形に切り抜き、text-transparent で塗りを見せます。長い本文には使わず、見出しの一部分を強調すると読みやすさを保てます。" code={`<span class="${textGradient}">光をかたちに。</span>`}>
        <div className="grid min-h-24 place-items-center rounded-lg border border-violet-100 bg-white p-4">
          <p className="text-center text-2xl font-black tracking-tight sm:text-4xl"><span className={textGradient}>光をかたちに。</span></p>
        </div>
      </GuideDemo>
      <GuideDemo number="04" title="グラデーションの枠と背景の光" description="外側のグラデーションを p-px だけ見せると、細い枠線になります。背景の光は blur-3xl でぼかし、isolate で重なりを閉じ込めて、中身の読みやすさを守ります。" code={`<div class="${mesh}">
  <div aria-hidden="true" class="${glow1}"></div>
  <div aria-hidden="true" class="${glow2}"></div>
  <div class="${border}">
    <div class="${inner}">Ambient panel</div>
  </div>
</div>`}>
        <div className={mesh}>
          <div aria-hidden="true" className={glow1} />
          <div aria-hidden="true" className={glow2} />
          <div className={border}><div className={inner}>Ambient panel</div></div>
        </div>
      </GuideDemo>
    </GuideShell>
  );
}
