"use client";

import { useMemo, useRef, useState } from "react";
import { block, textNode } from "../lib/curriculum";
import { ClassInput } from "./class-input";
import { Preview, PreviewControls, usePreviewSettings } from "./preview";

const boxId = (id: number) => `box-${id}`;

export function Playground() {
  const [boxes, setBoxes] = useState([1, 2, 3]);
  const [nextId, setNextId] = useState(4);
  const [classes, setClasses] = useState<Record<string, string>>({ root: "flex flex-wrap gap-3" });
  const addButton = useRef<HTMLButtonElement>(null);
  const boxInputs = useRef(new Map<number, HTMLInputElement>());
  const settings = usePreviewSettings();
  const layout = useMemo(() => block("root", ...boxes.map((id) => block(boxId(id), textNode(`ボックス ${id}`)))), [boxes]);

  function addBox() {
    setBoxes((current) => [...current, nextId]);
    setNextId((current) => current + 1);
  }

  function removeBox(id: number) {
    const index = boxes.indexOf(id);
    const neighbor = boxes[index + 1] ?? boxes[index - 1];
    (boxInputs.current.get(neighbor) ?? addButton.current)?.focus();
    setBoxes((current) => current.filter((box) => box !== id));
    setClasses((current) => {
      const updated = { ...current };
      delete updated[boxId(id)];
      return updated;
    });
  }

  function update(id: string, value: string) {
    setClasses((current) => ({ ...current, [id]: value }));
  }

  return (
    <div className="space-y-4">
      <section className="panel space-y-4" aria-labelledby="playground-classes">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="playground-classes" className="text-lg font-bold">クラスとボックス</h2>
          <button ref={addButton} type="button" className="button button-primary" onClick={addBox}>＋ ボックスを追加</button>
        </div>
        <ClassInput label="コンテナ" value={classes.root} onChange={(value) => update("root", value)} />
        {boxes.length === 0 && <p className="text-sm text-slate-600">ボックスがありません。「ボックスを追加」から始めましょう。</p>}
        <div className="grid gap-3 md:grid-cols-2">
          {boxes.map((id) => (
            <div className="grid min-w-0 grid-cols-[1fr_auto] items-end gap-2" key={id}>
              <ClassInput label={`ボックス ${id}`} value={classes[boxId(id)] ?? ""} onChange={(value) => update(boxId(id), value)}
                inputRef={(input) => {
                  if (input) boxInputs.current.set(id, input);
                  else boxInputs.current.delete(id);
                }} />
              <button type="button" className="button" aria-label={`ボックス ${id} を削除`} onClick={() => removeBox(id)}>削除</button>
            </div>
          ))}
        </div>
      </section>
      <section className="panel space-y-4" aria-labelledby="playground-preview">
        <h2 id="playground-preview" className="text-lg font-bold">あなたのプレビュー</h2>
        <PreviewControls {...settings} />
        <Preview title="実験室のプレビュー" layout={layout} classes={classes} viewport={settings.viewport} wireframe={settings.wireframe} />
      </section>
    </div>
  );
}
