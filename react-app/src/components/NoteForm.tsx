import { useState, type FormEvent } from "react";
import { useNotes } from "../context/NotesContext";
import styles from "../styles/NoteForm.module.css";

/**
 * NoteForm
 * --------
 * Controlled form to create a new note.
 * Clears itself after submission and focuses the title field.
 */
export default function NoteForm() {
  const { addNote } = useNotes();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();
    if (!trimmedTitle) return;

    addNote(trimmedTitle, trimmedBody);
    setTitle("");
    setBody("");

    // Return focus to title for rapid note entry
    (e.currentTarget.elements.namedItem("title") as HTMLInputElement)?.focus();
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <h2 className={styles.heading}>Add a Note</h2>

      <div className={styles.field}>
        <label htmlFor="note-title" className={styles.label}>
          Title <span aria-hidden="true">*</span>
        </label>
        <input
          id="note-title"
          name="title"
          type="text"
          className={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title…"
          required
          aria-required="true"
          maxLength={80}
          autoComplete="off"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="note-body" className={styles.label}>
          Body
        </label>
        <textarea
          id="note-body"
          name="body"
          className={styles.textarea}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write something…"
          rows={3}
          maxLength={500}
        />
      </div>

      <button
        type="submit"
        className={styles.submitBtn}
        disabled={!title.trim()}
        aria-disabled={!title.trim()}
      >
        Add Note
      </button>
    </form>
  );
}
