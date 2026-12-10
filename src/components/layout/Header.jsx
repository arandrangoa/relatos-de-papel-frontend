import {
  Link,
  NavLink,
  useNavigate,
} from 'react-router-dom';

import { useAuth } from '../../hooks/useAuth.js';
import { useCart } from '../../hooks/useCart.js';

function Header() {
  const {
    user,
    isAuthenticated,
    logout,
  } = useAuth();

  const { totalItems } = useCart();

  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/', { replace: true });
  }

  return (
    <header className="site-header">
      <div className="header-container">

        <Link to="/" className="header-brand">
          Relatos de Papel
        </Link>

        <nav
          className="main-navigation"
          aria-label="Navegación principal"
        >
          <NavLink to="/" end>
            Inicio
          </NavLink>

          <NavLink to="/books">
            Catálogo
          </NavLink>

          {isAuthenticated && (
            <NavLink to="/profile">
              Mi perfil
            </NavLink>
          )}
        </nav>

        <div className="header-actions">

          <Link
            to="/books"
            className="header-cart"
            aria-label={`Carrito: ${totalItems} unidades`}
          >
            Carrito ({totalItems})
          </Link>

          {isAuthenticated ? (
            <div className="header-user">
              <span>
                Hola, {user.firstName}
              </span>

              <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
              >
                Cerrar sesión
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className="login-link"
            >
              Iniciar sesión
            </NavLink>
          )}

        </div>
      </div>
    </header>
  );
}

export default Header;