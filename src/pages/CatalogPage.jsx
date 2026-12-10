import { useRef } from 'react';
import { Link } from 'react-router-dom';

import BookSearch from '../components/books/BookSearch.jsx';
import BookGrid from '../components/books/BookGrid.jsx';
import Pagination from '../components/common/Pagination.jsx';
import ShoppingLayout from '../components/layout/ShoppingLayout.jsx';

import { useBookCatalog } from '../hooks/useBookCatalog.js';

function CatalogPage() {
  const resultsRef = useRef(null);

  const {
    searchTerm,
    currentPage,
    totalPages,
    totalBooks,
    paginatedBooks,
    booksPerPage,
    handleSearch,
    clearSearch,
    goToPage,
  } = useBookCatalog();

  const firstResult =
    totalBooks === 0
      ? 0
      : (currentPage - 1) * booksPerPage + 1;

  const lastResult = Math.min(
    currentPage * booksPerPage,
    totalBooks
  );

  function handlePageChange(page) {
    goToPage(page);

    resultsRef.current?.scrollIntoView({
      block: 'start',
    });
  }

  return (
    <section className="catalog-page">

      <nav
        className="breadcrumb"
        aria-label="Ruta de navegación"
      >
        <Link to="/">Inicio</Link>

        <span aria-hidden="true">/</span>

        <span aria-current="page">
          Catálogo
        </span>
      </nav>

      <div className="catalog-heading">

        <span className="catalog-eyebrow">
          Nuestra colección
        </span>

        <h1>Catálogo de libros</h1>

        <p>
          Encuentra tu próxima historia entre nuestra
          colección de libros y descubre nuevas lecturas.
        </p>

      </div>

      <ShoppingLayout>

        <div className="catalog-search-container">

          <BookSearch
            searchTerm={searchTerm}
            onSearch={handleSearch}
            onClear={clearSearch}
          />

        </div>

        <div
          className="catalog-results"
          ref={resultsRef}
        >

          <div
            className="catalog-results-header"
            aria-live="polite"
            aria-atomic="true"
          >

            <div>
              <h2 className="catalog-results-count">
                {totalBooks}{' '}
                {totalBooks === 1
                  ? 'libro encontrado'
                  : 'libros encontrados'}
              </h2>

              {searchTerm.trim() && (
                <p className="catalog-search-term">
                  Resultados para: “{searchTerm.trim()}”
                </p>
              )}
            </div>

            {totalBooks > 0 && (
              <p className="catalog-results-range">
                Mostrando {firstResult}–{lastResult} de{' '}
                {totalBooks}
              </p>
            )}

          </div>

          <BookGrid books={paginatedBooks} />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />

        </div>

      </ShoppingLayout>

    </section>
  );
}

export default CatalogPage;