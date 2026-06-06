import { Link, useLocation } from "react-router-dom";
import styles from "../styles/NotFound.module.css";

export default function NotFound() {
  const location = useLocation();

  return (
    <div className={styles.page} role="main">
      <h1 className={styles.code} aria-label="Error 404">
        404
      </h1>
      <p className={styles.message}>
        The page <code>{location.pathname}</code> doesn't exist.
      </p>
      <Link to="/" className={styles.homeLink}>
        ← Back to Home
      </Link>
    </div>
  );
}
