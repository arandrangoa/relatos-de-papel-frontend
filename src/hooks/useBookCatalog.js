import { useState, useMemo } from 'react';
import { books } from '../mocks/books.js';

const BOOKS_PER_PAGE = 12;

function normalizeText(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function useBookCatalog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredBooks = useMemo(() => {
    const normalizedSearch = normalizeText(searchTerm);

    if (!normalizedSearch) {
      return books;
    }

    return books.filter((book) =>
      normalizeText(book.title).includes(normalizedSearch)
    );
  }, [searchTerm]);

  const totalBooks = filteredBooks.length;

  const totalPages = Math.ceil(
    totalBooks / BOOKS_PER_PAGE
  );

  const paginatedBooks = useMemo(() => {
    const startIndex =
      (currentPage - 1) * BOOKS_PER_PAGE;

    const endIndex = startIndex + BOOKS_PER_PAGE;

    return filteredBooks.slice(startIndex, endIndex);
  }, [filteredBooks, currentPage]);

  function handleSearch(value) {
    setSearchTerm(value);
    setCurrentPage(1);
  }

  function clearSearch() {
    setSearchTerm('');
    setCurrentPage(1);
  }

  function goToPage(page) {
    if (
      Number.isInteger(page) &&
      page >= 1 &&
      page <= totalPages
    ) {
      setCurrentPage(page);
    }
  }

  function nextPage() {
    setCurrentPage((page) =>
      page < totalPages ? page + 1 : page
    );
  }

  function previousPage() {
    setCurrentPage((page) =>
      page > 1 ? page - 1 : page
    );
  }

  return {
    searchTerm,
    currentPage,
    totalPages,
    totalBooks,
    paginatedBooks,
    booksPerPage: BOOKS_PER_PAGE,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
    handleSearch,
    clearSearch,
    goToPage,
    nextPage,
    previousPage,
  };
}