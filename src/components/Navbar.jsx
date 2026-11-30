import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCatalog } from "../context/CatalogContext";

function SunIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { wishlist, customNotes, theme, toggleTheme } = useCatalog();

  const totalSaved = wishlist.length + customNotes.length;

  function closeMenu() {
    setIsMobileMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-badge">RP</span>
          <div>
            <span className="brand-title">RaPlay</span>
            <span className="brand-sub">Interactive Product Catalog</span>
          </div>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Buka atau tutup navigasi"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? "Tutup" : "Menu"}
        </button>

        <nav className={`nav-links ${isMobileMenuOpen ? "open" : ""}`}>
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Katalog Produk
          </NavLink>

          <NavLink
            to="/koleksi"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Koleksi & Catatan
            <span className="nav-pill">{totalSaved}</span>
          </NavLink>

          <NavLink
            to="/tentang"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Tentang
          </NavLink>

          <button
            type="button"
            className="theme-btn"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Aktifkan Dark Mode" : "Aktifkan Light Mode"}
            title={theme === "light" ? "Dark Mode" : "Light Mode"}
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
        </nav>
      </div>
    </header>
  );
}