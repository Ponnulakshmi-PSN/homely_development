import type { Note } from "../context/NotesContext";
import { useNotes } from "../context/NotesContext";
import { formatDate, truncate } from "../utils/formatDate";
import styles from "../styles/NoteCard.module.css";

interface NoteCardProps {
  note: Note;
}

/**
 * NoteCard
 * --------
 * Displays a single note with title, date, a body preview, and a delete button.
 * Self-contained: reads `deleteNote` directly from context.
 */
export default function NoteCard({ note }: NoteCardProps) {
  const { deleteNote } = useNotes();

  return (
    <article className={styles.card} aria-label={`Note: ${note.title}`}>
      <header className={styles.cardHeader}>
        <h2 className={styles.title}>{note.title}</h2>
        <time className={styles.date} dateTime={note.createdAt}>
          {formatDate(note.createdAt)}
        </time>
      </header>

      <p className={styles.body}>{truncate(note.body, 120)}</p>

      <footer className={styles.cardFooter}>
        <button
          className={styles.deleteBtn}
          onClick={() => deleteNote(note.id)}
          aria-label={`Delete note: ${note.title}`}
        >
          Delete
        </button>
      </footer>
    </article>
  );
}
