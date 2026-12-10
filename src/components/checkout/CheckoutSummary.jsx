import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency.js';

function CheckoutSummary({
  totalItems,
  totalPrice,
  onConfirm,
  isSubmitting,
  error,
}) {
  return (
    <aside
      className="checkout-summary"
      aria-labelledby="checkout-summary-title"
    >

      <h2 id="checkout-summary-title">
        Resumen del pedido
      </h2>

      <div className="checkout-summary-details">

        <div className="checkout-summary-row">

          <span>Unidades</span>

          <strong>
            {totalItems}
          </strong>

        </div>

        <div className="checkout-summary-row">

          <span>Subtotal</span>

          <strong>
            {formatCurrency(totalPrice)}
          </strong>

        </div>

      </div>

      <div className="checkout-summary-total">

        <span>Total a pagar</span>

        <strong>
          {formatCurrency(totalPrice)}
        </strong>

      </div>

      <div className="checkout-payment-notice">

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 11v5" />
          <path d="M12 8h.01" />
        </svg>

        <div>

          <strong>
            Compra simulada
          </strong>

          <p>
            No se realizará ningún cargo real
            ni se solicitarán datos bancarios.
          </p>

        </div>

      </div>

      {error && (
        <p
          className="form-error"
          role="alert"
        >
          {error}
        </p>
      )}

      <button
        type="button"
        className="checkout-confirm-button"
        disabled={isSubmitting || totalItems === 0}
        onClick={onConfirm}
      >
        {isSubmitting
          ? 'Procesando pedido...'
          : 'Confirmar compra'}
      </button>

      <Link
        to="/books#carrito"
        className="checkout-back-link"
      >
        ← Volver al carrito
      </Link>

    </aside>
  );
}

export default CheckoutSummary;