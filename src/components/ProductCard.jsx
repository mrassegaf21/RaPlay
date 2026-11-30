import { Link } from "react-router-dom";
import { useCatalog } from "../context/CatalogContext";

export default function ProductCard({ product, index = 0 }) {
  const { isWishlisted, toggleWishlist } = useCatalog();
  const saved = isWishlisted(product.id);
  const formattedIndex = String(index + 1).padStart(2, "0");

  return (
    <article className="product-card">
      <Link to={`/produk/${product.id}`} className="product-media">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-thumb"
          loading="lazy"
        />
        <span className="product-index">#{formattedIndex}</span>
      </Link>

      <div className="product-body">
        <div className="product-meta-top">
          <span className="product-category">{product.category}</span>
          <span className="product-rating">★ {Number(product.rating).toFixed(1)}</span>
        </div>

        <h2 className="product-title">
          <Link to={`/produk/${product.id}`}>{product.title}</Link>
        </h2>

        <p className="product-desc">{product.description}</p>

        <div className="product-footer">
          <div className="product-price-wrap">
            <span className="product-brand">{product.brand || "Umum"}</span>
            <p className="product-price">${Number(product.price).toFixed(2)}</p>
          </div>

          <div className="product-actions">
            <button
              type="button"
              className={`btn-save ${saved ? "is-saved" : ""}`}
              onClick={() => toggleWishlist(product)}
              aria-pressed={saved}
            >
              {saved ? "Tersimpan" : "Simpan"}
            </button>

            <Link to={`/produk/${product.id}`} className="btn-ghost">
              Lihat
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}