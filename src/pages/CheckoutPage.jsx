import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import CheckoutCustomer from '../components/checkout/CheckoutCustomer.jsx';
import CheckoutItems from '../components/checkout/CheckoutItems.jsx';
import CheckoutSummary from '../components/checkout/CheckoutSummary.jsx';

import { useAuth } from '../hooks/useAuth.js';
import { useCart } from '../hooks/useCart.js';

import { createOrder } from '../services/orderService.js';
import { formatCurrency } from '../utils/formatCurrency.js';

function CheckoutPage() {
  const { user } = useAuth();

  const {
    cartItems,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart();

  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  function handleConfirmPurchase() {
    if (isSubmitting || cartItems.length === 0) {
      return;
    }

    setError('');
    setIsSubmitting(true);

    let newOrder;

    try {
      newOrder = createOrder(
        user.id,
        cartItems
      );
    } catch {
      setError(
        'No se pudo registrar el pedido. ' +
        'Comprueba los productos e inténtalo nuevamente.'
      );

      setIsSubmitting(false);
      return;
    }

    window.alert(
      '¡Compra realizada correctamente!\n\n' +
      `Número de pedido: ${newOrder.orderNumber}\n` +
      `Importe total: ${formatCurrency(newOrder.total)}\n\n` +
      'Gracias por comprar en Relatos de Papel.'
    );

    clearCart();

    navigate('/books', {
      replace: true,
    });

    window.scrollTo({
      top: 0,
      behavior: 'instant',
    });
  }

  return (
    <section className="checkout-page">

      <nav
        className="breadcrumb"
        aria-label="Ruta de navegación"
      >
        <Link to="/">Inicio</Link>

        <span aria-hidden="true">/</span>

        <Link to="/books">Catálogo</Link>

        <span aria-hidden="true">/</span>

        <span aria-current="page">
          Finalizar compra
        </span>
      </nav>

      <div className="checkout-heading">

        <span className="checkout-eyebrow">
          Último paso
        </span>

        <h1>Finalizar compra</h1>

        <p>
          Revisa los datos de tu pedido antes
          de confirmar la compra.
        </p>

      </div>

      {cartItems.length === 0 ? (

        <div className="checkout-empty">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 7h12l1 14H5L6 7Z" />
            <path d="M9 9V6a3 3 0 0 1 6 0v3" />
          </svg>

          <h2>No tienes productos en el carrito</h2>

          <p>
            Añade algunos libros a tu carrito
            antes de finalizar una compra.
          </p>

          <Link
            to="/books"
            className="cart-checkout-button"
          >
            Explorar catálogo
          </Link>

        </div>

      ) : (

        <div className="checkout-layout">

          <div className="checkout-main">

            <CheckoutCustomer user={user} />

            <CheckoutItems items={cartItems} />

          </div>

          <CheckoutSummary
            totalItems={totalItems}
            totalPrice={totalPrice}
            onConfirm={handleConfirmPurchase}
            isSubmitting={isSubmitting}
            error={error}
          />

        </div>

      )}

    </section>
  );
}

export default CheckoutPage;