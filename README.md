# 🍰 Bakery Shop - Full Stack Application

A complete learning project demonstrating how to build a modern full-stack application with a **Node.js/Express API backend** and a **React frontend**, with proper architecture and best practices.

## 📚 What You'll Learn

This project teaches:
- ✅ Building RESTful APIs with Express.js
- ✅ Database integration with MySQL
- ✅ Many-to-Many (M:M) relationships with associative entities
- ✅ Preventing deletion of related records
- ✅ Search across any column using `LIKE`
- ✅ JWT authentication and authorization
- ✅ Connecting React to APIs with Axios
- ✅ State management with React Context
- ✅ Component-based architecture
- ✅ Form handling, validation, and dynamic dropdowns
- ✅ Data tables, UI with custom CSS, and visual Badges
- ✅ CORS and API security
- ✅ Environment variables and configuration
- ✅ Role-Based Access Control (RBAC) & Data Isolation

---

## 🏗️ Project Structure

```
bakery_shop/
├── backend/                    # Node.js Express API Server
│   ├── api/
│   │   ├── delivery/          # Delivery API routes
│   │   ├── orders/            # Orders API routes (with M:M support)
│   │   ├── payment/           # Payment API routes
│   │   ├── products/          # Products API routes (with delete protection)
│   │   ├── reviews/           # Reviews API routes
│   │   ├── search/            # Generic search service
│   │   └── users/             # Users API routes
│   ├── oop_server.js          # Main server file
│   ├── .env                   # Database credentials
│   ├── .env.example           # Env template
│   ├── package.json
│   └── node_modules/
│
├── frontend/                   # React Application
│   ├── public/                # Static files
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   │   ├── Navbar.js
│   │   │   ├── DataTable.js
│   │   │   ├── FormModal.js
│   │   │   └── PrivateRoute.js
│   │   ├── pages/             # Page components
│   │   │   ├── Home.js
│   │   │   ├── Products.js
│   │   │   ├── ProductCreate.js
│   │   │   ├── ProductEdit.js
│   │   │   ├── Orders.js
│   │   │   ├── OrderCreate.js
│   │   │   ├── OrderEdit.js
│   │   │   ├── Delivery.js
│   │   │   ├── Payments.js
│   │   │   ├── Reviews.js
│   │   │   ├── Users.js
│   │   │   └── login.js
│   │   ├── services/          # API services
│   │   │   └── api.js         # Axios instance & API calls
│   │   ├── contexts/          # React Context for state
│   │   │   └── Authcontext.js
│   │   ├── assets/
│   │   │   └── style.css      # Main styles (includes .btn-save)
│   │   ├── App.js
│   │   ├── index.js
│   │   └── theme.js
│   ├── package.json
│   └── node_modules/
│
├── bakery_shop (5).sql         # Database schema
├── package.json               # Root scripts
└── README.md                  # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MySQL database (MariaDB 10.4+ works)

### Installation

```bash
npm install
cd backend && npm install
cd ..\frontend && npm install
cd ..
```

Create `backend/.env` from the example and update with your MySQL credentials:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=bakery shop
CORS_ORIGINS=http://localhost:3000
```

Import the database:
```bash
mysql -u root -p "bakery shop" < "bakery_shop (5).sql"
```

Start both apps:

```bash
npm start
```

Or use PowerShell:
```powershell
.\runAll.ps1
```

- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:3000

---

## 📖 How It Works

### Backend Architecture

```
Frontend (React)
      ↓
   Axios (HTTP)
      ↓
Express API (http://localhost:5000/api)
      ↓
MySQL Database
```

**API Endpoints:**
```
GET    /api/products              → Get all products
GET    /api/products/search       → Search products by name, category, price
POST   /api/products              → Create new product
PUT    /api/products/:id          → Update product
DELETE /api/products?id=:id       → Delete product (blocked if in orders)

GET    /api/orders                → Get all orders (with product names via M:M)
GET    /api/orders/:id/products   → Get products for an order
POST   /api/orders/:id/products   → Add product to order
DELETE /api/orders/:id/products   → Remove product from order
POST   /api/orders                → Create new order
PUT    /api/orders/:id            → Update order

GET    /api/users                 → Get all users
GET    /api/users/search          → Search users by name, email, role, phone, address
POST   /api/users                 → Create new user

GET    /api/payments              → Get all payments
GET    /api/payments/search       → Search payments by method, amount, user_id
POST   /api/payments              → Create payment (user_id from req.user.id)
```

### Frontend Architecture

```
App.js (Main Component)
├── Navbar (Navigation)
├── PrivateRoute (Protected routes)
└── Pages
    ├── Home
    ├── Products  (with search)
    ├── Orders    (with search + product names)
    ├── Users     (with search)
    ├── Delivery  (with search)
    ├── Payments  (with search)
    └── Reviews   (with search)

AuthContext (Global State)
├── User authentication
├── JWT token management
└── User permissions

Services (api.js)
├── Axios instance with interceptors
├── API endpoints (CRUD + search)
└── Order-product M:M helpers
```

---

## 🔌 API Connection (How Frontend Talks to Backend)

### 1. **Setup Axios Instance** (`src/services/api.js`)
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

### 2. **Search Example**
```javascript
import api from '../services/api';

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');

  const fetchProducts = (searchTerm = '') => {
    const url = searchTerm 
      ? `/products/search?search=${encodeURIComponent(searchTerm)}`
      : '/products';
    api.get(url).then(res => setProducts(res.data));
  };

  return (
    <input 
      type="text" 
      placeholder="Search..."
      value={search}
      onChange={(e) => { setSearch(e.target.value); fetchProducts(e.target.value); }}
    />
  );
}
```

---

## 🛠️ Tech Stack

### Backend
- **Express.js** - API framework
- **MySQL2** - Database driver
- **JWT** - Authentication
- **CORS** - Cross-Origin Resource Sharing
- **Nodemon** - Auto-reload during development
- **Dotenv** - Environment variables

### Frontend
- **React** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP requests
- **Context API** - State management
- **React Scripts** - Build tools

---

## 📦 Available Scripts

### From Root Directory

**Start both servers:**
```bash
npm start
```

### From Backend Directory
```bash
cd backend
npm start              # Start server with nodemon
```

### From Frontend Directory
```bash
cd frontend
npm start              # Start React dev server
npm run build          # Build for production
```

---

## 🔐 Security Features

✅ **JWT Authentication** - Secure token-based auth
✅ **Password Hashing** - Secure password storage
✅ **CORS** - Controlled access from frontend
✅ **Authorization Headers** - Token validation on API
✅ **Protected Routes** - Frontend route protection using PrivateRoute & AdminRoute
✅ **Environment Variables** - Secret management
✅ **Prevent Related Deletion** - Cannot delete products that exist in orders
✅ **Role-Based Access Control (RBAC)** - Distinguishes between Admin/Manager (full access) and Standard User (read-only, filtered views)
✅ **Data Isolation** - Users can only view and manage their own orders, payments, and reviews

---

## 📝 Database

The project uses **MySQL** with the schema defined in `bakery_shop (5).sql`.

To setup database:
```bash
mysql -u root -p < "bakery_shop (5).sql"
```

**Key Tables:**
- `users` - User accounts and authentication
- `products` - Bakery products
- `orders` - Customer orders
- `order_products` - **Associative entity** for M:M between orders and products
- `delivery` - Delivery information
- `payments` - Payment records (includes `user_id`)
- `reviews` - Product reviews

---

## 🎯 Key Learning Points

1. **Separation of Concerns** - Backend logic separate from frontend
2. **RESTful Design** - Proper HTTP methods and status codes
3. **Authentication** - JWT tokens for secure access
4. **API Consumption** - How React talks to backend via Axios
5. **Error Handling** - Try-catch and error responses
6. **State Management** - React Context for global state
7. **Environment Config** - Using .env files for sensitive data
8. **Component Reusability** - DataTable, FormModal components
9. **Data Validation** - Frontend and backend validation
10. **Many-to-Many Relationships** - Using associative entities (`order_products`)
11. **Search Any Column** - Using `LIKE` with `OR` across multiple columns
12. **Prevent Deleting Related Records** - Check foreign key relationships before delete
13. **Role-Based Access Control (RBAC)** - Implementing distinct Admin vs Customer experiences on the frontend
14. **Dynamic Data Fetching** - Fetching associative data (e.g., User Names instead of raw IDs) for clean, user-friendly tables

---

## 🐛 Troubleshooting

### Backend won't start
```bash
cd backend
npm install
npm start
```

### Frontend won't start
```bash
cd frontend
npm install
npm start
```

### Port already in use
- Backend (5000): Change port in `backend/.env`
- Frontend (3000): React will prompt to use another port

### Database connection error
- Check MySQL is running
- Verify credentials in `backend/.env` file
- Ensure `bakery_shop (5).sql` is imported
- Confirm `order_products` table exists

---

## 📚 Further Learning

- Express.js Documentation: https://expressjs.com/
- React Documentation: https://react.dev/
- MySQL Documentation: https://dev.mysql.com/doc/
- JWT Guide: https://jwt.io/
- Axios Documentation: https://axios-http.com/

---

## 👨‍💻 Author Notes

This project demonstrates professional practices for building full-stack applications:
- ✅ Clean folder structure
- ✅ API service layer
- ✅ Proper component organization
- ✅ Environment configuration
- ✅ Authentication & authorization
- ✅ Easy startup with npm scripts
- ✅ Many-to-Many database design
- ✅ Search inside entities
- ✅ Related record protection

Perfect for learning and production-ready patterns!

---

**Happy Coding! 🚀**
