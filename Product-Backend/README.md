# Online Product Management System - Backend API

A RESTful backend service built using **Node.js**, **Express.js**, and **MongoDB / Mongoose** providing product CRUD operations, category-based search, request logging middleware, and contact feedback persistence in MongoDB Compass.

---

## 🍃 MongoDB Compass Connection Details

- **MongoDB Compass Connection URI:** `mongodb://localhost:27017`
- **Database Name:** `product-db`
- **Collections:**
  - `products`: Stores product details (id, name, price, quantity, category, timestamps).
  - `contacts`: Stores feedback and contact form submissions (name, email, message, timestamps).

### How to Connect in MongoDB Compass:
1. Open **MongoDB Compass**.
2. In the "New Connection" screen, enter URI: `mongodb://localhost:27017` and click **Connect**.
3. Under the database list on the left panel, you will see `product-db`.
4. Click on `product-db` to view the `products` and `contacts` collections and all stored documents in real time.

---

## 🚀 Getting Started

### 1. Configure Environment (`.env`)
Make sure `.env` is present in `Product-Backend`:
```env
PORT=8080
MONGODB_URI=mongodb://localhost:27017/product-db
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Server
- **Standard Mode:**
  ```bash
  npm start
  ```
- **Development Mode (with auto-reload):**
  ```bash
  npm run dev
  ```

The server runs at: `http://localhost:8080` and connects directly to `mongodb://localhost:27017/product-db`.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | API status and route directory |
| `GET` | `/products` | Retrieve all products from MongoDB `product-db` |
| `GET` | `/products/:id` | Retrieve single product by ID (e.g. `/products/101`) |
| `GET` | `/products/search?category=...` | Search products by category in MongoDB |
| `POST` | `/products` | Create a new product (saved to MongoDB `product-db`) |
| `PUT` | `/products/:id` | Update an existing product by ID in MongoDB |
| `DELETE` | `/products/:id` | Delete a product by ID in MongoDB |
| `POST` | `/contact` | Submit contact message (saved to MongoDB `product-db`) |
| `GET` | `/contact` | View contact messages stored in MongoDB |

---

## 📦 Sample Request Bodies

### Add Product (`POST /products`):
```json
{
  "name": "Mechanical Keyboard",
  "price": 4500,
  "quantity": 12,
  "category": "Electronics"
}
```

### Update Product (`PUT /products/101`):
```json
{
  "name": "Gaming Laptop",
  "price": 62000,
  "quantity": 8,
  "category": "Electronics"
}
```

### Contact Message (`POST /contact`):
```json
{
  "name": "Alex Smith",
  "email": "alex@example.com",
  "message": "Looking for bulk purchase pricing for accessories."
}
```
