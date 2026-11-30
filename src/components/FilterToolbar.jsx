export default function FilterToolbar({
  searchInput,
  onSearchChange,
  category,
  onCategoryChange,
  sortBy,
  onSortChange,
  categories,
  categoriesLoading,
  totalResults,
  onResetFilters,
}) {
  const hasActiveFilter =
    searchInput.trim() !== "" || category !== "all" || sortBy !== "default";

  return (
    <section className="toolbar-card" aria-label="Pencarian dan Filter Produk">
      <div className="toolbar-grid">
        <div className="field-group">
          <label htmlFor="search-product">Cari Produk</label>
          <input
            id="search-product"
            type="search"
            value={searchInput}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Ketik nama produk, merek, atau kata kunci..."
          />
        </div>

        <div className="field-group">
          <label htmlFor="filter-category">Kategori</label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            disabled={categoriesLoading}
          >
            <option value="all">Semua Kategori</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="sort-product">Urutkan</label>
          <select
            id="sort-product"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="default">Default (Terbaru)</option>
            <option value="price-asc">Harga: Termurah → Termahal</option>
            <option value="price-desc">Harga: Termahal → Termurah</option>
            <option value="rating-desc">Rating Tertinggi</option>
            <option value="title-asc">Nama: A → Z</option>
            <option value="title-desc">Nama: Z → A</option>
          </select>
        </div>
      </div>

      <div className="toolbar-bottom">
        <p className="result-count">
          Menampilkan <strong>{totalResults}</strong> produk sesuai kriteria
        </p>

        {hasActiveFilter && (
          <button type="button" className="btn-reset" onClick={onResetFilters}>
            Reset Filter
          </button>
        )}
      </div>
    </section>
  );
}