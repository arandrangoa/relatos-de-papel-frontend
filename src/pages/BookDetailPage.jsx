import { Link, useParams } from 'react-router-dom';

import BookDetails from '../components/books/BookDetails.jsx';
import ShoppingLayout from '../components/layout/ShoppingLayout.jsx';

import { books } from '../mocks/books.js';

function BookDetailPage() {
  const { bookId } = useParams();

  const book = books.find(
    (item) => String(item.id) === bookId
  );

  if (!book) {
    return (
      <section className="book-detail-page">

        <div className="book-not-found">

          <h1>Libro no encontrado</h1>

          <p>
            El libro que estás buscando no existe
            o no se encuentra disponible en nuestro catálogo.
          </p>

          <Link
            to="/books"
            className="book-back-button"
          >
            Volver al catálogo
          </Link>

        </div>

      </section>
    );
  }

  return (
    <section className="book-detail-page">

      <nav
        className="breadcrumb"
        aria-label="Ruta de navegación"
      >
        <Link to="/">Inicio</Link>

        <span aria-hidden="true">/</span>

        <Link to="/books">Catálogo</Link>

        <span aria-hidden="true">/</span>

        <span aria-current="page">
          {book.title}
        </span>
      </nav>

      <ShoppingLayout>

        <BookDetails
          key={book.id}
          book={book}
        />

        <div className="book-detail-navigation">

          <Link
            to="/books"
            className="book-back-button"
          >
            <span aria-hidden="true">←</span>

            Volver al catálogo
          </Link>

        </div>

      </ShoppingLayout>

    </section>
  );
}

export default BookDetailPage;