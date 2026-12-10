import BookCard from './BookCard.jsx';

function BookGrid({ books }) {
  if (books.length === 0) {
    return (
      <div className="book-grid-empty">
        <h3>No se encontraron libros</h3>

        <p>
          Intenta realizar una búsqueda con otro título.
        </p>
      </div>
    );
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
        />
      ))}
    </div>
  );
}

export default BookGrid;