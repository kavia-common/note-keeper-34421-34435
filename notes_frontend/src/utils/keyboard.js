export function isMeta(e) {
  return e.ctrlKey || e.metaKey;
}

// PUBLIC_INTERFACE
export function registerShortcut(target, combo, handler) {
  /** Register a keyboard shortcut on a target element/window.
   * combo: string like "Meta+S" or "Meta+N"
   * Returns an unregister function.
   */
  const [mod, keyRaw] = combo.split("+");
  const key = keyRaw.toLowerCase();
  const listener = (e) => {
    const hit =
      ((mod.toLowerCase() === "meta" && isMeta(e)) ||
        (mod.toLowerCase() === "ctrl" && e.ctrlKey) ||
        (mod.toLowerCase() === "alt" && e.altKey) ||
        (mod.toLowerCase() === "shift" && e.shiftKey)) &&
      e.key.toLowerCase() === key;

    if (hit) {
      e.preventDefault();
      handler(e);
    }
  };
  target.addEventListener("keydown", listener);
  return () => target.removeEventListener("keydown", listener);
}
