const BASE_URL = "https://dummyjson.com/products";

/**
 * Mengambil daftar produk dari DummyJSON dengan dukungan search, category, sort, dan pagination.
 */
export async function fetchProducts({
  query = "",
  category = "all",
  sortBy = "default",
  limit = 12,
  skip = 0,
  signal,
} = {}) {
  const trimmedQuery = query.trim();
  const hasCategory = category && category !== "all";

  let url = "";

  if (trimmedQuery) {
    // Endpoint pencarian DummyJSON
    const params = new URLSearchParams({
      q: trimmedQuery,
      limit: String(limit),
      skip: String(skip),
    });
    url = `${BASE_URL}/search?${params.toString()}`;
  } else if (hasCategory) {
    // Endpoint filter kategori DummyJSON
    const params = new URLSearchParams({
      limit: String(limit),
      skip: String(skip),
    });
    url = `${BASE_URL}/category/${encodeURIComponent(category)}?${params.toString()}`;
  } else {
    // Endpoint semua produk dengan pagination
    const params = new URLSearchParams({
      limit: String(limit),
      skip: String(skip),
    });
    url = `${BASE_URL}?${params.toString()}`;
  }

  // Tambahkan parameter sort bawaan DummyJSON jika dipilih
  if (sortBy && sortBy !== "default") {
    const sortMap = {
      "price-asc": { sortBy: "price", order: "asc" },
      "price-desc": { sortBy: "price", order: "desc" },
      "title-asc": { sortBy: "title", order: "asc" },
      "title-desc": { sortBy: "title", order: "desc" },
      "rating-desc": { sortBy: "rating", order: "desc" },
    };

    const mappedSort = sortMap[sortBy];
    if (mappedSort) {
      const separator = url.includes("?") ? "&" : "?";
      url = `${url}${separator}sortBy=${mappedSort.sortBy}&order=${mappedSort.order}`;
    }
  }

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Gagal memuat data produk (HTTP ${response.status})`);
  }

  const data = await response.json();
  let products = Array.isArray(data.products) ? data.products : [];

  // Jika user mencari kata kunci DAN memilih kategori tertentu sekaligus,
  // saring hasil pencarian di sisi klien agar tetap akurat.
  if (trimmedQuery && hasCategory) {
    products = products.filter(
      (item) => item.category?.toLowerCase() === category.toLowerCase()
    );
  }

  const total =
    trimmedQuery && hasCategory ? products.length : Number(data.total ?? products.length);

  return {
    products,
    total,
    limit,
    skip,
  };
}

/**
 * Mengambil detail satu produk berdasarkan ID.
 */
export async function fetchProductById(id, { signal } = {}) {
  const response = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`, {
    signal,
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Produk tidak ditemukan.");
    }
    throw new Error(`Gagal memuat detail produk (HTTP ${response.status})`);
  }

  return response.json();
}

/**
 * Mengambil daftar kategori produk dari DummyJSON.
 */
export async function fetchCategories({ signal } = {}) {
  const response = await fetch(`${BASE_URL}/categories`, { signal });
  if (!response.ok) {
    throw new Error("Gagal memuat daftar kategori produk.");
  }

  const data = await response.json();
  if (!Array.isArray(data)) return [];

  // DummyJSON bisa mengembalikan array string atau array object { slug, name, url }
  return data.map((cat) => {
    if (typeof cat === "string") {
      return {
        slug: cat,
        name: cat.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      };
    }
    return {
      slug: cat.slug,
      name: cat.name || cat.slug,
    };
  });
}