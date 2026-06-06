import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Note {
  id: string;
  title: string;
  body: string;
  createdAt: string; // ISO date string
}

interface NotesContextValue {
  notes: Note[];
  addNote: (title: string, body: string) => void;
  deleteNote: (id: string) => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const NotesContext = createContext<NotesContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

const SEED_NOTES: Note[] = [
  {
    id: "1",
    title: "Welcome 👋",
    body: "This is your first note. Click 'Add Note' to create more.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "React Router v6",
    body: "Nested routes, Outlet, and useNavigate replace the old Switch/Redirect APIs.",
    createdAt: new Date().toISOString(),
  },
];

export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>(SEED_NOTES);

  const addNote = useCallback((title: string, body: string) => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title,
      body,
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return (
    <NotesContext.Provider value={{ notes, addNote, deleteNote }}>
      {children}
    </NotesContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useNotes(): NotesContextValue {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error("useNotes must be used inside <NotesProvider>");
  return ctx;
}
