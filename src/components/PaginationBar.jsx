export default function PaginationBar({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);

  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }

  return (
    <nav className="pagination" aria-label="Navigasi Halaman Produk">
      <button
        type="button"
        className="page-btn"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        ← Sebelumnya
      </button>

      <div className="page-numbers">
        {start > 1 && (
          <>
            <button type="button" className="page-num" onClick={() => onPageChange(1)}>
              1
            </button>
            {start > 2 && <span className="page-dots">...</span>}
          </>
        )}

        {pages.map((num) => (
          <button
            key={num}
            type="button"
            className={`page-num ${num === currentPage ? "active" : ""}`}
            onClick={() => onPageChange(num)}
          >
            {num}
          </button>
        ))}

        {end < totalPages && (
          <>
            {end < totalPages - 1 && <span className="page-dots">...</span>}
            <button
              type="button"
              className="page-num"
              onClick={() => onPageChange(totalPages)}
            >
              {totalPages}
            </button>
          </>
        )}
      </div>

      <button
        type="button"
        className="page-btn"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Berikutnya →
      </button>
    </nav>
  );
}