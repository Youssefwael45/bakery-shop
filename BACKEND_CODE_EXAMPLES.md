# 🎓 Backend Code Examples - Detailed Learning Guide

This file explains **how the backend API code is written in detail** with complete examples for every CRUD operation.

---

## 📁 Backend File Structure

```
backend/
├── api/                           # API endpoints organized by resource
│   ├── delivery/
│   │   └── delivery.services.js   # Delivery routes & logic
│   ├── orders/
│   │   └── orders.services.js     # Orders routes & logic
│   ├── payment/
│   │   └── payments.services.js   # Payment routes & logic
│   ├── products/
│   │   └── products.services.js   # Products routes & logic
│   ├── reviews/
│   │   └── reviews.services.js    # Reviews routes & logic
│   └── users/
│       └── users.services.js      # Users routes & logic (auth)
│
├── oop_server.js                  # Main server file (Express app setup)
├── project.js                     # Database connection
├── .env                           # Environment variables (secrets)
├── package.json                   # Dependencies
└── node_modules/                  # Installed packages
```

---

## 🔧 How Backend Works (Step by Step)

### Step 1: Main Server File (`oop_server.js`)

```javascript
// ========================
// IMPORTS
// ========================
const express = require('express');           // Web framework
const cors = require('cors');                 // Allow frontend to access API
const dotenv = require('dotenv');             // Load environment variables

// ========================
// CONFIGURATION
// ========================
dotenv.config();  // Load .env file variables

// ========================
// CREATE EXPRESS APP
// ========================
// This creates the web server
const app = express();
const PORT = process.env.PORT || 5000;  // Port to listen on

// ========================
// MIDDLEWARE (Pre-process every request)
// ========================
// Allow requests from any origin (frontend URL)
app.use(cors());

// Parse incoming JSON data from requests
app.use(express.json());

// ========================
// IMPORT API ROUTES
// ========================
// These files contain all the API endpoints
const productsRoutes = require('./api/products/products.services');
const usersRoutes = require('./api/users/users.services');
const ordersRoutes = require('./api/orders/orders.services');

// ========================
// REGISTER ROUTES
// ========================
// When requests come to /api/products, use productsRoutes
app.use('/api/products', productsRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/orders', ordersRoutes);

// ========================
// START SERVER
// ========================
// Listen on port 5000
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
```

---

## 🗄️ Database Connection (`project.js`)

```javascript
// ========================
// IMPORTS
// ========================
const mysql = require('mysql2/promise');  // MySQL driver with promises
const dotenv = require('dotenv');

dotenv.config();

// ========================
// CREATE CONNECTION POOL
// ========================
// A pool allows multiple simultaneous database connections
// More efficient than creating new connection for each query
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',      // MySQL server address
  user: process.env.DB_USER || 'root',           // MySQL username
  password: process.env.DB_PASSWORD || '',       // MySQL password
  database: process.env.DB_NAME || 'bakery_shop',  // Database name
  waitForConnections: true,
  connectionLimit: 10,    // Max 10 simultaneous connections
  queueLimit: 0,
});

// ========================
// EXPORT POOL
// ========================
// Other files import this to query database
module.exports = pool;
```

---

## 📊 Example: Products API (`api/products/products.services.js`)

This shows complete CRUD examples with detailed explanations.

```javascript
// ========================
// IMPORTS
// ========================
const express = require('express');
const pool = require('../../project');  // Database connection

// ========================
// CREATE ROUTER
// ========================
// This router handles all /api/products routes
const router = express.Router();

// ════════════════════════════════════════════════════════════════
// 📖 READ: GET ALL PRODUCTS
// ════════════════════════════════════════════════════════════════
// Route: GET http://localhost:5000/api/products
// Purpose: Fetch all products from database

router.get('/', async (req, res) => {
  try {
    // ========================
    // CONNECT TO DATABASE
    // ========================
    // Get a connection from the pool
    const connection = await pool.getConnection();

    // ========================
    // QUERY DATABASE
    // ========================
    // SQL Query: SELECT * FROM products
    // This selects all columns (*) from the products table
    const [products] = await connection.query('SELECT * FROM products');

    // ========================
    // RELEASE CONNECTION
    // ========================
    // Return connection to pool for other requests to use
    connection.release();

    // ========================
    // SEND RESPONSE
    // ========================
    // Status 200 = Success
    // Send products array as JSON
    res.status(200).json(products);
  } catch (error) {
    // ========================
    // ERROR HANDLING
    // ========================
    console.error('Error fetching products:', error);
    
    // Status 500 = Server error
    // Send error message to frontend
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// ════════════════════════════════════════════════════════════════
// 📖 READ: GET SINGLE PRODUCT BY ID
// ════════════════════════════════════════════════════════════════
// Route: GET http://localhost:5000/api/products/5
// Purpose: Fetch product with ID = 5

router.get('/:id', async (req, res) => {
  try {
    // ========================
    // GET PARAMETER FROM URL
    // ========================
    // :id is a URL parameter
    // If URL is /api/products/5, then req.params.id = 5
    const { id } = req.params;

    const connection = await pool.getConnection();

    // ========================
    // QUERY DATABASE WITH PARAMETER
    // ========================
    // SQL: SELECT * FROM products WHERE id = 5
    // The ? is a placeholder for the parameter
    // This prevents SQL injection attacks
    const [product] = await connection.query(
      'SELECT * FROM products WHERE id = ?',
      [id]  // Replace ? with id value
    );

    connection.release();

    // ========================
    // CHECK IF PRODUCT EXISTS
    // ========================
    if (product.length === 0) {
      // Product not found
      return res.status(404).json({ error: 'Product not found' });
    }

    // ========================
    // SEND RESPONSE
    // ========================
    // Send first product from array
    res.status(200).json(product[0]);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// ════════════════════════════════════════════════════════════════
// ✨ CREATE: ADD NEW PRODUCT
// ════════════════════════════════════════════════════════════════
// Route: POST http://localhost:5000/api/products
// Body: { name, price, description, category }
// Purpose: Add new product to database

router.post('/', async (req, res) => {
  try {
    // ========================
    // GET DATA FROM REQUEST BODY
    // ========================
    // Frontend sends data in request body as JSON
    // Express middleware (express.json()) parses it into req.body
    const { name, price, description, category } = req.body;

    // ========================
    // VALIDATE INPUT
    // ========================
    // Check if all required fields are provided
    if (!name || !price) {
      return res.status(400).json({ error: 'Name and price are required' });
    }

    const connection = await pool.getConnection();

    // ========================
    // INSERT INTO DATABASE
    // ========================
    // SQL INSERT statement with placeholders
    // Inserts new row into products table
    const result = await connection.query(
      'INSERT INTO products (name, price, description, category, created_at) VALUES (?, ?, ?, ?, NOW())',
      [name, price, description || null, category || null]
    );

    connection.release();

    // ========================
    // SEND RESPONSE WITH NEW PRODUCT
    // ========================
    // Status 201 = Created (resource was created)
    // Send back the new product data
    res.status(201).json({
      id: result[0].insertId,  // ID of newly created product
      name,
      price,
      description,
      category,
    });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// ════════════════════════════════════════════════════════════════
// 🔄 UPDATE: MODIFY EXISTING PRODUCT
// ════════════════════════════════════════════════════════════════
// Route: PUT http://localhost:5000/api/products/5
// Body: { name, price, description, category }
// Purpose: Update product with ID = 5

router.put('/:id', async (req, res) => {
  try {
    // ========================
    // GET ID FROM URL & DATA FROM BODY
    // ========================
    const { id } = req.params;
    const { name, price, description, category } = req.body;

    // ========================
    // VALIDATE INPUT
    // ========================
    if (!name || !price) {
      return res.status(400).json({ error: 'Name and price are required' });
    }

    const connection = await pool.getConnection();

    // ========================
    // CHECK IF PRODUCT EXISTS
    // ========================
    const [existingProduct] = await connection.query(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );

    if (existingProduct.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Product not found' });
    }

    // ========================
    // UPDATE IN DATABASE
    // ========================
    // SQL UPDATE statement
    // Updates row where id = 5 with new values
    await connection.query(
      'UPDATE products SET name = ?, price = ?, description = ?, category = ?, updated_at = NOW() WHERE id = ?',
      [name, price, description || null, category || null, id]
    );

    connection.release();

    // ========================
    // SEND UPDATED PRODUCT RESPONSE
    // ========================
    res.status(200).json({
      id,
      name,
      price,
      description,
      category,
      message: 'Product updated successfully',
    });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// ════════════════════════════════════════════════════════════════
// 🗑️ DELETE: REMOVE PRODUCT
// ════════════════════════════════════════════════════════════════
// Route: DELETE http://localhost:5000/api/products/5
// Purpose: Delete product with ID = 5

router.delete('/:id', async (req, res) => {
  try {
    // ========================
    // GET ID FROM URL
    // ========================
    const { id } = req.params;

    const connection = await pool.getConnection();

    // ========================
    // CHECK IF PRODUCT EXISTS
    // ========================
    const [product] = await connection.query(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );

    if (product.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Product not found' });
    }

    // ========================
    // DELETE FROM DATABASE
    // ========================
    // SQL DELETE statement
    // Removes row where id = 5
    await connection.query('DELETE FROM products WHERE id = ?', [id]);

    connection.release();

    // ========================
    // SEND SUCCESS RESPONSE
    // ========================
    res.status(200).json({
      message: 'Product deleted successfully',
      deletedId: id,
    });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// ========================
// EXPORT ROUTER
// ========================
// Other files import this router to use these routes
module.exports = router;
```

---

## 🔐 Authentication Example (`api/users/users.services.js`)

```javascript
const express = require('express');
const jwt = require('jsonwebtoken');
const pool = require('../../project');

const router = express.Router();

// ════════════════════════════════════════════════════════════════
// 🔑 LOGIN: Authenticate user and return JWT token
// ════════════════════════════════════════════════════════════════
// Route: POST http://localhost:5000/api/users/login
// Body: { email, password }
// Response: { token, user }

router.post('/login', async (req, res) => {
  try {
    // ========================
    // GET EMAIL & PASSWORD
    // ========================
    const { email, password } = req.body;

    // ========================
    // VALIDATE INPUT
    // ========================
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const connection = await pool.getConnection();

    // ========================
    // FIND USER IN DATABASE
    // ========================
    // Look up user by email
    const [users] = await connection.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    connection.release();

    // ========================
    // CHECK IF USER EXISTS
    // ========================
    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = users[0];

    // ========================
    // VERIFY PASSWORD
    // ========================
    // In production, use bcrypt to hash passwords
    // For demo: simple string comparison
    if (user.password !== password) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // ========================
    // CREATE JWT TOKEN
    // ========================
    // Token contains user ID and expires in 24 hours
    // Frontend sends this token with every API request
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET || 'your_secret_key',
      { expiresIn: '24h' }
    );

    // ========================
    // SEND RESPONSE
    // ========================
    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// ════════════════════════════════════════════════════════════════
// MIDDLEWARE: Verify JWT Token
// ════════════════════════════════════════════════════════════════
// This runs before protected routes
// Checks if token is valid

const verifyToken = (req, res, next) => {
  try {
    // ========================
    // GET TOKEN FROM HEADER
    // ========================
    // Frontend sends: Authorization: Bearer <token>
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    // ========================
    // EXTRACT TOKEN
    // ========================
    // Remove "Bearer " prefix to get actual token
    const token = authHeader.split(' ')[1];

    // ========================
    // VERIFY TOKEN
    // ========================
    // Decode and verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'your_secret_key'
    );

    // ========================
    // ATTACH USER TO REQUEST
    // ========================
    // Store decoded user info in request for next handler
    req.user = decoded;
    
    next();  // Continue to next handler
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// ========================
// PROTECTED ROUTE EXAMPLE
// ========================
// Only works if valid token provided

router.get('/profile', verifyToken, async (req, res) => {
  try {
    // ========================
    // GET USER INFO FROM TOKEN
    // ========================
    const userId = req.user.userId;  // Set by verifyToken middleware

    const connection = await pool.getConnection();

    // ========================
    // FETCH USER PROFILE
    // ========================
    const [user] = await connection.query(
      'SELECT id, name, email, role FROM users WHERE id = ?',
      [userId]
    );

    connection.release();

    if (user.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json(user[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

module.exports = router;
```

---

## 📊 API Request/Response Flow

```
┌─────────────────────────────────────────────────────────────┐
│               HTTP REQUEST & RESPONSE CYCLE                 │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1. FRONTEND SENDS REQUEST                                  │
│     ├─ Method: GET, POST, PUT, DELETE                       │
│     ├─ URL: http://localhost:5000/api/products              │
│     ├─ Headers: { Authorization: Bearer token }             │
│     └─ Body (for POST/PUT): { name, price, ... }            │
│                                                              │
│  2. BACKEND RECEIVES REQUEST                                │
│     ├─ Express router matches the route                     │
│     ├─ Calls appropriate handler function                   │
│     └─ Handler receives (req, res)                          │
│                                                              │
│  3. HANDLER PROCESSES REQUEST                               │
│     ├─ Validates input                                      │
│     ├─ Queries database                                     │
│     ├─ Processes business logic                             │
│     └─ Prepares response                                    │
│                                                              │
│  4. BACKEND SENDS RESPONSE                                  │
│     ├─ Status Code: 200, 201, 400, 401, 404, 500            │
│     ├─ Headers: { Content-Type: application/json }          │
│     └─ Body: { data, message, error }                       │
│                                                              │
│  5. FRONTEND RECEIVES RESPONSE                              │
│     ├─ .then(response => {...}) if success                  │
│     ├─ .catch(error => {...}) if error                      │
│     └─ Updates UI with response data                        │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 HTTP Status Codes (What Each Means)

```
┌─────────────────────────────────────────────────────────────┐
│                   HTTP STATUS CODES                         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  2xx - SUCCESS (Request worked)                             │
│  ├─ 200 OK              → Request successful                │
│  ├─ 201 Created         → Resource was created              │
│  └─ 204 No Content      → Deleted successfully              │
│                                                              │
│  4xx - CLIENT ERROR (Frontend's fault)                      │
│  ├─ 400 Bad Request     → Missing/invalid data              │
│  ├─ 401 Unauthorized    → Invalid/missing token             │
│  ├─ 403 Forbidden       → Don't have permission             │
│  └─ 404 Not Found       → Resource doesn't exist            │
│                                                              │
│  5xx - SERVER ERROR (Backend's fault)                       │
│  ├─ 500 Server Error    → Something broke in backend        │
│  └─ 503 Unavailable     → Server down/overloaded            │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🗂️ SQL Query Examples

```javascript
// ========================
// SELECT - Read data
// ========================

// Get all records
SELECT * FROM products;

// Get specific columns
SELECT id, name, price FROM products;

// Get with condition
SELECT * FROM products WHERE category = 'cake' AND price > 50;

// Get one record by ID
SELECT * FROM products WHERE id = 5;

// Get with sorting
SELECT * FROM products ORDER BY price DESC;

// Get with limit
SELECT * FROM products LIMIT 10;


// ========================
// INSERT - Create data
// ========================

// Insert new record
INSERT INTO products (name, price, description) 
VALUES ('Chocolate Cake', 25.99, 'Delicious chocolate cake');

// Insert multiple
INSERT INTO products (name, price) 
VALUES ('Cupcake', 5.99), ('Donut', 3.99);


// ========================
// UPDATE - Modify data
// ========================

// Update one column
UPDATE products SET price = 29.99 WHERE id = 5;

// Update multiple columns
UPDATE products SET price = 29.99, category = 'premium' WHERE id = 5;

// Update multiple records
UPDATE products SET discount = 10 WHERE category = 'sale';


// ========================
// DELETE - Remove data
// ========================

// Delete one record
DELETE FROM products WHERE id = 5;

// Delete multiple records
DELETE FROM products WHERE category = 'expired';

// Delete all (be careful!)
DELETE FROM products;
```

---

## 🔄 Request/Response Example (Full Cycle)

### Example: Create New Product

**Frontend sends:**
```javascript
const newProduct = {
  name: 'Strawberry Cake',
  price: 35.99,
  description: 'Fresh strawberry cake',
  category: 'cakes'
};

api.post('/api/products', newProduct);
```

**HTTP Request:**
```
POST /api/products HTTP/1.1
Host: localhost:5000
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

{
  "name": "Strawberry Cake",
  "price": 35.99,
  "description": "Fresh strawberry cake",
  "category": "cakes"
}
```

**Backend processes:**
```javascript
1. Receives POST request
2. Extracts data from req.body
3. Validates: name and price exist ✓
4. Connects to database
5. Runs: INSERT INTO products (name, price, ...) VALUES (...)
6. Gets insertId from database
7. Sends response
```

**HTTP Response:**
```
HTTP/1.1 201 Created
Content-Type: application/json

{
  "id": 42,
  "name": "Strawberry Cake",
  "price": 35.99,
  "description": "Fresh strawberry cake",
  "category": "cakes"
}
```

**Frontend receives:**
```javascript
.then(response => {
  console.log('Product created:', response.data);
  setProducts([response.data, ...products]); // Add to list
})
.catch(error => {
  console.error('Error:', error.response.data.error);
});
```

---

## 💾 Environment Variables (`.env`)

```
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=bakery_shop

# Server Configuration
PORT=5000

# Security
JWT_SECRET=your_super_secret_key_change_in_production
NODE_ENV=development
```

---

## 🎓 Backend Checklist

```
✅ Create main server file (oop_server.js)
✅ Setup middleware (CORS, JSON parser)
✅ Connect to database
✅ Create router for each resource
✅ Implement GET endpoints (read)
✅ Implement POST endpoints (create)
✅ Implement PUT endpoints (update)
✅ Implement DELETE endpoints (delete)
✅ Add input validation
✅ Add error handling (try-catch)
✅ Add JWT authentication
✅ Add authorization middleware
✅ Test with Postman before frontend
✅ Return proper status codes
```

---

**Key Takeaway:** Backend = Receive API requests → Query database → Send response back 🎯
