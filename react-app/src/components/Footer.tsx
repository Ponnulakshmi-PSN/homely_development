import styles from '../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logoIcon} aria-hidden="true">⌂</span>
          <span>
            <span className={styles.name}>HOMELY</span>
            <span className={styles.tagline}>Real Estate</span>
          </span>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          <a href="#">Home</a>
          <a href="#">Buy</a>
          <a href="#">Rent</a>
          <a href="#">Sell</a>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
        </nav>

        <p className={styles.copy}>
          © {new Date().getFullYear()} Homely Real Estate. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
