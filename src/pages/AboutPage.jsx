import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <div className="page-stack">
      <section className="page-header">
        <h1>Tentang RaPlay</h1>
        <p>
          Aplikasi katalog produk interaktif berbasis React, Vite, dan React Router yang
          mengintegrasikan data publik dari DummyJSON API.
        </p>
      </section>

      <section className="about-grid">
        <article className="info-card">
          <h3>Routing & Navigasi</h3>
          <p>
            Menggunakan <code>BrowserRouter</code>, nested route di dalam <code>MainLayout</code>,
            dan dynamic route <code>/produk/:id</code> untuk halaman detail produk tanpa reload
            halaman penuh.
          </p>
        </article>

        <article className="info-card">
          <h3>State Management</h3>
          <p>
            Menggabungkan Local State, Global State via <code>CatalogContext</code>, Server State
            dari API, URL State via <code>useSearchParams</code>, dan Controlled Form State.
          </p>
        </article>

        <article className="info-card">
          <h3>Separation of Concerns</h3>
          <p>
            Akses API dipisahkan ke <code>src/services/productService.js</code>, logika fetching &
            debounce ke <code>src/hooks/</code>, serta tampilan ke <code>src/components/</code> dan{" "}
            <code>src/pages/</code>.
          </p>
        </article>
      </section>

      <div className="about-cta">
        <Link to="/" className="btn-primary">
          Mulai Jelajahi Katalog
        </Link>
        <Link to="/koleksi" className="btn-secondary">
          Kelola Koleksi & Catatan
        </Link>
      </div>
    </div>
  );
}