import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>Relatos de Papel</h2>

          <p>
            Tu próxima historia comienza aquí.
          </p>
        </div>

        <nav
          className="footer-navigation"
          aria-label="Navegación del pie de página"
        >
          <Link to="/">
            Inicio
          </Link>

          <Link to="/books">
            Catálogo
          </Link>
        </nav>

        <div className="footer-copyright">
          <p>
            © {currentYear} Relatos de Papel.
          </p>

          <p>
            Desarrollado por AMZ Software Solutions.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;