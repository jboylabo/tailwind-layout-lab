import type { Ref } from "react";

export function ClassInput({ label, value, onChange, inputRef }: {
  label: string; value: string; onChange: (value: string) => void; inputRef?: Ref<HTMLInputElement>;
}) {
  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-semibold text-slate-700">
      {label}
      <input ref={inputRef} type="text" value={value} onChange={(event) => onChange(event.target.value)}
        placeholder="クラスを入力" autoComplete="off" spellCheck={false}
        className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-mono text-sm font-normal text-slate-900 placeholder:text-slate-500" />
    </label>
  );
}
