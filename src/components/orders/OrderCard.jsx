import { Link } from 'react-router-dom';

import { books } from '../../mocks/books.js';

import { formatCurrency } from '../../utils/formatCurrency.js';
import { formatDate } from '../../utils/formatDate.js';

const booksById = new Map(
  books.map((book) => [book.id, book])
);

const ORDER_STATUSES = {
  COMPLETED: {
    label: 'Completado',
    className: 'completed',
  },

  DELIVERED: {
    label: 'Entregado',
    className: 'completed',
  },

  SHIPPED: {
    label: 'Enviado',
    className: 'shipped',
  },

  PROCESSING: {
    label: 'En preparación',
    className: 'processing',
  },

  PENDING: {
    label: 'Pendiente',
    className: 'pending',
  },

  CANCELLED: {
    label: 'Cancelado',
    className: 'cancelled',
  },

  CONFIRMED: {
    label: 'Confirmado',
    className: 'completed',
  },
};

function OrderCard({ order }) {
  const status = ORDER_STATUSES[order.status] ?? {
    label: order.status || 'Sin estado',
    className: 'unknown',
  };

  const totalUnits = order.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <details className="order-card">

      <summary className="order-card-header">

        <div className="order-card-icon">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3 3 7.5v9L12 21l9-4.5v-9L12 3Z" />

            <path d="m3 7.5 9 4.5 9-4.5" />

            <path d="M12 12v9" />

            <path d="m7.5 5.25 9 4.5" />
          </svg>

        </div>

        <div className="order-card-information">

          <h3>{order.orderNumber}</h3>

          <p>
            {formatDate(order.date)}
            {' · '}
            {totalUnits}{' '}
            {totalUnits === 1
              ? 'unidad'
              : 'unidades'}
          </p>

        </div>

        <span
          className={`order-status ${status.className}`}
        >
          {status.label}
        </span>

        <strong className="order-card-total">
          {formatCurrency(order.total)}
        </strong>

        <svg
          className="order-expand-icon"
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>

      </summary>

      <div className="order-card-content">

        <h4>Productos del pedido</h4>

        <div className="order-items">

          {order.items.map((item) => {
            const book = booksById.get(item.bookId);

            const subtotal =
              Math.round(item.unitPrice * 100) *
              item.quantity / 100;

            return (
              <article
                key={item.bookId}
                className="order-item"
              >

                {book && (
                  <Link
                    to={`/books/${book.id}`}
                    className="order-item-image-link"
                  >
                    <img
                      src={book.coverImage}
                      alt={`Portada de ${book.title}`}
                      className="order-item-image"
                      loading="lazy"
                      width="50"
                      height="75"
                    />
                  </Link>
                )}

                <div className="order-item-information">

                  {book ? (
                    <Link
                      to={`/books/${book.id}`}
                      className="order-item-title"
                    >
                      {book.title}
                    </Link>
                  ) : (
                    <span className="order-item-title">
                      Libro no disponible
                    </span>
                  )}

                  {book && (
                    <p className="order-item-author">
                      {book.author}
                    </p>
                  )}

                  <p className="order-item-quantity">
                    {item.quantity}{' '}
                    {item.quantity === 1
                      ? 'unidad'
                      : 'unidades'}
                    {' × '}
                    {formatCurrency(item.unitPrice)}
                  </p>

                </div>

                <strong className="order-item-subtotal">
                  {formatCurrency(subtotal)}
                </strong>

              </article>
            );
          })}

        </div>

        <div className="order-detail-total">

          <span>Total del pedido</span>

          <strong>
            {formatCurrency(order.total)}
          </strong>

        </div>

      </div>

    </details>
  );
}

export default OrderCard;