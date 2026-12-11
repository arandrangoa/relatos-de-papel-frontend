import { Link } from 'react-router-dom';

function HeroSection() {
  return (
    <section className="hero-section">

      <div className="hero-container">

        <div className="hero-content">

          <span className="hero-eyebrow">
            Bienvenido a Relatos de Papel
          </span>

          <h1>
            Tu próxima historia comienza aquí
          </h1>

          <p>
            Descubre nuevas historias, explora diferentes mundos
            y encuentra libros que te acompañarán en cada etapa
            de tu vida.
          </p>

          <div className="hero-actions">

            <Link
              to="/books"
              className="hero-primary-button"
            >
              Explorar catálogo
            </Link>

            <a
              href="#libros-destacados"
              className="hero-secondary-button"
            >
              Ver libros destacados
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HeroSection;