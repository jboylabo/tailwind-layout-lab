const key = "tailwind-layout-lab:completed";
const event = "tailwind-layout-lab:progress";
const empty = "[]";
let fallback: string | undefined;

export function readCompletion(raw: string | null): string[] {
  try {
    const value: unknown = JSON.parse(raw ?? empty);
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function getProgress() {
  if (fallback !== undefined) return fallback;
  try {
    return window.localStorage.getItem(key) ?? empty;
  } catch {
    return empty;
  }
}

export const getServerProgress = () => empty;

export function subscribeProgress(listener: () => void) {
  window.addEventListener(event, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(event, listener);
    window.removeEventListener("storage", listener);
  };
}

export function toggleCompletion(id: string) {
  const ids = new Set(readCompletion(getProgress()));
  if (ids.has(id)) ids.delete(id);
  else ids.add(id);
  const next = JSON.stringify([...ids]);
  try {
    window.localStorage.setItem(key, next);
    fallback = undefined;
  } catch {
    fallback = next;
  }
  window.dispatchEvent(new Event(event));
}
