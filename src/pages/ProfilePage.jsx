import { Link } from 'react-router-dom';

import ProfileInformation from '../components/profile/ProfileInformation.jsx';
import OrderHistory from '../components/orders/OrderHistory.jsx';

import { useAuth } from '../hooks/useAuth.js';

function ProfilePage() {
  const { user } = useAuth();

  const initials = [
    user.firstName.charAt(0),
    user.lastName.charAt(0),
  ].join('').toUpperCase();

  return (
    <section className="profile-page">

      <nav
        className="breadcrumb"
        aria-label="Ruta de navegación"
      >
        <Link to="/">Inicio</Link>

        <span aria-hidden="true">/</span>

        <span aria-current="page">
          Mi perfil
        </span>
      </nav>

      <div className="profile-container">

        <div className="profile-heading">

          <div
            className="profile-avatar"
            aria-hidden="true"
          >
            {user.avatar ? (
              <img
                src={user.avatar}
                alt=""
                className="profile-avatar-image"
              />
            ) : (
              <span>{initials}</span>
            )}
          </div>

          <div className="profile-heading-content">

            <span className="profile-eyebrow">
              Mi cuenta
            </span>

            <h1>Mi perfil</h1>

            <p>
              Hola, {user.firstName} {user.lastName}.
              Consulta tu información y tus compras.
            </p>

          </div>

        </div>

        <ProfileInformation user={user} />

        <OrderHistory
          key={user.id}
          userId={user.id}
        />

        <div className="profile-navigation">

          <Link
            to="/books"
            className="book-back-button"
          >
            <span aria-hidden="true">←</span>

            Continuar explorando el catálogo
          </Link>

        </div>

      </div>

    </section>
  );
}

export default ProfilePage;