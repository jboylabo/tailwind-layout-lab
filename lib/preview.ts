import type { PreviewNode } from "./curriculum";

const entities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = (value: string) => value.replace(/[&<>"']/g, (character) => entities[character]);

function markup(node: PreviewNode): string {
  if ("text" in node) {
    return `<p class="lab-copy" data-tone="${escape(node.tone ?? "")}">${escape(node.text)}</p>`;
  }
  return `<div class="lab-block" data-field="${escape(node.field)}">${node.children.map(markup).join("")}</div>`;
}

export const viewportWidths = { mobile: 375, tablet: 768, desktop: 1024 } as const;
export type Viewport = keyof typeof viewportWidths;

export function previewDocument(layout: PreviewNode) {
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4" defer></script>
<style>
@layer theme, base, components, utilities;
@layer base {
  body { margin: 0; padding: 16px; background: #f8fafc; color: #172554; font: 14px/1.5 system-ui, sans-serif; }
  body:focus-visible { outline: 2px solid #4f46e5; outline-offset: -4px; }
  .lab-block { min-width: 0; padding: 12px; border: 1px solid #b9c9f6; border-radius: 8px; background: #eaf0ff; }
  .lab-block .lab-block { background: #f9fbff; }
  .lab-copy { margin: 0; overflow-wrap: anywhere; }
  [data-tone="accent"] { color: #3730a3; font-weight: 700; }
  [data-tone="muted"] { color: #475569; }
}
body[data-wireframe] .lab-block { outline: 1px dashed #4f46e5; outline-offset: -2px; }
</style>
</head>
<body tabindex="0">
${markup(layout)}
<script>
window.addEventListener("message", (event) => {
  if (event.source !== window.parent || event.data?.type !== "layout-preview") return;
  const { classes, wireframe } = event.data;
  document.body.toggleAttribute("data-wireframe", wireframe);
  for (const element of document.querySelectorAll("[data-field]")) {
    element.className = "lab-block " + (classes[element.dataset.field] ?? "");
  }
});
</script>
</body>
</html>`;
}
