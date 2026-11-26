# Bakery API 🧁

## Deskripsi
Bakery API adalah REST API untuk mengelola operasional bakery, mulai dari pengelolaan kategori dan produk, pemesanan pelanggan, hingga pembayaran. API ini dibuat menggunakan NestJS, TypeORM, dan PostgreSQL.

Sistem pemesanan menggunakan metode pickup (pelanggan mengambil pesanan langsung di bakery).

## Tujuan
- Memudahkan pengelolaan produk bakery.
- Mengelola pesanan pelanggan.
- Mengelola stok produk.
- Mencatat pembayaran pesanan.
- Menyediakan REST API yang terstruktur dan terdokumentasi.

## Fitur
- **Categories:** CRUD kategori produk.
- **Products:** CRUD produk, harga, stok, dan status aktif.
- **Orders:** Membuat pesanan, melihat pesanan, dan mengubah status pesanan.
- **Stock Management:** Stok berkurang saat pesanan dikonfirmasi dan dikembalikan ketika pesanan yang telah dikonfirmasi dibatalkan.
- **Payments:** Mencatat pembayaran dengan metode CASH, TRANSFER, dan QRIS.
- **Validation:** Validasi request menggunakan DTO dan class-validator.
- **API Documentation:** Dokumentasi endpoint menggunakan Swagger.

## Teknologi
- Node.js
- NestJS
- TypeScript
- TypeORM
- PostgreSQL
- Supabase
- Swagger
- class-validator

## Database
Bakery API menggunakan PostgreSQL dengan lima tabel utama:

1. `categories` — menyimpan kategori produk.
2. `products` — menyimpan informasi produk dan stok.
3. `orders` — menyimpan data pesanan pelanggan.
4. `order_items` — menyimpan detail produk pada pesanan.
5. `payments` — menyimpan data pembayaran.

## Endpoint Utama

### Categories
- `POST /categories`
- `GET /categories`
- `GET /categories/:id`
- `PATCH /categories/:id`
- `DELETE /categories/:id`

### Products
- `POST /products`
- `GET /products`
- `GET /products/:id`
- `PATCH /products/:id`
- `DELETE /products/:id`

### Orders
- `POST /orders`
- `GET /orders`
- `GET /orders/:id`
- `PATCH /orders/:id/status`

### Payments
- `POST /payments`
- `GET /payments`
- `GET /payments/:id`

## Cara Menjalankan Project

### 1. Clone Repository
```bash
git clone [URL_REPOSITORY]
cd bakery-api
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Konfigurasi Environment
Buat file `.env` pada root project dan isi:

```env
DATABASE_URL=your_database_connection_string
```

Gunakan connection string PostgreSQL dari Supabase.

### 4. Jalankan Migration
```bash
npm run migration:run
```

### 5. Jalankan Aplikasi
```bash
npm run start:dev
```

## Dokumentasi API
Dokumentasi API dapat diakses melalui Swagger setelah aplikasi dijalankan:

`http://localhost:3000/api`

Swagger digunakan untuk melihat endpoint, request body, response, dan melakukan pengujian API.

## Status Pesanan
- `PENDING`
- `CONFIRMED`
- `PROCESSING`
- `READY`
- `COMPLETED`
- `CANCELLED`

## Metode Pembayaran
- `CASH`
- `TRANSFER`
- `QRIS`

## Batasan Sistem
- Sistem hanya melayani pickup.
- Belum memiliki autentikasi dan role pengguna.
- Stok yang dikelola merupakan stok produk jadi.
- Belum memiliki fitur pengiriman atau kurir.

## Developer
Individual Backend Project
