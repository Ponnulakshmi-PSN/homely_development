import Hero from '../components/Hero';
import SearchBar from '../components/SearchBar';
import Services from '../components/Services';
import FeaturedProperties from '../components/FeaturedProperties';

/**
 * Home page
 * ---------
 * Composes the landing page:
 *   Hero → SearchBar (overlaps hero) → Services strip → Featured listings
 */
export default function Home() {
  return (
    <>
      {/* Full-bleed white hero */}
      <div style={{ background: '#fff' }}>
        <Hero />
        <SearchBar />
      </div>

      <Services />
      <FeaturedProperties />
    </>
  );
}
