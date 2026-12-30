"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { PreviewNode } from "../lib/curriculum";
import { previewDocument, viewportWidths, type Viewport } from "../lib/preview";

const narrowScreen = "(width < 640px)";
const defaultViewport = () => window.matchMedia(narrowScreen).matches ? "mobile" : "desktop";
const serverViewport = () => "desktop" as const;

function subscribeViewport(onChange: () => void) {
  const media = window.matchMedia(narrowScreen);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export const usePreviewSettings = () => {
  const initialViewport = useSyncExternalStore(subscribeViewport, defaultViewport, serverViewport);
  const [selectedViewport, setViewport] = useState<Viewport>();
  const [wireframe, setWireframe] = useState(false);
  return { viewport: selectedViewport ?? initialViewport, setViewport, wireframe, setWireframe };
};

const labels: Record<Viewport, string> = { mobile: "モバイル 375px", tablet: "タブレット 768px", desktop: "PC 1024px" };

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
      <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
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
  const scrollRegion = useRef<HTMLDivElement>(null);
  const hintId = useId();
  const [availableWidth, setAvailableWidth] = useState<number>();
  const srcDoc = useMemo(() => previewDocument(layout), [layout]);
  const message = useMemo(() => ({ type: "layout-preview", classes, wireframe }), [classes, wireframe]);
  const width = viewportWidths[viewport];
  const overflows = availableWidth !== undefined && width > availableWidth;

  useEffect(() => {
    frame.current?.contentWindow?.postMessage(message, "*");
  }, [message]);

  useEffect(() => {
    const region = scrollRegion.current;
    if (!region) return;
    const observer = new ResizeObserver(() => setAvailableWidth(region.clientWidth));
    observer.observe(region);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {overflows && <p id={hintId} className="text-sm text-slate-600">プレビューの続きは、横にスクロールすると見られます。</p>}
      <div ref={scrollRegion} tabIndex={0} role="region" aria-label={`${title}のスクロール領域`}
        aria-describedby={overflows ? hintId : undefined} className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-100">
        <iframe ref={frame} title={title} tabIndex={0} srcDoc={srcDoc} sandbox="allow-scripts"
          onLoad={() => frame.current?.contentWindow?.postMessage(message, "*")}
          className="block h-96 border-0 bg-slate-50" style={{ width }} />
      </div>
    </>
  );
}
