import { NavLink } from 'react-router-dom';
import styles from '../styles/NavBar.module.css';

const NAV_LINKS = [
  { to: '/',        label: 'Home',     end: true },
  { to: '/buy',     label: 'Buy' },
  { to: '/rent',    label: 'Rent' },
  { to: '/sell',    label: 'Sell' },
  { to: '/about',   label: 'About Us' },
  { to: '/pages',   label: 'Pages', hasDropdown: true },
  { to: '/contact', label: 'Contact' },
];

interface NavBarProps {
  wishlistCount?: number;
}

export default function NavBar({ wishlistCount = 3 }: NavBarProps) {
  return (
    <>
      {/* Accessibility: keyboard skip link */}
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>

      <header className={styles.header} role="banner">
        <nav
          className={styles.nav}
          aria-label="Primary navigation"
        >
          {/* Logo */}
          <NavLink to="/" className={styles.brand} aria-label="Homely Real Estate — home">
            <svg
              className={styles.logoSvg}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {/* Modern geometric house logo */}
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span className={styles.logoTextWrapper}>
              <span className={styles.logoName}>HOMELY</span>
              <span className={styles.logoSub}>REAL ESTATE</span>
            </span>
          </NavLink>

          {/* Nav links */}
          <ul className={styles.links} role="list">
            {NAV_LINKS.map(({ to, label, end, hasDropdown }) => (
              <li key={to} className={styles.linkItem}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    [styles.link, isActive ? styles.active : ''].join(' ').trim()
                  }
                >
                  <span>{label}</span>
                  {hasDropdown && (
                    <svg
                      className={styles.chevronIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className={styles.actions}>
            <button
              className={styles.wishlistBtn}
              aria-label={`Wishlist — ${wishlistCount} saved properties`}
            >
              <svg
                className={styles.heartIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {wishlistCount > 0 && (
                <span className={styles.badge}>
                  {wishlistCount}
                </span>
              )}
            </button>

            <button className={styles.signInBtn}>
              Sign In / Register
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
