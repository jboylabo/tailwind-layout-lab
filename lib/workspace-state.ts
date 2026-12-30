import type { Challenge } from "./curriculum";

export type PreviewMode = "practice" | "target" | "compare";

type FieldValues = Record<string, string>;

type EditorState = {
  classes: FieldValues;
  beforeReset: FieldValues | null;
};

export function fieldValues(fields: Challenge["fields"], key: "start" | "target"): FieldValues {
  return Object.fromEntries(Object.entries(fields).map(([id, field]) => [id, field[key]]));
}

export function hasFieldChanges(classes: FieldValues, start: FieldValues): boolean {
  return Object.keys(classes).length !== Object.keys(start).length ||
    Object.entries(start).some(([id, value]) => classes[id] !== value);
}

export function nextModeOnEdit(mode: PreviewMode): PreviewMode {
  return mode === "target" ? "practice" : mode;
}

export function applyReset(state: EditorState, start: FieldValues): EditorState {
  if (!hasFieldChanges(state.classes, start)) return state;
  return { classes: start, beforeReset: state.classes };
}

export function applyUndoReset(state: EditorState): EditorState {
  if (!state.beforeReset) return state;
  return { classes: state.beforeReset, beforeReset: null };
}
