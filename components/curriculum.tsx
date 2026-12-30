"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { stages as curriculum } from "../lib/curriculum";
import { getProgress, getServerProgress, readCompletion, subscribeProgress } from "../lib/progress";

export function Curriculum({ stages }: { stages: typeof curriculum }) {
  const done = new Set(readCompletion(useSyncExternalStore(subscribeProgress, getProgress, getServerProgress)));
  const challenges = stages.flatMap((stage) => stage.challenges);
  const count = challenges.filter(({ id }) => done.has(id)).length;
  const percent = challenges.length ? Math.round((count / challenges.length) * 100) : 0;

  return (
    <section aria-labelledby="curriculum-title" className="space-y-4">
      <div className="panel">
        <p className="eyebrow">LEARNING PATH</p>
        <div className="my-2 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="curriculum-title" className="text-2xl font-bold">カリキュラム</h2>
          <p className="text-sm font-semibold text-indigo-700">{count} / {challenges.length} 課題完了 · {percent}%</p>
        </div>
        <progress className="h-2 w-full overflow-hidden rounded-full bg-indigo-100 [&::-moz-progress-bar]:bg-indigo-600 [&::-webkit-progress-bar]:bg-indigo-100 [&::-webkit-progress-value]:bg-indigo-600" aria-label="全体の進捗" max={challenges.length || 1} value={count} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {stages.map((stage, index) => (
          <section key={stage.title} className="panel">
            <p className="eyebrow">STAGE {String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 text-lg font-bold">{stage.title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{stage.description}</p>
            <ul className="mt-4 space-y-2">
              {stage.challenges.map(({ id, title }, challengeIndex) => (
                <li key={id}>
                  <Link href={`/challenges/${id}`} className="group flex min-h-12 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm hover:border-indigo-300 hover:bg-indigo-50">
                    <span aria-hidden="true" className="font-mono text-xs text-indigo-700">{index + 1}.{challengeIndex + 1}</span>
                    <span className="flex-1 font-semibold">{title}</span>
                    <span className={done.has(id) ? "shrink-0 text-xs font-semibold text-emerald-700" : "shrink-0 text-xs text-slate-600"}>{done.has(id) ? "完了" : "未完了"}</span>
                    <span aria-hidden="true" className="text-indigo-700">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
