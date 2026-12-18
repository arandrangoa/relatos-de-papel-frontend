import './ProfileInformation.css';

function ProfileInformation({ user }) {
  return (
    <section className="profile-personal-info">

      <div className="profile-section-heading">
        <h2>Información personal</h2>

        <p>Consulta los datos asociados a tu cuenta.</p>
      </div>

      <dl className="profile-information-grid">

        <div className="profile-information-field">
          <dt>Nombres</dt>
          <dd>{user.firstName}</dd>
        </div>

        <div className="profile-information-field">
          <dt>Apellidos</dt>
          <dd>{user.lastName}</dd>
        </div>

        <div className="profile-information-field">
          <dt>Correo electrónico</dt>
          <dd>{user.email}</dd>
        </div>

        <div className="profile-information-field">
          <dt>Teléfono</dt>
          <dd>{user.phone}</dd>
        </div>

        <div className="profile-information-field">
          <dt>Dirección</dt>
          <dd>{user.address}</dd>
        </div>

        <div className="profile-information-field">
          <dt>Ciudad</dt>
          <dd>{user.city}</dd>
        </div>

        <div className="profile-information-field">
          <dt>País</dt>
          <dd>{user.country}</dd>
        </div>

      </dl>

    </section>
  );
}

export default ProfileInformation;
