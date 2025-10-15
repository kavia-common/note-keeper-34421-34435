import { nowIso } from "../types";

/**
 * NotesService abstracts data operations so it can be swapped with a real API later.
 * Currently persists notes in localStorage.
 */
const STORAGE_KEY = "notes.app.v1";
const FIRST_RUN_KEY = "notes.app.v1.seeded";

// PUBLIC_INTERFACE
export const NotesService = {
  /** List notes with optional search query (matches title/body). */
  async listNotes(query = "") {
    const notes = getAll();
    if (!query) return notes.sort(sortByUpdated);
    const q = query.toLowerCase();
    return notes
      .filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          (n.body || "").toLowerCase().includes(q)
      )
      .sort(sortByUpdated);
  },

  /** Get a single note by id. */
  async getNote(id) {
    const notes = getAll();
    return notes.find((n) => n.id === id) || null;
  },

  /** Create and persist a new note. */
  async createNote(partial = {}) {
    const notes = getAll();
    const id = cryptoRandomId();
    const now = nowIso();
    const note = {
      id,
      title: partial.title || "Untitled",
      body: partial.body || "",
      createdAt: now,
      updatedAt: now,
    };
    notes.push(note);
    setAll(notes);
    return note;
  },

  /** Update an existing note by id with patch fields. */
  async updateNote(id, patch) {
    const notes = getAll();
    const idx = notes.findIndex((n) => n.id === id);
    if (idx === -1) return null;
    const updated = { ...notes[idx], ...patch, updatedAt: nowIso() };
    notes[idx] = updated;
    setAll(notes);
    return updated;
  },

  /** Delete a note by id. */
  async deleteNote(id) {
    const notes = getAll().filter((n) => n.id !== id);
    setAll(notes);
    return true;
  },
};

function sortByUpdated(a, b) {
  return new Date(b.updatedAt) - new Date(a.updatedAt);
}

function getAll() {
  ensureSeed();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function setAll(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

function ensureSeed() {
  if (localStorage.getItem(FIRST_RUN_KEY)) return;
  const now = nowIso();
  const demo = [
    {
      id: cryptoRandomId(),
      title: "Welcome to Notes",
      body:
        "This is your Ocean Professional themed Notes App.\n\n" +
        "- Use Ctrl/Cmd+N to create a new note\n" +
        "- Use Ctrl/Cmd+S to save the current note\n" +
        "- Search by title/body from the list panel\n\nEnjoy!",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: cryptoRandomId(),
      title: "Project Ideas",
      body:
        "• Build a personal dashboard\n" +
        "• Write a blog post about React patterns\n" +
        "• Explore service abstraction for easy API swaps",
      createdAt: now,
      updatedAt: now,
    },
  ];
  setAll(demo);
  localStorage.setItem(FIRST_RUN_KEY, "1");
}

function cryptoRandomId() {
  // Fast id generator using crypto if available
  if (window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }
  return "id-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}
