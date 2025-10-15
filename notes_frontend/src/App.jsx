import React, { useEffect } from "react";
import "./styles/global.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import NotesList from "./components/NotesList";
import NoteEditor from "./components/NoteEditor";
import { NotesProvider, useNotes } from "./context/NotesContext";
import { registerShortcut } from "./utils/keyboard";

function AppInner() {
  const { createNote } = useNotes();

  useEffect(() => {
    // Cmd/Ctrl + N to create a new note
    const unregister = registerShortcut(window, "Meta+N", () => {
      createNote();
    });
    return unregister;
  }, [createNote]);

  return (
    <div className="app-shell">
      <Header />
      <main className="layout" role="main">
        <Sidebar />
        <NotesList />
        <NoteEditor />
      </main>
    </div>
  );
}

// PUBLIC_INTERFACE
export default function App() {
  /** App component providing Notes context and composing layout. */
  return (
    <NotesProvider>
      <AppInner />
    </NotesProvider>
  );
}
