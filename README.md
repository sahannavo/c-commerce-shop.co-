# SHOP.CO — Full-Stack E-Commerce Platform

A modern, single-seller e-commerce platform built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Spring Boot 3.4**, and **PostgreSQL 16**.

---

## Screenshots

|                Home Page                |             Shop & Filters              |
| :-------------------------------------: | :-------------------------------------: |
| ![Home Page](docs/screenshots/home.png) | ![Shop Page](docs/screenshots/shop.png) |

|                Product Details                |                Seller Dashboard                |
| :-------------------------------------------: | :--------------------------------------------: |
| ![Product Page](docs/screenshots/product.png) | ![Admin Dashboard](docs/screenshots/admin.png) |

|           Order Management & Live Chat           |
| :----------------------------------------------: |
| ![Order Management](docs/screenshots/orders.png) |

---

## System Architecture

```mermaid
flowchart LR
    Client["Browser (React / Next.js Client)"] --> NextApp["Next.js 15 App Router & API Proxy (/api/*)"]
    NextApp -->|"REST + JWT Bearer"| SpringBoot["Spring Boot 3.4 API (:8080)"]
    NextApp -->|"Multipart Upload / Unlink"| LocalDisk["public/images/uploads/"]
    SpringBoot -->|"Spring Data JPA"| Postgres[("PostgreSQL 16 (:5432)")]
```

- **Frontend & BFF Proxy**: Next.js 15 serves SSR/CSR pages and exposes `/api/auth/*`, `/api/products/*`, and `/api/upload` routes. Auth tokens (`shopco_token`) are stored in `httpOnly` cookies and forwarded as `Authorization: Bearer <token>` headers to Spring Boot.
- **Backend API**: Spring Boot 3.4 with stateless JWT authentication (`JwtAuthenticationFilter`), role-based access (`CUSTOMER`, `SELLER`), and `GlobalExceptionHandler` (`@RestControllerAdvice`).
- **Image Storage**: Product images are uploaded via `POST /api/upload` to `public/images/uploads/` and automatically removed via `DELETE /api/upload` when a product is deleted.

---

## Database Design

```mermaid
erDiagram
    USERS {
        uuid id PK
        string name
        string email UK
        string password_hash
        string role
        string phone
        string address
    }
    PRODUCTS {
        uuid id PK
        string slug UK
        string title
        string description
        decimal price
        decimal original_price
        int discount_percent
        double rating
        string category
        string dress_style
        string image_url
        uuid seller_id FK
    }
    REVIEWS {
        uuid id PK
        uuid product_id FK
        string author_name
        int rating
        string comment
        timestamp created_at
    }
    ORDERS {
        uuid id PK
        uuid user_id FK
        string status
        decimal total
        timestamp created_at
    }
    USERS ||--o{ PRODUCTS : "lists (seller)"
    PRODUCTS ||--o{ REVIEWS : "has"
    USERS ||--o{ ORDERS : "places"
```

---

## API Documentation

### Authentication (`/api/v1/auth` & `/api/auth/*`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Public | Register a new customer account |
| `POST` | `/api/v1/auth/login` | Public | Authenticate and receive JWT + user profile |
| `GET` | `/api/v1/auth/me` | Bearer JWT | Get current authenticated user profile |
| `PUT` | `/api/v1/auth/me` | Bearer JWT | Update name, phone, and address |
| `PUT` | `/api/v1/auth/me/credentials` | Bearer JWT | Update email and/or password (requires current password) |

### Products (`/api/v1/products` & `/api/products/*`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/products` | Public | List/filter products (`category`, `dressStyle`, `search`, `page`, `size`) |
| `GET` | `/api/v1/products/{slug}` | Public | Get product details by slug |
| `POST` | `/api/v1/products` | `SELLER` | Create a new product |
| `DELETE` | `/api/v1/products/{id}` | `SELLER` | Delete a product |

### Image Upload (`/api/upload`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/upload` | Next.js Route | Upload an image to `public/images/uploads/` and return `{ url }` |
| `DELETE` | `/api/upload` | Next.js Route | Delete an uploaded image file by `{ url }` |

### Postman API Tests

| `GET /api/v1/auth/me` | `GET /api/v1/products` |
| :---: | :---: |
| ![Postman Auth Me](docs/screenshots/postman-auth-me.png) | ![Postman Get Products](docs/screenshots/postman-get-products.png) |

| `POST /api/v1/products` |
| :---: |
| ![Postman Post Product](docs/screenshots/postman-post-product.png) |

---

## Key Features

### Customer Experience

- **Dynamic Catalog & Filtering**: Browse products by category (`T-shirts`, `Shirts`, `Jeans`, `Shorts`, `Hoodies`), dress style (`Casual`, `Formal`, `Party`, `Gym`), size, and price range, with a custom-styled **Sort by** menu.
- **Product Details**: Single or multi-image gallery, size & color selection, live **Add to Cart**, and dynamic **You Might Also Like** suggestions.
- **Cart & Checkout**: Persistent cart with quantity controls, promo code support, **Clear Cart** confirmation modal, and real-time order placement with shipping/contact details.
- **Order Tracking & Chat**: Track order progress (`Pending` → `Packing` → `Shipped` → `Delivered`) and message the seller directly from `/profile`.

### Seller Dashboard (`/admin`)

- **Product Management**: Create products with a drag-and-drop **Image Upload Portal**, optionally seed 9 demo products via the **Seed Demo Products** confirmation popup, view live inventory, and delete products (automatically removes uploaded image files from disk) with confirmation modals.
- **Order Management**: View incoming customer orders, inspect full customer & shipping details (phone, address, items, total) via the **Details** popup, update order statuses with confirmation popups, and reply to customers in real time.
- **Account Security**: Update seller email and password from `/profile` → **Change Email & Password**.

---

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React, TypeScript, Tailwind CSS, Lucide Icons
- **Backend**: Spring Boot 3.4, Spring Security (JWT), Spring Data JPA, Lombok, Bean Validation
- **Database**: PostgreSQL 16 (via Docker Compose)

---

## Setup Instructions

### Prerequisites
- **Node.js** 18+
- **Java** 21+
- **Docker** & **Docker Compose**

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
│   │   ├── common/          # GlobalExceptionHandler (@RestControllerAdvice)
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
