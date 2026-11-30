import { useEffect, useState } from "react";
import { fetchCategories, fetchProducts } from "../services/productService";

export function useProducts({
  query = "",
  category = "all",
  sortBy = "default",
  page = 1,
  limit = 12,
}) {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      setCategoriesLoading(true);
      try {
        const list = await fetchCategories({ signal: controller.signal });
        if (!controller.signal.aborted) {
          setCategories(list);
        }
      } catch (err) {
        if (err.name !== "AbortError" && !controller.signal.aborted) {
          console.error(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCategoriesLoading(false);
        }
      }
    }

    loadCategories();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const skip = Math.max(0, (page - 1) * limit);

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const result = await fetchProducts({
          query,
          category,
          sortBy,
          limit,
          skip,
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setProducts(result.products);
          setTotal(result.total);
        }
      } catch (err) {
        if (err.name !== "AbortError" && !controller.signal.aborted) {
          setError(err.message || "Terjadi kesalahan saat mengambil data produk.");
          setProducts([]);
          setTotal(0);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [query, category, sortBy, page, limit]);

  return {
    products,
    total,
    categories,
    loading,
    categoriesLoading,
    error,
  };
}