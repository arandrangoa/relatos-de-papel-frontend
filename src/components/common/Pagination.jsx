function getVisiblePages(currentPage, totalPages) {
  const pages = [];

  for (let page = 1; page <= totalPages; page++) {
    const isFirstPage = page === 1;
    const isLastPage = page === totalPages;

    const isNearCurrentPage =
      page >= currentPage - 2 &&
      page <= currentPage + 2;

    if (
      isFirstPage ||
      isLastPage ||
      isNearCurrentPage
    ) {
      pages.push(page);
    }
  }

  const visiblePages = [];

  pages.forEach((page, index) => {
    const previousPage = pages[index - 1];

    if (
      index > 0 &&
      page - previousPage > 1
    ) {
      visiblePages.push(`ellipsis-${page}`);
    }

    visiblePages.push(page);
  });

  return visiblePages;
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) {
    return null;
  }

  const visiblePages = getVisiblePages(
    currentPage,
    totalPages
  );

  return (
    <nav
      className="pagination"
      aria-label="Paginación de resultados"
    >

      <button
        type="button"
        className="pagination-button pagination-direction"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Página anterior"
      >
        <span aria-hidden="true">‹</span>

        <span className="pagination-direction-text">
          Anterior
        </span>
      </button>

      <div className="pagination-pages">

        {visiblePages.map((page) => {
          if (typeof page === 'string') {
            return (
              <span
                key={page}
                className="pagination-ellipsis"
                aria-hidden="true"
              >
                ...
              </span>
            );
          }

          return (
            <button
              key={page}
              type="button"
              className={`pagination-button pagination-number ${
                currentPage === page ? 'active' : ''
              }`}
              onClick={() => onPageChange(page)}
              aria-label={`Página ${page}`}
              aria-current={
                currentPage === page ? 'page' : undefined
              }
            >
              {page}
            </button>
          );
        })}

      </div>

      <span className="pagination-mobile-summary">
        {currentPage} de {totalPages}
      </span>

      <button
        type="button"
        className="pagination-button pagination-direction"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Página siguiente"
      >
        <span className="pagination-direction-text">
          Siguiente
        </span>

        <span aria-hidden="true">›</span>
      </button>

    </nav>
  );
}

export default Pagination;