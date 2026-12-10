import { useAuth } from '../hooks/useAuth.js';

function ProfilePage() {
  const { user } = useAuth();

  return (
    <section className="profile-page">
      <div className="profile-container">

        <h1>Mi perfil</h1>

        <p>
          Bienvenido a tu cuenta, {user.firstName}.
        </p>

        <section className="profile-personal-info">
          <h2>Información personal</h2>

          <dl>
            <dt>Nombres</dt>
            <dd>{user.firstName}</dd>

            <dt>Apellidos</dt>
            <dd>{user.lastName}</dd>

            <dt>Correo electrónico</dt>
            <dd>{user.email}</dd>

            <dt>Teléfono</dt>
            <dd>{user.phone}</dd>

            <dt>Dirección</dt>
            <dd>{user.address}</dd>

            <dt>Ciudad</dt>
            <dd>{user.city}</dd>

            <dt>País</dt>
            <dd>{user.country}</dd>
          </dl>
        </section>

        <section className="profile-orders">
          <h2>Mis últimos pedidos</h2>

          <p>
            Aquí podrás consultar tu historial de compras.
          </p>
        </section>

      </div>
    </section>
  );
}

export default ProfilePage;