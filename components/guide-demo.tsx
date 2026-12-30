"use client";

import { useState, type ReactNode } from "react";
import { copyGuideCode } from "../lib/guide-copy";

export function GuideDemo({ number, title, description, code, children }: { number: string; title: string; description: string; code: string; children: ReactNode }) {
  return (
    <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs font-bold tracking-widest text-indigo-700">{number}</span>
        <h2 className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl">{title}</h2>
      </div>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-2.5 font-mono text-[11px] font-bold tracking-widest text-slate-600"><span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />LIVE PREVIEW</div>
          <div className="grid gap-3 p-3 sm:p-4">{children}</div>
        </div>
        <GuideCode key={code} code={code} />
      </div>
    </article>
  );
}

function GuideCode({ code }: { code: string }) {
  const [status, setStatus] = useState<Awaited<ReturnType<typeof copyGuideCode>>>();

  return (
    <div className="min-w-0 rounded-xl bg-slate-950 text-slate-200">
      <div className="flex min-h-10 items-center justify-between gap-2 border-b border-white/10 px-4 py-1 font-mono text-[11px] tracking-widest text-slate-300">
        <span>TAILWIND CSS</span>
        <button type="button" className="rounded-md border border-white/15 px-2 py-1 font-sans tracking-normal hover:bg-white/10 focus-visible:outline-indigo-300" aria-label="コードをコピー" onClick={async () => setStatus(await copyGuideCode(code, navigator.clipboard))}>{status === "copied" ? "コピー済み" : "Copy"}</button>
      </div>
      <pre tabIndex={0} aria-label="Tailwind CSS コード例" className="px-4 py-3 text-xs leading-6 wrap-anywhere whitespace-pre-wrap text-sky-100 focus-visible:outline-indigo-300"><code>{code}</code></pre>
      <p role="status" className={status === "failed" ? "px-4 pb-3 text-xs text-amber-200" : "sr-only"}>{status === "failed" ? "コピーできませんでした。コードを選択してコピーしてください。" : status === "copied" ? "コードをコピーしました。" : ""}</p>
    </div>
  );
}

export function GuideOptions<T extends string>({ label, choices, value, onChange }: { label: string; choices: readonly { value: T; label: string }[]; value: T; onChange: (value: T) => void }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-xs font-semibold text-slate-600">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {choices.map((choice) => <button key={choice.value} type="button" aria-pressed={value === choice.value} onClick={() => onChange(choice.value)} className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-300 aria-pressed:border-indigo-300 aria-pressed:bg-indigo-50 aria-pressed:text-indigo-800">{choice.label}</button>)}
      </div>
    </fieldset>
  );
}
