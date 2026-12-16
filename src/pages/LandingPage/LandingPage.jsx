import HeroSection from '../../components/layout/HeroSection/HeroSection.jsx';
import FeaturedBooks from '../../components/books/FeaturedBooks/FeaturedBooks.jsx';

function LandingPage() {
  return (
    <div className="landing-page">

      <HeroSection />

      <div id="libros-destacados">
        <FeaturedBooks />
      </div>

    </div>
  );
}

export default LandingPage;
