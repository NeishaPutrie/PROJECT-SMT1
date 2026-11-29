
# Database Design — Bakery API

Bakery API menggunakan PostgreSQL sebagai database
dengan lima tabel utama untuk mengelola kategori,
produk, pesanan, detail pesanan, dan pembayaran.

## Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    CATEGORIES ||--o{ PRODUCTS : has
    PRODUCTS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--|{ ORDER_ITEMS : consists_of
    ORDERS ||--o| PAYMENTS : has

    CATEGORIES {
        uuid id PK
        varchar name
        varchar description
    }

    PRODUCTS {
        uuid id PK
        varchar name
        varchar description
        decimal price
        int stock
        uuid category_id FK
        boolean is_active
    }

    ORDERS {
        uuid id PK
        varchar order_number
        varchar customer_name
        varchar customer_phone
        decimal total_amount
        varchar status
        varchar notes
        timestamp pickup_date
    }

    ORDER_ITEMS {
        uuid id PK
        uuid order_id FK
        uuid product_id FK
        varchar product_name
        decimal unit_price
        int quantity
        decimal subtotal
    }

    PAYMENTS {
        uuid id PK
        uuid order_id FK
        decimal amount
        varchar method
        varchar status
    }
```

## Table Description

| Table | Description |
|---|---|
| categories | Menyimpan kategori produk bakery |
| products | Menyimpan data produk, harga, dan stok |
| orders | Menyimpan data pesanan pelanggan |
| order_items | Menyimpan detail produk dalam pesanan |
| payments | Menyimpan data pembayaran pesanan |

## Relationships

- Categories memiliki banyak Products.
- Products dapat digunakan dalam banyak Order Items.
- Orders memiliki satu atau lebih Order Items.
- Orders memiliki maksimal satu Payment.

## Notes

- Primary Key (PK) digunakan sebagai identitas unik setiap data.
- Foreign Key (FK) digunakan untuk menghubungkan tabel.
- Order Items menyimpan nama produk dan harga saat pemesanan.
- Stok produk berkurang saat order dikonfirmasi.
- Sistem pembayaran mendukung CASH, TRANSFER, dan QRIS.
