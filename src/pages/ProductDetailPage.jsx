import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import StatusState from "../components/StatusState";
import { useCatalog } from "../context/CatalogContext";
import { fetchProductById } from "../services/productService";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isWishlisted, toggleWishlist } = useCatalog();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadDetail() {
      setLoading(true);
      setError("");

      try {
        const detail = await fetchProductById(id, { signal: controller.signal });
        if (!controller.signal.aborted) {
          setProduct(detail);
          setSelectedImage(detail.thumbnail || detail.images?.[0] || "");
        }
      } catch (err) {
        if (err.name !== "AbortError" && !controller.signal.aborted) {
          setError(err.message || "Gagal memuat detail produk.");
          setProduct(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadDetail();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <StatusState
        type="loading"
        title="Memuat detail produk..."
        message={`Mengambil informasi produk dengan ID #${id}.`}
      />
    );
  }

  if (error || !product) {
    return (
      <StatusState
        type="error"
        title="Detail produk tidak tersedia"
        message={error || "Data produk tidak ditemukan."}
        actionLabel="Kembali ke Katalog"
        onAction={() => navigate("/")}
      />
    );
  }

  const saved = isWishlisted(product.id);
  const gallery =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [product.thumbnail].filter(Boolean);

  return (
    <div className="page-stack">
      <div>
        <Link to="/" className="back-link">
          ← Kembali ke Katalog Produk
        </Link>
      </div>

      <section className="detail-card">
        <div className="detail-gallery">
          <div className="detail-main-img-wrap">
            <img
              src={selectedImage || product.thumbnail}
              alt={product.title}
              className="detail-main-img"
            />
          </div>

          {gallery.length > 1 && (
            <div className="detail-thumbs">
              {gallery.map((imgUrl, index) => (
                <button
                  key={`${imgUrl}-${index}`}
                  type="button"
                  className={`thumb-btn ${selectedImage === imgUrl ? "active" : ""}`}
                  onClick={() => setSelectedImage(imgUrl)}
                >
                  <img src={imgUrl} alt={`${product.title} ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <div className="detail-badges">
            <span className="product-category-tag">{product.category}</span>
            <span className="detail-stock">
              {product.stock > 0 ? `Stok: ${product.stock} unit` : "Stok Habis"}
            </span>
          </div>

          <h1>{product.title}</h1>
          <p className="detail-brand">
            Brand: <strong>{product.brand || "RaPlay Official"}</strong> • Rating:{" "}
            <strong>★ {Number(product.rating).toFixed(2)}</strong>
          </p>

          <div className="detail-price-row">
            <span className="detail-price">${Number(product.price).toFixed(2)}</span>
            {product.discountPercentage > 0 && (
              <span className="discount-badge">-{product.discountPercentage}%</span>
            )}
          </div>

          <p className="detail-description">{product.description}</p>

          <div className="detail-specs">
            <div className="spec-item">
              <span>SKU</span>
              <strong>{product.sku || `RP-${product.id}`}</strong>
            </div>
            <div className="spec-item">
              <span>Garansi</span>
              <strong>{product.warrantyInformation || "Garansi Standar"}</strong>
            </div>
            <div className="spec-item">
              <span>Pengiriman</span>
              <strong>{product.shippingInformation || "Pengiriman Reguler"}</strong>
            </div>
            <div className="spec-item">
              <span>Status Retur</span>
              <strong>{product.returnPolicy || "Kebijakan Standar"}</strong>
            </div>
          </div>

          <div className="detail-actions">
            <button
              type="button"
              className={`btn-save large ${saved ? "saved" : ""}`}
              onClick={() => toggleWishlist(product)}
            >
              {saved ? "✓ Tersimpan di Koleksi" : "+ Simpan ke Koleksi"}
            </button>

            <Link to="/koleksi" className="btn-secondary">
              Lihat Koleksi & Catatan
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}