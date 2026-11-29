
# API Endpoint Documentation — Bakery API

## Overview

Bakery API is a REST API for managing bakery products,
categories, customer orders, and payments.

Base URL:
`http://localhost:3000`

Swagger Documentation:
`http://localhost:3000/api`

## HTTP Methods

| Method | Description |
|---|---|
| GET | Retrieve data |
| POST | Create new data |
| PATCH | Update existing data |
| DELETE | Delete data |

---

## 1. Categories

| Method | Endpoint | Description |
|---|---|---|
| POST | `/categories` | Create a category |
| GET | `/categories` | Get all categories |
| GET | `/categories/:id` | Get category by ID |
| PATCH | `/categories/:id` | Update category |
| DELETE | `/categories/:id` | Delete category |

### Create Category

`POST /categories`

Request Body:

```json
{
  "name": "Cookies",
  "description": "Cookie products"
}
```

---

## 2. Products

| Method | Endpoint | Description |
|---|---|---|
| POST | `/products` | Create a product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product by ID |
| PATCH | `/products/:id` | Update product |
| DELETE | `/products/:id` | Delete product |

### Create Product

`POST /products`

Request Body:

```json
{
  "name": "Choco Chip Cookies",
  "description": "Homemade cookies with chocolate chips",
  "price": 25000,
  "stock": 20,
  "categoryId": "CATEGORY_UUID",
  "isActive": true
}
```

---

## 3. Orders

| Method | Endpoint | Description |
|---|---|---|
| POST | `/orders` | Create an order |
| GET | `/orders` | Get all orders |
| GET | `/orders/:id` | Get order by ID |
| PATCH | `/orders/:id/status` | Update order status |

### Create Order

`POST /orders`

Request Body:

```json
{
  "customerName": "Amanda",
  "customerPhone": "081234567890",
  "notes": "Order for pickup",
  "items": [
    {
      "productId": "PRODUCT_UUID",
      "quantity": 2
    }
  ]
}
```

### Update Order Status

`PATCH /orders/:id/status`

Request Body:

```json
{
  "status": "CONFIRMED"
}
```

Order Status:

- PENDING
- CONFIRMED
- PROCESSING
- READY
- COMPLETED
- CANCELLED

---

## 4. Payments

| Method | Endpoint | Description |
|---|---|---|
| POST | `/payments` | Create a payment |
| GET | `/payments` | Get all payments |
| GET | `/payments/:id` | Get payment by ID |

### Create Payment

`POST /payments`

Request Body:

```json
{
  "orderId": "ORDER_UUID",
  "amount": 50000,
  "method": "CASH"
}
```

Payment Methods:

- CASH
- TRANSFER
- QRIS

Payment Status:

- PAID

---

## HTTP Response Codes

| Code | Description |
|---|---|
| 200 | OK — Request successful |
| 201 | Created — Data successfully created |
| 400 | Bad Request — Invalid request |
| 404 | Not Found — Data not found |
| 500 | Internal Server Error |

## Validation and Error Handling

The API uses input validation to check request data.
Invalid input may return `400 Bad Request`.
Requests for data that does not exist may return
`404 Not Found`.

## Notes

- Products are managed through the Products endpoints.
- Orders contain one or more order items.
- Stock decreases when an order is confirmed.
- Stock is restored when an eligible order is cancelled.
- Payments are recorded for confirmed orders.
- Each order can have one payment.
- The system supports pickup orders only.
