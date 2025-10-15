import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { NotesService } from "../services/NotesService";

// PUBLIC_INTERFACE
export const NotesContext = createContext(null);

// PUBLIC_INTERFACE
export function useNotes() {
  /** Hook to access notes context. */
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error("useNotes must be used within NotesProvider");
  return ctx;
}

// PUBLIC_INTERFACE
export function NotesProvider({ children }) {
  /** Provides notes data and actions to children. */
  const [notes, setNotes] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [query, setQuery] = useState("");

  const refresh = useCallback(async (q = query) => {
    const list = await NotesService.listNotes(q);
    setNotes(list);
    if (list.length && !activeId) setActiveId(list[0].id);
    if (!list.length) setActiveId(null);
  }, [activeId, query]);

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    refresh(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const createNote = useCallback(async () => {
    const note = await NotesService.createNote();
    await refresh(query);
    setActiveId(note.id);
    return note;
  }, [refresh, query]);

  const updateNote = useCallback(async (id, patch) => {
    const updated = await NotesService.updateNote(id, patch);
    await refresh(query);
    return updated;
  }, [refresh, query]);

  const deleteNote = useCallback(async (id) => {
    await NotesService.deleteNote(id);
    await refresh(query);
    // Adjust active note if needed
    if (id === activeId) {
      const next = await NotesService.listNotes(query);
      setActiveId(next[0]?.id ?? null);
    }
  }, [activeId, refresh, query]);

  const value = useMemo(() => ({
    notes,
    activeId,
    setActiveId,
    query,
    setQuery,
    createNote,
    updateNote,
    deleteNote,
    refresh,
  }), [notes, activeId, query, createNote, updateNote, deleteNote, refresh]);

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}
