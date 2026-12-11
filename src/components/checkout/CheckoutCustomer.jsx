function CheckoutCustomer({ user }) {
  return (
    <section className="checkout-card">

      <div className="checkout-card-heading">
        <h2>Datos del cliente</h2>

        <p>
          Información asociada a tu cuenta.
        </p>
      </div>

      <dl className="checkout-customer-grid">

        <div className="checkout-customer-field">
          <dt>Nombre completo</dt>

          <dd>
            {user.firstName} {user.lastName}
          </dd>
        </div>

        <div className="checkout-customer-field">
          <dt>Correo electrónico</dt>
          <dd>{user.email}</dd>
        </div>

        <div className="checkout-customer-field">
          <dt>Teléfono</dt>
          <dd>{user.phone}</dd>
        </div>

        <div className="checkout-customer-field">
          <dt>Dirección</dt>
          <dd>{user.address}</dd>
        </div>

        <div className="checkout-customer-field">
          <dt>Ciudad</dt>
          <dd>{user.city}</dd>
        </div>

        <div className="checkout-customer-field">
          <dt>País</dt>
          <dd>{user.country}</dd>
        </div>

      </dl>

    </section>
  );
}

export default CheckoutCustomer;