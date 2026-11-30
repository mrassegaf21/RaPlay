import { useState } from "react";
import { Link } from "react-router-dom";
import StatusState from "../components/StatusState";
import { useCatalog } from "../context/CatalogContext";

const INITIAL_FORM = {
  productName: "",
  category: "electronics",
  budget: "",
  priority: "Sedang",
  notes: "",
};

export default function CollectionPage() {
  const { wishlist, customNotes, removeWishlistItem, addCustomNote, deleteCustomNote } =
    useCatalog();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedMessage, setSubmittedMessage] = useState("");

  function handleFieldChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (submittedMessage) {
      setSubmittedMessage("");
    }
  }

  function validateForm(values) {
    const nextErrors = {};
    const trimmedName = values.productName.trim();
    const trimmedNotes = values.notes.trim();

    if (!trimmedName) {
      nextErrors.productName = "Nama produk wajib diisi.";
    } else if (trimmedName.length < 3) {
      nextErrors.productName = "Nama produk minimal terdiri dari 3 karakter.";
    }

    if (values.budget.trim() !== "") {
      const numericBudget = Number(values.budget);
      if (Number.isNaN(numericBudget) || numericBudget <= 0) {
        nextErrors.budget = "Estimasi budget harus berupa angka lebih dari 0.";
      }
    }

    if (!trimmedNotes) {
      nextErrors.notes = "Catatan produk wajib diisi.";
    } else if (trimmedNotes.length < 10) {
      nextErrors.notes = "Catatan minimal 10 karakter agar informatif.";
    }

    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedMessage("");
      return;
    }

    addCustomNote({
      productName: formData.productName.trim(),
      category: formData.category,
      budget: formData.budget.trim(),
      priority: formData.priority,
      notes: formData.notes.trim(),
    });

    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmittedMessage("Catatan produk berhasil ditambahkan ke daftar lokal.");
  }

  return (
    <div className="page-stack">
      <section className="page-header">
        <h1>Koleksi Produk & Catatan Riset</h1>
        <p>
          Kelola produk API yang kamu simpan sekaligus tambahkan catatan atau daftar incaran
          produk lokal melalui formulir tervalidasi.
        </p>
      </section>

      <section className="collection-layout">
        <div className="form-card">
          <h2>Tambah Catatan Produk</h2>
          <p className="card-subtitle">
            Formulir ini menggunakan <em>controlled inputs</em> dan validasi sebelum data disimpan.
          </p>

          {submittedMessage && (
            <div className="form-success" role="status">
              {submittedMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="note-form">
            <div className="field-group">
              <label htmlFor="productName">Nama Produk *</label>
              <input
                id="productName"
                name="productName"
                type="text"
                value={formData.productName}
                onChange={handleFieldChange}
                placeholder="Contoh: Monitor Ultrawide 27 Inch"
                className={errors.productName ? "input-error" : ""}
              />
              {errors.productName && (
                <span className="error-text">{errors.productName}</span>
              )}
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label htmlFor="category">Kategori</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleFieldChange}
                >
                  <option value="electronics">Electronics</option>
                  <option value="laptops-accessories">Laptops & Accessories</option>
                  <option value="smartphones">Smartphones</option>
                  <option value="home-decoration">Home Decoration</option>
                  <option value="other">Lainnya</option>
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="priority">Prioritas</label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleFieldChange}
                >
                  <option value="Tinggi">Tinggi</option>
                  <option value="Sedang">Sedang</option>
                  <option value="Rendah">Rendah</option>
                </select>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="budget">Estimasi Budget (Opsional)</label>
              <input
                id="budget"
                name="budget"
                type="number"
                min="1"
                value={formData.budget}
                onChange={handleFieldChange}
                placeholder="Contoh: 2500000"
                className={errors.budget ? "input-error" : ""}
              />
              {errors.budget && <span className="error-text">{errors.budget}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="notes">Catatan / Spesifikasi yang Dicari *</label>
              <textarea
                id="notes"
                name="notes"
                rows="4"
                value={formData.notes}
                onChange={handleFieldChange}
                placeholder="Tuliskan spesifikasi, kebutuhan, atau alasan produk ini dicatat (min. 10 karakter)..."
                className={errors.notes ? "input-error" : ""}
              />
              {errors.notes && <span className="error-text">{errors.notes}</span>}
            </div>

            <button type="submit" className="btn-primary full-width">
              Simpan Catatan Produk
            </button>
          </form>
        </div>

        <div className="saved-stack">
          <div className="saved-section">
            <div className="section-head">
              <h2>Produk Tersimpan ({wishlist.length})</h2>
              <Link to="/" className="text-link">
                + Jelajahi Katalog
              </Link>
            </div>

            {wishlist.length === 0 ? (
              <StatusState
                type="empty"
                title="Belum ada produk tersimpan"
                message="Klik tombol '+ Simpan' pada kartu produk atau halaman detail untuk menyimpannya di sini."
                actionLabel="Buka Katalog"
                onAction={() => {}}
              />
            ) : (
              <div className="wishlist-list">
                {wishlist.map((item) => (
                  <div key={item.id} className="wishlist-item">
                    <img src={item.thumbnail} alt={item.title} />
                    <div className="wishlist-meta">
                      <span className="mini-tag">{item.category}</span>
                      <h3>
                        <Link to={`/produk/${item.id}`}>{item.title}</Link>
                      </h3>
                      <p>
                        ${Number(item.price).toFixed(2)} • ★ {Number(item.rating).toFixed(1)}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn-danger-outline"
                      onClick={() => removeWishlistItem(item.id)}
                    >
                      Hapus
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="saved-section">
            <div className="section-head">
              <h2>Catatan Produk Lokal ({customNotes.length})</h2>
            </div>

            {customNotes.length === 0 ? (
              <p className="muted-copy">
                Belum ada catatan produk lokal. Gunakan formulir di samping untuk menambahkannya.
              </p>
            ) : (
              <div className="notes-list">
                {customNotes.map((note) => (
                  <article key={note.id} className="note-item">
                    <div className="note-top">
                      <span className="mini-tag">{note.category}</span>
                      <span className="priority-pill">Prioritas: {note.priority}</span>
                    </div>
                    <h3>{note.productName}</h3>
                    <p>{note.notes}</p>
                    <div className="note-bottom">
                      <span>
                        {note.budget
                          ? `Budget: Rp ${Number(note.budget).toLocaleString("id-ID")} • `
                          : ""}
                        {note.createdAt}
                      </span>
                      <button
                        type="button"
                        className="btn-danger-outline"
                        onClick={() => deleteCustomNote(note.id)}
                      >
                        Hapus
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}