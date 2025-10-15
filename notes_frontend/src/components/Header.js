import React from "react";
import "../styles/global.css";
import { useNotes } from "../context/NotesContext";

// PUBLIC_INTERFACE
export default function Header() {
  /** Top app bar with brand and primary actions. */
  const { createNote } = useNotes();

  return (
    <header className="header" role="banner" aria-label="Top Bar">
      <div className="header-title">
        <span className="brand" aria-hidden>📝</span>
        <span>Notes App</span>
      </div>
      <div className="header-actions">
        <button className="btn primary" onClick={createNote} aria-label="Create Note">
          New note
          <span className="shortcut-hint"><kbd>⌘/Ctrl</kbd> + <kbd>N</kbd></span>
        </button>
      </div>
    </header>
  );
}
