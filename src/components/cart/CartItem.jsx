import { Link } from 'react-router-dom';

import QuantitySelector from '../common/QuantitySelector.jsx';

import { formatCurrency } from '../../utils/formatCurrency.js';

function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
}) {
  const { book, quantity, subtotal } = item;

  return (
    <article className="cart-item">

      <Link
        to={`/books/${book.id}`}
        className="cart-item-image-link"
      >
        <img
          src={book.coverImage}
          alt={`Portada de ${book.title}`}
          className="cart-item-image"
          loading="lazy"
          width="60"
          height="90"
        />
      </Link>

      <div className="cart-item-content">

        <Link
          to={`/books/${book.id}`}
          className="cart-item-title"
        >
          {book.title}
        </Link>

        <p className="cart-item-author">
          {book.author}
        </p>

        <p className="cart-item-unit-price">
          {formatCurrency(book.price)} / unidad
        </p>

        <div className="cart-item-quantity">

          <QuantitySelector
            value={quantity}
            max={book.stock}
            onChange={(newQuantity) =>
              onUpdateQuantity(
                book.id,
                newQuantity
              )
            }
          />

        </div>

        <p className="cart-item-subtotal">
          {formatCurrency(subtotal)}
        </p>

      </div>

      <button
        type="button"
        className="cart-item-remove"
        onClick={() => onRemove(book.id)}
        aria-label={`Eliminar ${book.title} del carrito`}
        title="Eliminar libro"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 6h18" />

          <path d="M19 6l-1 14H6L5 6" />

          <path d="M9 6V3h6v3" />

          <path d="M10 10v6" />

          <path d="M14 10v6" />
        </svg>
      </button>

    </article>
  );
}

export default CartItem;