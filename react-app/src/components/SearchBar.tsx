import { useState } from 'react';
import styles from '../styles/SearchBar.module.css';

type Tab = 'buy' | 'rent' | 'sell';

const TABS: { id: Tab; label: string }[] = [
  { id: 'buy',  label: 'Buy'  },
  { id: 'rent', label: 'Rent' },
  { id: 'sell', label: 'Sell' },
];

const PROPERTY_TYPES = ['House', 'Apartment', 'Condo', 'Villa', 'Penthouse'];
const MIN_PRICES = ['$100,000', '$200,000', '$300,000', '$500,000'];
const MAX_PRICES = ['$300,000', '$500,000', '$750,000', '$1,000,000', '$2,000,000+'];

export default function SearchBar() {
  const [activeTab, setActiveTab] = useState<Tab>('buy');

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    console.info('Search triggered');
  }

  return (
    <div className={styles.wrapper} role="search" aria-label="Property search">
      {/* Tabs */}
      <div className={styles.tabs} role="tablist">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            role="tab"
            aria-selected={activeTab === id}
            className={[styles.tab, activeTab === id ? styles.tabActive : ''].join(' ')}
            onClick={() => setActiveTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Search form */}
      <form onSubmit={handleSearch} className={styles.form}>
        {/* Location */}
        <div className={styles.field}>
          <label htmlFor="search-location" className={styles.label}>Location</label>
          <div className={styles.inputWrapper}>
            <svg
              className={styles.inputIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <input
              id="search-location"
              type="text"
              className={styles.input}
              placeholder="Enter location"
              autoComplete="off"
            />
          </div>
        </div>

        {/* Property Type */}
        <div className={styles.field}>
          <label htmlFor="search-type" className={styles.label}>Property Type</label>
          <div className={styles.inputWrapper}>
            <svg
              className={styles.inputIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            <select id="search-type" className={styles.select}>
              <option value="">Select type</option>
              {PROPERTY_TYPES.map(t => <option key={t} value={t.toLowerCase()}>{t}</option>)}
            </select>
            <svg
              className={styles.selectChevron}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>

        {/* Min Price */}
        <div className={styles.field}>
          <label htmlFor="search-min" className={styles.label}>Min Price</label>
          <div className={styles.inputWrapper}>
            <svg
              className={styles.inputIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
              <line x1="9" y1="22" x2="9" y2="16" />
              <line x1="15" y1="22" x2="15" y2="16" />
              <line x1="9" y1="16" x2="15" y2="16" />
              <path d="M8 6h2M8 10h2M14 6h2M14 10h2" />
            </svg>
            <select id="search-min" className={styles.select} defaultValue="$100,000">
              {MIN_PRICES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <svg
              className={styles.selectChevron}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>

        {/* Max Price */}
        <div className={styles.field}>
          <label htmlFor="search-max" className={styles.label}>Max Price</label>
          <div className={styles.inputWrapper}>
            <svg
              className={styles.inputIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
              <line x1="9" y1="22" x2="9" y2="16" />
              <line x1="15" y1="22" x2="15" y2="16" />
              <line x1="9" y1="16" x2="15" y2="16" />
              <path d="M8 6h2M8 10h2M14 6h2M14 10h2" />
            </svg>
            <select id="search-max" className={styles.select} defaultValue="$500,000">
              {MAX_PRICES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <svg
              className={styles.selectChevron}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>

        {/* Submit */}
        <button type="submit" className={styles.searchBtn}>
          <svg
            className={styles.searchIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span>Search Properties</span>
        </button>
      </form>
    </div>
  );
}
