import { createContext, useContext, useEffect, useState } from "react";

const CatalogContext = createContext(null);

const WISHLIST_KEY = "raplay_wishlist_v1";
const NOTES_KEY = "raplay_custom_notes_v1";
const THEME_KEY = "raplay_theme_v1";

const DEFAULT_NOTES = [
  {
    id: "note-1",
    productName: "Mechanical Keyboard 75% Wireless",
    category: "laptops-accessories",
    budget: "850000",
    priority: "Tinggi",
    notes: "Cari yang switch tactile dan mendukung koneksi multi-device untuk ngoding.",
    createdAt: "30 Nov 2026",
  },
];

export function CatalogProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [customNotes, setCustomNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(NOTES_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_NOTES;
    } catch {
      return DEFAULT_NOTES;
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch (err) {
      console.error("Gagal menyimpan wishlist:", err);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(customNotes));
    } catch (err) {
      console.error("Gagal menyimpan catatan produk:", err);
    }
  }, [customNotes]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (err) {
      console.error("Gagal menyimpan tema:", err);
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  function isWishlisted(productId) {
    return wishlist.some((item) => item.id === Number(productId));
  }

  function toggleWishlist(product) {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [
        {
          id: product.id,
          title: product.title,
          price: product.price,
          category: product.category,
          rating: product.rating,
          thumbnail: product.thumbnail,
          brand: product.brand || "Umum",
        },
        ...prev,
      ];
    });
  }

  function removeWishlistItem(productId) {
    setWishlist((prev) => prev.filter((item) => item.id !== Number(productId)));
  }

  function addCustomNote(noteData) {
    const newNote = {
      id: `note-${Date.now()}`,
      ...noteData,
      createdAt: new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };
    setCustomNotes((prev) => [newNote, ...prev]);
  }

  function deleteCustomNote(noteId) {
    setCustomNotes((prev) => prev.filter((item) => item.id !== noteId));
  }

  return (
    <CatalogContext.Provider
      value={{
        wishlist,
        customNotes,
        theme,
        toggleTheme,
        isWishlisted,
        toggleWishlist,
        removeWishlistItem,
        addCustomNote,
        deleteCustomNote,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error("useCatalog harus digunakan di dalam CatalogProvider");
  }
  return context;
}