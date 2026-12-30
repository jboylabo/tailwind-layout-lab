"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PreviewNode } from "../lib/curriculum";
import { previewDocument, viewportWidths, type Viewport } from "../lib/preview";

export const usePreviewSettings = () => {
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [wireframe, setWireframe] = useState(false);
  return { viewport, setViewport, wireframe, setWireframe };
};

const labels: Record<Viewport, string> = { mobile: "モバイル 375px", tablet: "タブレット 768px", desktop: "全幅" };

export function PreviewControls({ viewport, setViewport, wireframe, setWireframe }: ReturnType<typeof usePreviewSettings>) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1" role="group" aria-label="プレビューの幅">
        {(Object.keys(labels) as Viewport[]).map((width) => (
          <button type="button" key={width} aria-pressed={viewport === width}
            onClick={() => setViewport(width)} className="segment">
            {labels[width]}
          </button>
        ))}
      </div>
      <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
        <input type="checkbox" checked={wireframe} onChange={(event) => setWireframe(event.target.checked)} className="size-4 accent-indigo-600" />
        ガイド表示
      </label>
    </div>
  );
}

export function Preview({ classes, layout, title, viewport, wireframe }: {
  classes: Record<string, string>;
  layout: PreviewNode;
  title: string;
  viewport: Viewport;
  wireframe: boolean;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const srcDoc = useMemo(() => previewDocument(layout), [layout]);
  const message = useMemo(() => ({ type: "layout-preview", classes, wireframe }), [classes, wireframe]);

  useEffect(() => {
    frame.current?.contentWindow?.postMessage(message, "*");
  }, [message]);

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-100">
      <iframe ref={frame} title={title} srcDoc={srcDoc} sandbox="allow-scripts"
        onLoad={() => frame.current?.contentWindow?.postMessage(message, "*")}
        className="block h-96 border-0 bg-slate-50" style={{ width: viewportWidths[viewport] }} />
    </div>
  );
}
