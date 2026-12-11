import { useState } from 'react';
import { Link } from 'react-router-dom';

import OrderCard from './OrderCard.jsx';

import { getUserOrders } from '../../services/orderService.js';

function loadOrderHistory(userId) {
  try {
    return {
      orders: getUserOrders(userId, 5),
      error: '',
    };
  } catch {
    return {
      orders: [],
      error: 'No se pudo recuperar el historial de pedidos.',
    };
  }
}

function OrderHistory({ userId }) {
  const [history, setHistory] = useState(
    () => loadOrderHistory(userId)
  );

  const { orders, error } = history;

  function handleRetry() {
    setHistory(loadOrderHistory(userId));
  }

  return (
    <section className="profile-orders">

      <div className="profile-section-heading">

        <h2>Mis últimos pedidos</h2>

        <p>
          Consulta tus cinco pedidos más recientes
          y revisa los detalles de cada compra.
        </p>

      </div>

      {error ? (

        <div className="order-history-error">

          <p className="form-error" role="alert">
            {error}
          </p>

          <button
            type="button"
            className="order-retry-button"
            onClick={handleRetry}
          >
            Volver a intentar
          </button>

        </div>

      ) : orders.length === 0 ? (

        <div className="order-history-empty">

          <h3>Todavía no tienes pedidos</h3>

          <p>
            Explora nuestro catálogo y realiza
            tu primera compra.
          </p>

          <Link
            to="/books"
            className="book-back-button"
          >
            Explorar catálogo
          </Link>

        </div>

      ) : (

        <>

          <div className="order-history-list">

            {orders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
              />
            ))}

          </div>

          <p className="order-history-count">
            Mostrando {orders.length}{' '}
            {orders.length === 1
              ? 'pedido reciente'
              : 'pedidos recientes'}.
          </p>

        </>

      )}

    </section>
  );
}

export default OrderHistory;