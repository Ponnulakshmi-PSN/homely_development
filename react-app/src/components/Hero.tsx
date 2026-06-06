import styles from '../styles/Hero.module.css';
import homeImg from '../home.png';

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Hero">
      {/* Background/Image column (places image on right, fills half or more of width) */}
      <div className={styles.imageCol} aria-hidden="true">
        <img src={homeImg} alt="Modern Luxury House" className={styles.heroImage} />
        <div className={styles.gradientOverlay} />
      </div>

      {/* Text column (placed relatively on top of layout if narrow, or on the left) */}
      <div className={styles.textCol}>
        <h1 className={styles.heading}>
          Find Your Dream<br />Home Today
        </h1>
        <p className={styles.sub}>
          Discover the perfect place to live with our wide selection of<br />beautiful properties.
        </p>
        <div className={styles.ctas}>
          <a href="#featured" className={styles.btnPrimary}>
            <span>Explore Properties</span>
            <svg
              className={styles.arrowIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <button className={styles.btnVideo} aria-label="Watch introduction video">
            <span className={styles.playCircle} aria-hidden="true">
              <svg className={styles.playIcon} viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
            </span>
            <span>Watch Video</span>
          </button>
        </div>
      </div>
    </section>
  );
}
