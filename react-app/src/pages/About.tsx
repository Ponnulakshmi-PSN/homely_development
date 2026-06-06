import styles from "../styles/About.module.css";

export default function About() {
  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>About</h1>
      <p className={styles.lead}>
        This project is a production-ready scaffold for React + TypeScript apps
        using Vite as the build tool.
      </p>

      <section className={styles.section} aria-labelledby="stack-heading">
        <h2 id="stack-heading" className={styles.sectionHeading}>
          Tech Stack
        </h2>
        <ul className={styles.stackList} role="list">
          {STACK.map(({ name, version, role }) => (
            <li key={name} className={styles.stackItem}>
              <strong>{name}</strong> <span className={styles.version}>{version}</span>
              <span className={styles.role}> — {role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="structure-heading">
        <h2 id="structure-heading" className={styles.sectionHeading}>
          Adding a New Page
        </h2>
        <ol className={styles.steps}>
          <li>Create <code>src/pages/MyPage.tsx</code></li>
          <li>
            Add <code>&lt;Route path="/my-page" element=&#123;&lt;MyPage /&gt;&#125; /&gt;</code> in{" "}
            <code>src/routes/index.tsx</code>
          </li>
          <li>
            Optionally add a <code>&lt;NavLink&gt;</code> in{" "}
            <code>src/components/NavBar.tsx</code>
          </li>
        </ol>
      </section>
    </div>
  );
}

const STACK = [
  { name: "React", version: "18", role: "UI framework" },
  { name: "TypeScript", version: "5", role: "Type safety" },
  { name: "Vite", version: "5", role: "Build tool & dev server" },
  { name: "React Router", version: "v6", role: "Client-side routing" },
  { name: "CSS Modules", version: "—", role: "Scoped component styles" },
];
