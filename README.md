# 🍰 Bakery Shop - Full Stack Application

A complete learning project demonstrating how to build a modern full-stack application with a **Node.js/Express API backend** and a **React frontend**, with proper architecture and best practices.

## 📚 What You'll Learn

This project teaches:
- ✅ Building RESTful APIs with Express.js
- ✅ Database integration with MySQL
- ✅ JWT authentication and authorization
- ✅ Connecting React to APIs with Axios
- ✅ State management with React Context
- ✅ Component-based architecture
- ✅ Form handling and validation
- ✅ Data tables and UI with Material-UI
- ✅ CORS and API security
- ✅ Environment variables and configuration

---

## 🏗️ Project Structure

```
bakery_shop/
├── backend/                    # Node.js Express API Server
│   ├── api/
│   │   ├── delivery/          # Delivery API routes
│   │   ├── orders/            # Orders API routes
│   │   ├── payment/           # Payment API routes
│   │   ├── products/          # Products API routes
│   │   ├── reviews/           # Reviews API routes
│   │   └── users/             # Users API routes
│   ├── oop_server.js          # Main server file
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
│   │   │   ├── Orders.js
│   │   │   ├── Delivery.js
│   │   │   ├── Payments.js
│   │   │   ├── Reviews.js
│   │   │   ├── Users.js
│   │   │   └── login.js
│   │   ├── services/          # API services
│   │   │   └── api.js         # Axios instance & API calls
│   │   ├── contexts/          # React Context for state
│   │   │   └── Authcontext.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── theme.js
│   ├── package.json
│   └── node_modules/
│
├── bakery_shop.sql            # Database schema
├── package.json               # Root scripts
└── README.md                  # This file
```

---

## 🧪 API Testing with Postman

**Before creating the React frontend**, all API endpoints were thoroughly tested using **Postman** to ensure they work correctly.

### Testing Process
1. ✅ Backend API built with Express.js
2. ✅ All endpoints tested with Postman
3. ✅ Verified responses and error handling
4. ✅ Tested authentication (JWT tokens)
5. ✅ Tested database operations (CRUD)
6. ✅ Once API confirmed working → Built React frontend

### Why Test API First?
- **Decoupling** - Backend and frontend develop independently
- **Confidence** - Know the API works before frontend uses it
- **Bug Detection** - Find issues in API before frontend consumes it
- **Documentation** - Postman exports serve as API documentation
- **Team Collaboration** - Backend team can provide working API to frontend team

### Postman Collection
You can import the API endpoints into Postman:
- Base URL: `http://localhost:5000`
- All endpoints follow REST conventions
- JWT Authentication required for protected routes

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MySQL database

### Installation

On your current machine or a new machine:

```bash
npm install
cd backend && npm install
cd ..\frontend && npm install
cd ..
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env.development
```

Then update `backend/.env` with your local MySQL credentials and import `bakery_shop.sql`.
`frontend/.env.development` should keep `REACT_APP_API_URL=http://localhost:5000/api` for local development.

Start both apps with either command:

```bash
npm start
```

```powershell
.\runAll.ps1
```

This starts **both backend and frontend** simultaneously.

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
Express API (http://localhost:5000)
      ↓
Services Layer (Handles business logic)
      ↓
MySQL Database
```

**API Endpoints Example:**
```
GET    /api/products           → Get all products
GET    /api/products/:id       → Get product by ID
POST   /api/products           → Create new product
PUT    /api/products/:id       → Update product
DELETE /api/products/:id       → Delete product

GET    /api/orders             → Get user orders
POST   /api/orders             → Create new order
GET    /api/users              → Get all users
POST   /api/auth/login         → User login (JWT)
```

### Frontend Architecture

```
App.js (Main Component)
├── Navbar (Navigation)
├── PrivateRoute (Protected routes)
└── Pages
    ├── Home
    ├── Products
    ├── Orders
    ├── Users
    ├── Delivery
    ├── Payments
    └── Reviews

AuthContext (Global State)
├── User authentication
├── JWT token management
└── User permissions

Services (api.js)
├── Axios instance with interceptors
├── API endpoints
└── Request/response handling
```

---

## 🔌 API Connection (How Frontend Talks to Backend)

### 1. **Setup Axios Instance** (`src/services/api.js`)
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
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

### 2. **Make API Calls in Components**
```javascript
import api from '../services/api';

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch products from API
    api.get('/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    // Display products
  );
}
```

### 3. **Authentication Flow**
- User logs in → Backend validates → Returns JWT token
- Token stored in localStorage
- Token sent with every request (Authorization header)
- Protected routes check token validity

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
- **Material-UI** - Component library
- **Context API** - State management
- **React Scripts** - Build tools

---

## 📦 Available Scripts

### From Root Directory

**Start both servers:**
```bash
npm start
```

**Start only backend:**
```bash
npm run start-backend
```

**Start only frontend:**
```bash
npm run start-frontend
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
✅ **Protected Routes** - Frontend route protection
✅ **Environment Variables** - Secret management

---

## 📝 Database

The project uses **MySQL** with the schema defined in `bakery_shop.sql`.

To setup database:
```bash
mysql -u root -p < bakery_shop.sql
```

**Key Tables:**
- `users` - User accounts and authentication
- `products` - Bakery products
- `orders` - Customer orders
- `delivery` - Delivery information
- `payments` - Payment records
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
- Backend (5000): Change port in `backend/oop_server.js`
- Frontend (3000): React will prompt to use another port

### Database connection error
- Check MySQL is running
- Verify credentials in `.env` file
- Ensure `bakery_shop.sql` is imported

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

Perfect for learning and production-ready patterns!

---

**Happy Coding! 🚀**
