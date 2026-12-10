import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency.js';

function BookCard({ book }) {
  const isAvailable = book.stock > 0;

  return (
    <article className="book-card">

      <Link
        to={`/books/${book.id}`}
        className="book-card-image-link"
        aria-label={`Ver detalles de ${book.title}`}
      >
        <img
          src={book.coverImage}
          alt={`Portada de ${book.title}`}
          className="book-card-image"
          loading="lazy"
          width="300"
          height="450"
        />
      </Link>

      <div className="book-card-content">

        <span className="book-card-category">
          {book.category}
        </span>

        <h3 className="book-card-title">
          <Link to={`/books/${book.id}`}>
            {book.title}
          </Link>
        </h3>

        <p className="book-card-author">
          {book.author}
        </p>

        <div className="book-card-rating">
          <span aria-hidden="true">★</span>

          <span>
            {book.rating.toFixed(1)} / 5
          </span>
        </div>

        <div className="book-card-information">

          <span className="book-card-price">
            {formatCurrency(book.price)}
          </span>

          <span
            className={`book-card-stock ${
              isAvailable ? 'in-stock' : 'out-of-stock'
            }`}
          >
            {isAvailable ? 'Disponible' : 'Agotado'}
          </span>

        </div>

        <Link
          to={`/books/${book.id}`}
          className="book-card-detail-button"
        >
          Ver detalle
        </Link>

      </div>

    </article>
  );
}

export default BookCard;