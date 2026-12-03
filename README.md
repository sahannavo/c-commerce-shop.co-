# SHOP.CO — Full-Stack E-Commerce Platform

A modern, single-seller e-commerce platform built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Spring Boot 3**, and **PostgreSQL**.

---

## Screenshots

> Add your screenshots to `docs/screenshots/` using these simple filenames:

| Home Page | Shop & Filters |
| :---: | :---: |
| ![Home Page](docs/screenshots/home.png) | ![Shop Page](docs/screenshots/shop.png) |

| Product Details | Seller Dashboard |
| :---: | :---: |
| ![Product Page](docs/screenshots/product.png) | ![Admin Dashboard](docs/screenshots/admin.png) |

| Order Management & Live Chat |
| :---: |
| ![Order Management](docs/screenshots/orders.png) |

---

## Key Features

### Customer Experience
- **Dynamic Catalog & Filtering**: Browse products by category (`T-shirts`, `Shirts`, `Jeans`, `Shorts`, `Hoodies`), dress style (`Casual`, `Formal`, `Party`, `Gym`), size, and price range, with a custom-styled **Sort by** menu.
- **Product Details**: Single or multi-image gallery, size & color selection, live **Add to Cart**, and dynamic **You Might Also Like** suggestions.
- **Cart & Checkout**: Persistent cart with quantity controls, promo code support, **Clear Cart** confirmation modal, and real-time order placement.
- **Order Tracking & Chat**: Track order progress (`Pending` → `Packing` → `Shipped` → `Delivered`) and message the seller directly from `/profile`.

### Seller Dashboard (`/admin`)
- **Product Management**: Create products with a drag-and-drop **Image Upload Portal** (`public/images/uploads/`), optionally seed 9 demo products via the **Seed Demo Products** confirmation popup, view live inventory, and delete products (automatically removes uploaded image files from disk) with confirmation modals.
- **Order Management**: View incoming customer orders, inspect full customer & shipping details (phone, address, items, total) via the **Details** popup, update order statuses with confirmation popups, and reply to customers in real time.
- **Account Security**: Update seller email and password from `/profile` → **Change Email & Password**.

---

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React, TypeScript, Tailwind CSS, Lucide Icons
- **Backend**: Spring Boot 3.4, Spring Security (JWT), Spring Data JPA
- **Database**: PostgreSQL 16 (via Docker Compose)

---

## Getting Started

### 1. Start PostgreSQL
```bash
cd backend
docker-compose up -d
```

### 2. Run the Spring Boot Backend
```bash
cd backend
./mvnw spring-boot:run
```
The API runs on `http://localhost:8080`.

### 3. Run the Next.js Frontend
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Seller Credentials (Seeded)

Use these credentials to sign in as the store seller and access `/admin`:

- **Email**: `seller@shop.co`
- **Password**: `password123`

> You can change the seller email and password anytime from `/profile` → **Change Email & Password**.

---

## Project Structure

```text
├── backend/                 # Spring Boot 3 + PostgreSQL API
│   ├── src/main/java/com/shopco/
│   │   ├── auth/            # JWT auth, login, register, credential updates
│   │   ├── product/         # Product CRUD & catalog queries
│   │   ├── order/           # Order & messaging endpoints
│   │   └── config/          # SecurityConfig & DataSeeder
│   └── docker-compose.yml
├── public/images/uploads/   # Uploaded product images
├── src/
│   ├── app/                 # Next.js App Router pages & API proxy routes
│   ├── components/          # Shared UI components (Navbar, ConfirmModal, etc.)
│   └── features/            # Feature modules (admin, auth, cart, catalog, checkout, orders, product, profile)
└── docs/screenshots/        # Project screenshots for README
```
