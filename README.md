# RaPlay

**RaPlay** adalah aplikasi katalog produk interaktif berbasis web yang dirancang untuk membantu pengguna menjelajahi, mencari, menyaring, dan membandingkan berbagai produk dengan lebih mudah.

Dibangun menggunakan React dan Vite, RaPlay menghadirkan pengalaman eksplorasi produk yang responsif, dilengkapi halaman detail, koleksi produk tersimpan, catatan pribadi, serta pilihan tema terang dan gelap.

## Fitur Utama

### 1. Katalog Produk
- Menampilkan daftar produk yang diperoleh dari DummyJSON API.
- Pencarian produk dengan mekanisme *debounce* agar permintaan pencarian lebih efisien.
- Filter produk berdasarkan kategori.
- Pengurutan produk berdasarkan harga atau rating.
- Paginasi untuk memudahkan navigasi antardaftar produk.
- Sinkronisasi parameter pencarian dan paginasi dengan URL.

### 2. Detail Produk
- Menampilkan informasi produk secara lebih lengkap.
- Galeri gambar produk.
- Informasi merek, kategori, harga, diskon, rating, dan ketersediaan stok.
- Aksi untuk menyimpan produk ke koleksi pribadi.

### 3. Koleksi dan Catatan Pribadi
- Menyimpan produk yang ingin dilihat kembali.
- Mengelola daftar produk pilihan.
- Menambahkan dan mengelola catatan pribadi terkait produk.
- Validasi formulir untuk membantu menjaga kelengkapan input.
- Menyimpan data koleksi dan catatan menggunakan `localStorage`, sehingga tetap tersedia setelah halaman dimuat ulang pada browser yang sama.

### 4. Tema Tampilan
- Mendukung tema terang (*light mode*) dan gelap (*dark mode*).
- Menggunakan CSS Custom Properties untuk mengelola warna dan elemen visual.
- Menyesuaikan tampilan agar tetap nyaman digunakan pada berbagai ukuran layar.

### 5. Animasi dan Interaksi
- Efek *parallax* pada bagian hero menggunakan GSAP dan ScrollTrigger.
- Latar belakang bergerak lebih lambat dibandingkan teks dan visual utama ketika halaman di-scroll.
- Animasi disesuaikan untuk perangkat seluler agar tetap ringan.
- Mendukung preferensi aksesibilitas `prefers-reduced-motion` dengan menonaktifkan animasi ketika pengguna memilih pengurangan gerakan.

## Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| React | Membangun antarmuka berbasis komponen |
| Vite | Development server dan proses build |
| React Router | Mengatur navigasi ant halaman |
| Context API | Mengelola state katalog secara terpusat |
| JavaScript (JSX) | Logika dan interaksi aplikasi |
| CSS3 | Styling, layout, dan responsive design |
| GSAP | Mengelola animasi antarmuka |
| ScrollTrigger | Menghubungkan animasi dengan aktivitas scroll |
| DummyJSON API | Menyediakan data produk |
| localStorage | Menyimpan koleksi dan catatan pengguna di browser |

### Tipografi

- **Fraunces** — digunakan untuk memberikan karakter pada elemen heading.
- **Plus Jakarta Sans** — digunakan untuk teks dan antarmuka.
- **JetBrains Mono** — digunakan untuk elemen tertentu yang membutuhkan karakter monospace.

## Struktur Folder

```text
RaPlay/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── FilterToolbar.jsx
│   │   ├── MainLayout.jsx
│   │   ├── Navbar.jsx
│   │   ├── PaginationBar.jsx
│   │   ├── ProductCard.jsx
│   │   └── StatusState.jsx
│   ├── context/
│   │   └── CatalogContext.jsx
│   ├── hooks/
│   │   ├── useDebounce.js
│   │   └── useProducts.js
│   ├── pages/
│   │   ├── AboutPage.jsx
│   │   ├── CatalogPage.jsx
│   │   ├── CollectionPage.jsx
│   │   └── ProductDetailPage.jsx
│   ├── services/
│   │   └── productService.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Menjalankan Proyek Secara Lokal

Pastikan Node.js dan npm sudah terpasang pada perangkat.

**1. Clone repository**

```bash
git clone https://github.com/mrassegaf21/RaPlay.git
```

**2. Masuk ke direktori proyek**

```bash
cd RaPlay
```

**3. Pasang seluruh dependensi**

```bash
npm install
```

**4. Jalankan development server**

```bash
npm run dev
```

Setelah server berjalan, buka alamat lokal yang ditampilkan di terminal, biasanya:

```text
http://localhost:5173
```

## Perintah yang Tersedia

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan aplikasi dalam mode development |
| `npm run build` | Membuat hasil build untuk production |
| `npm run preview` | Menjalankan preview hasil build |

Untuk memeriksa hasil build sebelum deployment:

```bash
npm run build
```

## Sumber Data

RaPlay menggunakan **[DummyJSON](https://dummyjson.com/)** sebagai sumber data produk.

Data katalog diperoleh melalui API, sedangkan koleksi produk dan catatan pribadi disimpan secara lokal menggunakan `localStorage` pada browser pengguna.

## Pengembangan

RaPlay dikembangkan sebagai proyek aplikasi web dengan fokus pada pengelolaan data katalog, komponen antarmuka yang terstruktur, pengalaman pengguna, serta penerapan interaksi dan animasi yang tetap memperhatikan responsivitas dan aksesibilitas.

---

**RaPlay** — Explore products, save what matters.