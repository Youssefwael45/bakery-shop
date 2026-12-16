# 🥐 Bakery Shop: Full-Stack Management System

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)
![MUI](https://img.shields.io/badge/Material_UI-007FFF?logo=mui&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

A full-stack web application for running a bakery. It covers **products, customers, orders, payments, deliveries and reviews**.
It has a **REST API** built with Node.js and Express on a **MySQL** database, and a **React + Material UI** admin dashboard with role-based access.

---

## ✨ Features

- **Authentication and roles:** login with protected routes. *Admin* users manage everything; *customers* can browse products, place orders, pay and leave reviews.
- **Full CRUD** for 6 resources: users, products, orders, payments, deliveries and reviews.
- **Order line items:** each order holds many products with quantities (a many-to-many link through `order_products`).
- **Checkout flow:** order → payment → delivery, with a tracking number and estimated or actual delivery dates.
- **Search:** a search endpoint for each resource, plus simple, general and advanced search routes.
- **Data grids:** sortable, paginated tables (MUI X DataGrid) with modal forms for create and edit.
- **Configurable:** database credentials, port and allowed CORS origins all come from `.env`.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    U([👤 Admin / Customer]) --> FE

    subgraph FE[Frontend · React 19 + MUI]
        R[React Router<br/>PrivateRoute / AdminRoute]
        P[Pages<br/>Users · Products · Orders<br/>Payments · Delivery · Reviews · Checkout]
        C[AuthContext]
        AX[Axios API service]
        R --> P --> AX
        C --> R
    end

    AX -- "HTTP / JSON<br/>REST" --> API

    subgraph BE[Backend · Node.js + Express 5]
        API[oop_server.js<br/>CORS · body-parser · dotenv]
        RT[Routers<br/>/api/users · /api/products · /api/orders<br/>/api/payments · /api/delivery · /api/reviews]
        API --> RT
    end

    RT -- "mysql2<br/>parameterized SQL" --> DB[(MySQL<br/>bakery_shop)]
```

---

## 🗄️ Database Design (ERD)

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    USERS ||--o{ PAYMENTS : makes
    USERS ||--o{ REVIEWS : writes
    ORDERS ||--o{ ORDER_PRODUCTS : contains
    PRODUCTS ||--o{ ORDER_PRODUCTS : "appears in"
    PRODUCTS ||--o{ ORDERS : "main product"
    ORDERS ||--o{ PAYMENTS : "paid by"
    ORDERS ||--o| DELIVERY : "shipped as"

    USERS {
        int id PK
        varchar name
        varchar email
        varchar password
        enum role "admin / customer"
        int Phone_number
        varchar Address
    }
    PRODUCTS {
        int id PK
        varchar name
        varchar category
        int price
    }
    ORDERS {
        int id PK
        datetime date
        varchar status
        int total_amount
        int users_id FK
        int products_id FK
    }
    ORDER_PRODUCTS {
        int id PK
        int order_id FK
        int product_id FK
        int quantity
    }
    PAYMENTS {
        int id PK
        datetime payment_date
        varchar payment_method
        int amount
        int user_id FK
        int orders_id FK
    }
    DELIVERY {
        int id PK
        varchar address
        varchar status
        int tracking_number
        datetime estimated_date
        datetime actual_date
        int arrival_time
        int orders_id FK
    }
    REVIEWS {
        int id PK
        int rate
        varchar text
        int user_id FK
    }
```

The schema (tables, keys and constraints, with no data) is in [`database/schema.sql`](database/schema.sql).

---

## 🔌 REST API

Base URL: `http://localhost:5000/api`

| Resource | Method | Endpoint | Description |
|---|---|---|---|
| **Users** | `POST` | `/users/login` | Log in with email and password |
| | `GET` / `POST` | `/users` | List / create users |
| | `PUT` / `DELETE` | `/users/:id`, `/users` | Update / delete a user |
| | `GET` | `/users/search` | Search users |
| **Products** | `GET` / `POST` | `/products` | List / create products |
| | `PUT` / `DELETE` | `/products/:id`, `/products` | Update / delete |
| | `GET` | `/products/search` | Search by name or category |
| **Orders** | `GET` / `POST` | `/orders` | List / create orders |
| | `PUT` / `DELETE` | `/orders/:id`, `/orders` | Update / delete |
| | `GET` / `POST` / `DELETE` | `/orders/:id/products` | Manage an order's line items |
| **Payments** | `GET` / `POST` / `PUT` / `DELETE` | `/payments` | Payment CRUD, plus `/payments/search` |
| **Delivery** | `GET` / `POST` / `PUT` / `DELETE` | `/delivery` | Delivery CRUD, plus `/delivery/search` |
| **Reviews** | `GET` / `POST` / `PUT` / `DELETE` | `/reviews` | Review CRUD, plus `/reviews/search` |

Every response is JSON in the form `{ "Status": "OK" | "Error", "Message": ..., ... }`.

---

## 🧰 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, React Router, Material UI 7, MUI X DataGrid, Axios, Context API |
| Backend | Node.js, Express 5, mysql2, dotenv, CORS, body-parser, nodemon |
| Database | MySQL / MariaDB (7 tables, 1-to-many and many-to-many relations) |
| Tools | Postman, phpMyAdmin / XAMPP, Git |

---

## 📁 Project Structure

```
bakery-shop/
├── backend/
│   ├── oop_server.js          # Express app, CORS, MySQL connection
│   ├── .env.example           # Environment variables template
│   └── api/
│       ├── users/             # users.services.js  (CRUD + login + search)
│       ├── products/          # products.services.js
│       ├── orders/            # orders.services.js (+ order line items)
│       ├── payment/           # payments.services.js
│       ├── delivery/          # delivery.services.js
│       ├── reviews/           # reviews.services.js
│       └── search/            # simple / general / advanced search
├── frontend/
│   └── src/
│       ├── pages/             # Users, Products, Orders, Payments, Delivery, Reviews, Checkout, Login
│       ├── components/        # DataTable, FormModal, Layout, Navbar, PrivateRoute
│       ├── contexts/          # AuthContext
│       ├── services/          # Axios API client
│       └── theme.js           # MUI theme
└── database/
    └── schema.sql             # MySQL schema (no data)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or newer
- MySQL 8 or MariaDB (XAMPP works)

### 1. Database
```bash
mysql -u root -p -e "CREATE DATABASE bakery_shop;"
mysql -u root -p bakery_shop < database/schema.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env      # then fill in your DB credentials
npm install
npm start                 # http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
npm install
npm start                 # http://localhost:3000
```

---

## 🛣️ Possible Improvements
- Hash passwords with **bcrypt** and issue **JWT** tokens on login
- Input validation (e.g. `express-validator`) and central error handling
- Use `DECIMAL` for prices and amounts, and add product images and stock levels
- Docker Compose setup (MySQL, API and frontend)

---

## 👤 Author

**Youssef Wael Mahmoud**
[GitHub @Youssefwael45](https://github.com/Youssefwael45)
