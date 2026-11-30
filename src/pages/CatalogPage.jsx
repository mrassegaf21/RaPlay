import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FilterToolbar from "../components/FilterToolbar";
import PaginationBar from "../components/PaginationBar";
import ProductCard from "../components/ProductCard";
import StatusState from "../components/StatusState";
import { useDebounce } from "../hooks/useDebounce";
import { useProducts } from "../hooks/useProducts";

gsap.registerPlugin(ScrollTrigger);

const ITEMS_PER_PAGE = 12;

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const heroRef = useRef(null);

  const urlQuery = searchParams.get("q") || "";
  const urlCategory = searchParams.get("category") || "all";
  const urlSort = searchParams.get("sort") || "default";
  const parsedPage = Number.parseInt(searchParams.get("page") || "1", 10);
  const currentPage = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;

  const [searchInput, setSearchInput] = useState(urlQuery);
  const debouncedQuery = useDebounce(searchInput, 350);

  useEffect(() => {
    setSearchInput(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (debouncedQuery === urlQuery) return;

    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (debouncedQuery.trim()) {
        next.set("q", debouncedQuery.trim());
      } else {
        next.delete("q");
      }
      next.set("page", "1");
      return next;
    });
  }, [debouncedQuery, urlQuery, setSearchParams]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOk: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { motionOk } = context.conditions;
        if (!motionOk || !heroRef.current) return;

        const ctx = gsap.context(() => {
          gsap.to(".hero-bg-layer", {
            yPercent: 18,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          gsap.to(".hero-foreground", {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }, heroRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  const {
    products,
    total,
    categories,
    loading,
    categoriesLoading,
    error,
  } = useProducts({
    query: urlQuery,
    category: urlCategory,
    sortBy: urlSort,
    page: currentPage,
    limit: ITEMS_PER_PAGE,
  });

  const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));

  function handleCategoryChange(nextCategory) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (!nextCategory || nextCategory === "all") {
        next.delete("category");
      } else {
        next.set("category", nextCategory);
      }
      next.set("page", "1");
      return next;
    });
  }

  function handleSortChange(nextSort) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (!nextSort || nextSort === "default") {
        next.delete("sort");
      } else {
        next.set("sort", nextSort);
      }
      next.set("page", "1");
      return next;
    });
  }

  function handlePageChange(nextPage) {
    const safePage = Math.min(Math.max(1, nextPage), totalPages);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("page", String(safePage));
      return next;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleResetFilters() {
    setSearchInput("");
    setSearchParams({});
  }

  return (
    <div className="page-stack">
      <section ref={heroRef} className="editorial-head">
        <div className="hero-bg-layer" aria-hidden="true" />

        <div className="hero-foreground editorial-inner">
          <div className="editorial-copy">
            <span className="mono-kicker">RAPLAY • KATALOG PILIHAN</span>
            <h1>Temukan produk yang pas buat kebutuhan harianmu.</h1>
            <p>
              Bandingkan harga dan rating, saring sesuai kategori, lalu simpan barang incaranmu
              biar gampang dicek lagi nanti.
            </p>
          </div>

          <dl className="editorial-metrics">
            <div>
              <dt>Produk Tersedia</dt>
              <dd className="mono-num">{loading ? "—" : total}</dd>
            </div>
            <div>
              <dt>Halaman</dt>
              <dd className="mono-num">
                {currentPage} / {totalPages}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <FilterToolbar
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        category={urlCategory}
        onCategoryChange={handleCategoryChange}
        sortBy={urlSort}
        onSortChange={handleSortChange}
        categories={categories}
        categoriesLoading={categoriesLoading}
        totalResults={total}
        onResetFilters={handleResetFilters}
      />

      {loading && (
        <StatusState
          type="loading"
          title="Memuat katalog produk"
          message="Mengambil data terbaru dari server."
        />
      )}

      {!loading && error && (
        <StatusState
          type="error"
          title="Katalog gagal dimuat"
          message={error}
          actionLabel="Muat Ulang"
          onAction={() => window.location.reload()}
        />
      )}

      {!loading && !error && products.length === 0 && (
        <StatusState
          type="empty"
          title="Tidak ada produk yang cocok"
          message="Ubah kata kunci pencarian atau bersihkan filter aktif."
          actionLabel="Reset Filter"
          onAction={handleResetFilters}
        />
      )}

      {!loading && !error && products.length > 0 && (
        <>
          <section className="product-grid" aria-label="Daftar Produk">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </section>

          <PaginationBar
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}