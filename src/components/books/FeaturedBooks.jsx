import { Link } from 'react-router-dom';
import { books } from '../../mocks/books.js';
import BookGrid from './BookGrid.jsx';

function FeaturedBooks() {
  const featuredBooks = books
    .filter((book) => book.featured)
    .slice(0, 4);

  return (
    <section className="featured-books">

      <div className="section-heading">

        <div>
          <h2>Libros destacados</h2>

          <p>
            Descubre nuestra selección de lecturas recomendadas.
          </p>
        </div>

        <Link
          to="/books"
          className="view-all-books"
        >
          Ver todo el catálogo
        </Link>

      </div>

      <BookGrid books={featuredBooks} />

    </section>
  );
}

export default FeaturedBooks;