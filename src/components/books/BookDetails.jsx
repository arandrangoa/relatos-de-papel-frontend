import { useState } from 'react';

import QuantitySelector from '../common/QuantitySelector.jsx';

import { useCart } from '../../hooks/useCart.js';
import { formatCurrency } from '../../utils/formatCurrency.js';

function BookDetails({ book }) {
  const { cartItems, addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  const existingItem = cartItems.find(
    (item) => item.bookId === book.id
  );

  const quantityInCart = existingItem?.quantity ?? 0;

  const availableStock = Math.max(
    0,
    book.stock - quantityInCart
  );

  const selectedQuantity = Math.min(
    quantity,
    availableStock
  );

  const isAvailable = book.stock > 0;
  const canAddToCart = availableStock > 0;

  function handleQuantityChange(newQuantity) {
    setQuantity(newQuantity);
    setMessage('');
  }

  function handleAddToCart() {
    if (
      !canAddToCart ||
      selectedQuantity < 1 ||
      selectedQuantity > availableStock
    ) {
      return;
    }

    addToCart(book.id, selectedQuantity);

    setMessage(
      selectedQuantity === 1
        ? 'Libro añadido correctamente al carrito.'
        : `${selectedQuantity} unidades añadidas al carrito.`
    );

    setQuantity(1);
  }

  return (
    <article className="book-details">

      <div className="book-details-main">

        {/* Portada del libro */}

        <div className="book-details-cover-container">
          <img
            src={book.coverImage}
            alt={`Portada de ${book.title}`}
            className="book-details-cover"
            width="300"
            height="450"
          />
        </div>

        {/* Información principal */}

        <div className="book-details-content">

          <span className="book-details-category">
            {book.category}
          </span>

          <h1 className="book-details-title">
            {book.title}
          </h1>

          <p className="book-details-author">
            {book.author}
          </p>

          <div className="book-details-rating">
            <span aria-hidden="true">★</span>

            <span>
              {book.rating.toFixed(1)} / 5
            </span>
          </div>

          <p className="book-details-price">
            {formatCurrency(book.price)}
          </p>

          <div className="book-details-availability">

            {isAvailable ? (
              <span className="detail-stock-available">
                {book.stock} unidades disponibles
              </span>
            ) : (
              <span className="detail-stock-unavailable">
                Libro agotado
              </span>
            )}

          </div>

          {/* Selección de cantidad */}

          <div className="book-purchase-section">

            <span className="book-quantity-label">
              Cantidad
            </span>

            <QuantitySelector
              value={selectedQuantity}
              max={availableStock}
              onChange={handleQuantityChange}
              disabled={!canAddToCart}
            />

            {quantityInCart > 0 && (
              <p className="book-cart-quantity">
                Tienes {quantityInCart}{' '}
                {quantityInCart === 1
                  ? 'unidad'
                  : 'unidades'} en el carrito.
              </p>
            )}

            {isAvailable && !canAddToCart && (
              <p className="book-stock-warning">
                Has alcanzado la cantidad máxima disponible
                de este libro.
              </p>
            )}

            {canAddToCart && (
              <p className="book-details-subtotal">
                Subtotal:{' '}
                <strong>
                  {formatCurrency(
                    Math.round(book.price * 100) *
                    selectedQuantity / 100
                  )}
                </strong>
              </p>
            )}

            <button
              type="button"
              className="add-to-cart-button"
              disabled={!canAddToCart}
              onClick={handleAddToCart}
            >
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
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />

                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>

              {!isAvailable
                ? 'Agotado'
                : canAddToCart
                  ? 'Añadir al carrito'
                  : 'Stock máximo alcanzado'}
            </button>

            <p
              className="book-cart-success"
              role="status"
            >
              {message}
            </p>

          </div>

        </div>

      </div>

      {/* Descripción del libro */}

      <section className="book-description-section">

        <h2>Descripción</h2>

        <p>{book.description}</p>

      </section>

      {/* Características del libro */}

      <section className="book-information-section">

        <h2>Información del libro</h2>

        <dl className="book-information-grid">

          <div className="book-information-item">
            <dt>Autor</dt>
            <dd>{book.author}</dd>
          </div>

          <div className="book-information-item">
            <dt>Editorial</dt>
            <dd>{book.publisher}</dd>
          </div>

          <div className="book-information-item">
            <dt>Categoría</dt>
            <dd>{book.category}</dd>
          </div>

          <div className="book-information-item">
            <dt>Año de publicación</dt>
            <dd>{book.publicationYear}</dd>
          </div>

          <div className="book-information-item">
            <dt>Idioma</dt>
            <dd>{book.language}</dd>
          </div>

          <div className="book-information-item">
            <dt>Número de páginas</dt>
            <dd>{book.pages}</dd>
          </div>

          <div className="book-information-item">
            <dt>ISBN</dt>
            <dd>{book.isbn ?? 'No disponible'}</dd>
          </div>

        </dl>

      </section>

    </article>
  );
}

export default BookDetails;