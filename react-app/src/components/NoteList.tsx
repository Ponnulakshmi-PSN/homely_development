import { useNotes } from "../context/NotesContext";
import NoteCard from "./NoteCard";
import styles from "../styles/NoteList.module.css";

/**
 * NoteList
 * --------
 * Renders the full list of notes from context.
 * Shows an empty-state message when there are no notes.
 */
export default function NoteList() {
  const { notes } = useNotes();

  if (notes.length === 0) {
    return (
      <p className={styles.empty} role="status">
        No notes yet — add one above!
      </p>
    );
  }

  return (
    <section aria-label="Notes list">
      <ul className={styles.list} role="list">
        {notes.map((note) => (
          <li key={note.id}>
            <NoteCard note={note} />
          </li>
        ))}
      </ul>
    </section>
  );
}
