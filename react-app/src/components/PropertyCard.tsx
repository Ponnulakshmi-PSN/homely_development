import { useState } from 'react';
import type { Property } from '../data/properties';
import { formatPrice } from '../data/properties';
import styles from '../styles/PropertyCard.module.css';

import villaImg from '../villa_card.png';
import apartmentImg from '../apartment_card.png';
import penthouseImg from '../penthouse_card.png';

const CARD_IMAGES: Record<string, string> = {
  '1': villaImg,
  '2': apartmentImg,
  '3': penthouseImg,
};

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const [wishlisted, setWishlisted] = useState(false);

  const tagLabel = property.listingType === 'sale' ? 'For Sale' : 'For Rent';
  const propertyImg = CARD_IMAGES[property.id];

  return (
    <article className={styles.card} aria-label={`${property.name}, ${tagLabel}`}>
      {/* Image area */}
      <div className={styles.imgArea} role="img" aria-label={`Photo of ${property.name}`}>
        {propertyImg ? (
          <img src={propertyImg} alt={property.name} className={styles.cardImage} />
        ) : (
          <div className={styles.placeholderGradient} style={{ background: property.imageGradient }}>
            <span className={styles.placeholderEmoji} aria-hidden="true">🏡</span>
          </div>
        )}
        <span className={styles.tag}>{tagLabel}</span>

        <button
          className={[styles.wishlistBtn, wishlisted ? styles.wishlisted : ''].join(' ')}
          onClick={() => setWishlisted(w => !w)}
          aria-label={wishlisted ? `Remove ${property.name} from wishlist` : `Save ${property.name} to wishlist`}
          aria-pressed={wishlisted}
        >
          <svg
            className={styles.heartIcon}
            viewBox="0 0 24 24"
            fill={wishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <p className={styles.price}>
          {formatPrice(property.price, property.listingType)}
        </p>
        <h2 className={styles.name}>{property.name}</h2>
        <p className={styles.location}>
          <svg
            className={styles.locIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{property.location}</span>
        </p>

        {/* Metadata row */}
        <div className={styles.meta} role="list" aria-label="Property details">
          <span className={styles.metaItem} role="listitem">
            <svg className={styles.metaIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 4v16M22 4v16M2 8h20M2 14h20M6 8v6M18 8v6" />
            </svg>
            <span>{property.bedrooms} Bed{property.bedrooms !== 1 ? 's' : ''}</span>
          </span>
          <span className={styles.metaItem} role="listitem">
            <svg className={styles.metaIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12h16c1.1 0 2-.9 2-2V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v7c0 1.1.9 2 2 2zM12 2v10M2 12v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-7" />
            </svg>
            <span>{property.bathrooms} Bath{property.bathrooms !== 1 ? 's' : ''}</span>
          </span>
          <span className={styles.metaItem} role="listitem">
            <svg className={styles.metaIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="9" y1="3" x2="9" y2="21" />
              <line x1="15" y1="3" x2="15" y2="21" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="3" y1="15" x2="21" y2="15" />
            </svg>
            <span>{property.sqft.toLocaleString()} sqft</span>
          </span>
        </div>
      </div>
    </article>
  );
}
