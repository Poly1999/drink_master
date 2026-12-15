'use client';

import Image from 'next/image';
import './Pagination.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const maxVisible = 5;
  let start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, start + maxVisible - 1);
  start = Math.max(1, end - maxVisible + 1);

  const pages: number[] = [];

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return (
    <nav className='pagination' aria-label='Pagination'>
      <button
        type='button'
        className='pagination__arrow'
        aria-label='Previous page'
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <Image src='/icons/arrow-left.svg' alt='' width={24} height={24} />
      </button>
      <ul className='pagination__list'>
        {pages.map(page => (
          <li key={page}>
            <button
              type='button'
              onClick={() => onPageChange(page)}
              className={
                page === currentPage
                  ? 'pagination__btn pagination__btn--active'
                  : 'pagination__btn'
              }
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          </li>
        ))}
      </ul>
      <button
        type='button'
        className='pagination__arrow'
        aria-label='Next page'
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <Image src='/icons/arrow-right.svg' alt='' width={24} height={24} />
      </button>
    </nav>
  );
}

export default Pagination;
