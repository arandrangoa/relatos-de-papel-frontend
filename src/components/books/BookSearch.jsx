function BookSearch({ searchTerm, onSearch, onClear }) {
  return (
    <div className="book-search">

      <label
        htmlFor="book-search-input"
        className="book-search-label"
      >
        Buscar por título
      </label>

      <div className="book-search-field">

        <svg
          className="book-search-icon"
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
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          id="book-search-input"
          type="search"
          className="book-search-input"
          placeholder="Escribe el título de un libro..."
          value={searchTerm}
          onChange={(event) => onSearch(event.target.value)}
          autoComplete="off"
        />

        {searchTerm && (
          <button
            type="button"
            className="book-search-clear"
            onClick={onClear}
            aria-label="Limpiar búsqueda"
          >
            Limpiar
          </button>
        )}

      </div>

      <p className="book-search-help">
        Encuentra libros escribiendo su título completo
        o una parte de él.
      </p>

    </div>
  );
}

export default BookSearch;