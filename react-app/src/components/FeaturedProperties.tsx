import PropertyCard from './PropertyCard';
import { PROPERTIES } from '../data/properties';
import styles from '../styles/FeaturedProperties.module.css';

export default function FeaturedProperties() {
  const featured = PROPERTIES.filter(p => p.featured);

  return (
    <section
      id="featured"
      className={styles.section}
      aria-labelledby="featured-heading"
    >
      {/* Section label */}
      <p className={styles.sectionLabel} aria-hidden="true">
        FEATURED PROPERTIES
      </p>

      {/* Section header row */}
      <div className={styles.header}>
        <h2 id="featured-heading" className={styles.heading}>
          Explore Our Featured Properties
        </h2>
        <button className={styles.viewAll} aria-label="View all properties">
          <span>View All Properties</span>
          <svg
            className={styles.btnArrow}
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
        </button>
      </div>

      {/* Cards grid */}
      <div
        className={styles.grid}
        role="list"
        aria-label="Featured property listings"
      >
        {featured.map(property => (
          <div key={property.id} role="listitem">
            <PropertyCard property={property} />
          </div>
        ))}
      </div>
    </section>
  );
}
