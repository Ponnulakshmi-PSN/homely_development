import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";
import { useNotes } from "../context/NotesContext";
import styles from "../styles/Notes.module.css";

/**
 * Notes page (protected)
 * ----------------------
 * Composes NoteForm + NoteList.
 * Only reachable when isAuthenticated === true (see ProtectedRoute).
 */
export default function Notes() {
  const { notes } = useNotes();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.heading}>My Notes</h1>
        <p className={styles.count} role="status" aria-live="polite">
          {notes.length} {notes.length === 1 ? "note" : "notes"}
        </p>
      </header>

      <NoteForm />
      <NoteList />
    </div>
  );
}
