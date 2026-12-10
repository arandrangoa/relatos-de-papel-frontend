import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

import CartItem from './CartItem.jsx';

import { useCart } from '../../hooks/useCart.js';
import { useAuth } from '../../hooks/useAuth.js';

import { formatCurrency } from '../../utils/formatCurrency.js';

function CartPanel() {
  const {
    cartItems,
    totalItems,
    totalPrice,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const { isAuthenticated } = useAuth();

  const location = useLocation();
  const cartRef = useRef(null);

  const isEmpty = cartItems.length === 0;

  useEffect(() => {
    if (location.hash === '#carrito') {
      cartRef.current?.scrollIntoView({
        block: 'start',
      });
    }
  }, [location.hash, location.key]);

  function handleClearCart() {
    const confirmed = window.confirm(
      '¿Estás seguro de que deseas vaciar el carrito?'
    );

    if (confirmed) {
      clearCart();
    }
  }

  return (
    <aside
      id="carrito"
      ref={cartRef}
      className="cart-panel"
      aria-labelledby="cart-panel-title"
    >

      <div className="cart-panel-header">

        <div className="cart-panel-heading">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="21" r="1" />

            <circle cx="20" cy="21" r="1" />

            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>

          <h2 id="cart-panel-title">
            Mi carrito
          </h2>

        </div>

        <p
          className="cart-panel-count"
          aria-live="polite"
        >
          {totalItems}{' '}
          {totalItems === 1
            ? 'unidad seleccionada'
            : 'unidades seleccionadas'}
        </p>

      </div>

      {isEmpty ? (

        <div className="cart-empty">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="54"
            height="54"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 7h12l1 14H5L6 7Z" />

            <path d="M9 9V6a3 3 0 0 1 6 0v3" />
          </svg>

          <h3>Tu carrito está vacío</h3>

          <p>
            Explora nuestro catálogo y añade los
            libros que más te gusten.
          </p>

          <Link
            to="/books"
            className="cart-explore-link"
          >
            Explorar catálogo
          </Link>

        </div>

      ) : (

        <>

          <div className="cart-items">

            {cartItems.map((item) => (
              <CartItem
                key={item.bookId}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}

          </div>

          <div className="cart-summary">

            <div className="cart-summary-row">

              <span>Subtotal</span>

              <strong>
                {formatCurrency(totalPrice)}
              </strong>

            </div>

            <div className="cart-summary-total">

              <span>Total</span>

              <strong aria-live="polite">
                {formatCurrency(totalPrice)}
              </strong>

            </div>

            <Link
              to="/checkout"
              className="cart-checkout-button"
            >
              Finalizar compra

              <span aria-hidden="true">
                →
              </span>
            </Link>

            {!isAuthenticated && (
              <p className="cart-auth-notice">
                Debes iniciar sesión para finalizar
                tu compra. Conservaremos los libros
                de tu carrito.
              </p>
            )}

            <button
              type="button"
              className="cart-clear-button"
              onClick={handleClearCart}
            >
              Vaciar carrito
            </button>

          </div>

        </>

      )}

    </aside>
  );
}

export default CartPanel;