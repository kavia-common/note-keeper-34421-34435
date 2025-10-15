import React, { useEffect, useMemo, useState } from "react";
import "../styles/global.css";
import { useNotes } from "../context/NotesContext";
import { registerShortcut } from "../utils/keyboard";

// PUBLIC_INTERFACE
export default function NoteEditor() {
  /** Editor panel for the selected note. Supports Ctrl/Cmd+S to save. */
  const { notes, activeId, updateNote, deleteNote, createNote } = useNotes();
  const active = useMemo(() => notes.find((n) => n.id === activeId) || null, [notes, activeId]);

  const [title, setTitle] = useState(active?.title || "");
  const [body, setBody] = useState(active?.body || "");
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    setTitle(active?.title || "");
    setBody(active?.body || "");
    setDirty(false);
  }, [activeId, active?.title, active?.body]);

  useEffect(() => {
    const unregister = registerShortcut(window, "Meta+S", () => {
      if (active) doSave();
    });
    return unregister;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, title, body]);

  async function doSave() {
    if (!active) return;
    await updateNote(active.id, { title: title || "Untitled", body });
    setDirty(false);
  }

  async function onDelete() {
    if (!active) return;
    // Simple confirm
    // eslint-disable-next-line no-restricted-globals
    const ok = window.confirm("Delete this note?");
    if (ok) {
      await deleteNote(active.id);
    }
  }

  async function onNew() {
    await createNote();
  }

  if (!active) {
    return (
      <section className="panel editor" aria-label="Editor Panel">
        <div className="editor-header">
          <span style={{ fontWeight: 600 }}>No note selected</span>
          <div style={{ flex: 1 }} />
          <button className="btn primary" onClick={onNew}>New note</button>
        </div>
        <div style={{ padding: 16, color: "var(--color-text-secondary)" }}>
          Select a note from the list or create a new one.
        </div>
      </section>
    );
  }

  return (
    <section className="panel editor" aria-label="Editor Panel">
      <div className="editor-header">
        <button className="btn primary" onClick={doSave} aria-label="Save note">
          Save
          <span className="shortcut-hint"><kbd>⌘/Ctrl</kbd> + <kbd>S</kbd></span>
        </button>
        <button className="btn danger" onClick={onDelete} aria-label="Delete note">
          Delete
        </button>
        <div style={{ flex: 1 }} />
        {dirty ? <span style={{ color: "var(--color-secondary)", fontSize: 12 }}>Unsaved changes</span> : null}
      </div>
      <div className="editor-content">
        <input
          className="input-title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setDirty(true);
          }}
          placeholder="Note title"
          aria-label="Note title"
        />
        <textarea
          className="textarea-body"
          value={body}
          onChange={(e) => {
            setBody(e.target.value);
            setDirty(true);
          }}
          placeholder="Start typing..."
          aria-label="Note body"
        />
      </div>
    </section>
  );
}
