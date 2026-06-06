import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import styles from './styles/App.module.css';

/**
 * App — top-level shell
 * Layout: fixed NavBar → scrollable main → Footer
 *
 * Adding a page:
 *   1. Create src/pages/MyPage.tsx
 *   2. Add <Route path="/my-page" element={<MyPage />} /> below
 *   3. Add a NavLink in NavBar.tsx if needed
 */
export default function App() {
  return (
    <div className={styles.shell}>
      <NavBar wishlistCount={3} />

      <main id="main-content" className={styles.main} tabIndex={-1}>
        <Routes>
          <Route path="/"        element={<Home />} />
          {/* Add more routes below as your app grows */}
          {/* <Route path="/buy"  element={<Buy />} /> */}
          {/* <Route path="/rent" element={<Rent />} /> */}
          {/* <Route path="*"     element={<NotFound />} /> */}
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
