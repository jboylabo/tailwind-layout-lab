export async function copyGuideCode(code: string, clipboard?: Pick<Clipboard, "writeText">) {
  if (!code) return "empty";
  if (!clipboard) return "failed";

  try {
    await clipboard.writeText(code);
    return "copied";
  } catch {
    return "failed";
  }
}
