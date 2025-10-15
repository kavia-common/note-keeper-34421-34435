import React from "react";
import "../styles/global.css";
import { useNotes } from "../context/NotesContext";
import { summarize } from "../types";

// PUBLIC_INTERFACE
export default function NotesList() {
  /** List panel with search to filter notes by title/body. */
  const { notes, activeId, setActiveId, query, setQuery } = useNotes();

  return (
    <section className="panel list" aria-label="Notes List" role="region">
      <div className="search" role="search">
        <input
          aria-label="Search notes"
          type="search"
          placeholder="Search notes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="notes-list" role="list">
        {notes.length === 0 ? (
          <div style={{ padding: 16, color: "var(--color-text-secondary)" }}>
            No notes found.
          </div>
        ) : (
          notes.map((n) => (
            <button
              key={n.id}
              role="listitem"
              className={`note-item ${n.id === activeId ? "active" : ""}`}
              onClick={() => setActiveId(n.id)}
            >
              <div className="note-title">{n.title || "Untitled"}</div>
              <div className="note-meta">
                {new Date(n.updatedAt).toLocaleString()}
              </div>
              {n.body ? (
                <div style={{ marginTop: 6, color: "var(--color-text-secondary)", fontSize: 13 }}>
                  {summarize(n.body, 120)}
                </div>
              ) : null}
            </button>
          ))
        )}
      </div>
    </section>
  );
}
