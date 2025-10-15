export function nowIso() {
  return new Date().toISOString();
}

export function summarize(text, max = 100) {
  if (!text) return "";
  return text.length > max ? text.slice(0, max) + "…" : text;
}
