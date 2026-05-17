# Backend Study Guide

This guide explains the current backend in the simplest way possible.

The backend is responsible for three jobs:
1. Receive HTTP requests from the frontend.
2. Read or change data in MySQL.
3. Send JSON responses back.

---

## 1. Backend Structure

```text
backend/
|-- api/
|   |-- users/users.services.js
|   |-- products/products.services.js
|   |-- orders/orders.services.js
|   |-- reviews/reviews.services.js
|   |-- payment/payments.services.js
|   |-- delivery/delivery.services.js
|   `-- search/
|       |-- search.services.js
|       `-- search.router.js
|-- oop_server.js
|-- .env
|-- .env.example
`-- package.json
```

What each file does:

- `oop_server.js`: starts Express, enables CORS, connects to MySQL, registers routes.
- `api/.../*.services.js`: each file contains API endpoints for one table.
- `.env`: holds local config like database name and password.
- `package.json`: backend dependencies and scripts.

---

## 2. Main Server Idea

The main server file does this:

```js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

app.use('/api/users', require('./api/users/users.services'));
app.use('/api/products', require('./api/products/products.services'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

Simple meaning:

- `express()` creates the server.
- `express.json()` lets the backend read JSON from the frontend.
- `app.use('/api/users', ...)` means every users request starts with `/api/users`.
- `app.listen(...)` starts the backend on port `5000`.

---

## 3. Database Connection

The current project uses a global MySQL connection:

```js
global.con = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});
```

Meaning:

- `host`: where MySQL is running.
- `user`: database username.
- `password`: database password.
- `database`: the schema to use, for example `bakery shop`.

---

## 4. Example One: Users Table

This is the easiest backend example because it shows all CRUD operations clearly.

### 4.1 Read all users

Route:

```text
GET /api/users
```

Current idea:

```js
router.get('/', (req, res) => {
  var user_id = req.query.id;

  if (!user_id) {
    con.query('SELECT * FROM users', function (err, result) {
      if (err) throw err;
      res.json(result);
    });
  } else {
    con.query('SELECT * FROM users where id = ?', [user_id], function (err, result) {
      if (err) throw err;
      res.json(result);
    });
  }
});
```

What happens:

1. Frontend calls `/api/users`.
2. Backend checks whether `id` exists in query params.
3. If no `id`, it returns all users.
4. If `id` exists, it returns one specific user.

### 4.2 Create one user

Route:

```text
POST /api/users
```

Request body:

```json
{
  "user_name": "Ali",
  "user_email": "ali@email.com",
  "user_password": "123456",
  "user_role": "admin",
  "user_Phone_number": "01000000000",
  "user_Address": "Cairo"
}
```

Current idea:

```js
router.post('/', (req, res) => {
  const requiredFields = [
    'user_name',
    'user_email',
    'user_password',
    'user_role',
    'user_Phone_number',
    'user_Address'
  ];

  const missingFields = requiredFields.filter(field => !req.body[field]);

  if (missingFields.length > 0) {
    return res.status(400).json({
      Status: 'Error',
      Message: `Missing required fields: ${missingFields.join(', ')}`
    });
  }

  con.query(
    'INSERT INTO users (name, email, password, role, Phone_number, Address) VALUES (?, ?, ?, ?, ?, ?)',
    [
      req.body.user_name,
      req.body.user_email,
      req.body.user_password,
      req.body.user_role,
      req.body.user_Phone_number,
      req.body.user_Address
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({ Status: 'Error', Message: 'Database insertion failed' });
      }

      res.json({
        Status: 'OK',
        Message: 'User created successfully',
        UserId: result.insertId
      });
    }
  );
});
```

Important learning points:

- `req.body` contains the data sent by the frontend.
- `requiredFields` is used for validation.
- `?` placeholders protect the SQL query from direct string injection.
- `result.insertId` is the new user id created by MySQL.

### 4.3 Update one user

Route:

```text
PUT /api/users/:id
```

Example:

```js
router.put('/:id', (req, res) => {
  con.query(
    'UPDATE users SET name = ?, email = ?, password = ?, role = ?, Phone_number = ?, Address = ? WHERE id = ?',
    [
      req.body.user_name,
      req.body.user_email,
      req.body.user_password,
      req.body.user_role,
      req.body.user_Phone_number,
      req.body.user_Address,
      req.params.id
    ],
    function (err, result) {
      if (err) throw err;

      res.json({
        Status: 'OK',
        Message: 'User updated successfully',
        AffectedRows: result.affectedRows
      });
    }
  );
});
```

Important learning points:

- `req.params.id` comes from the URL.
- `affectedRows` tells us whether MySQL updated something.

### 4.4 Delete one user

Route:

```text
DELETE /api/users?id=3
```

Example:

```js
router.delete('/', (req, res) => {
  var user_id = req.query.id;

  con.query('DELETE FROM users where id = ?', [user_id], function (err) {
    if (err) throw err;

    res.json({
      Status: 'OK',
      Message: `Record Id [${req.query.id}] deleted Successfully`
    });
  });
});
```

Important learning points:

- This project deletes by query string, not by URL param.
- Example call: `/api/users?id=3`

---

## 5. Example Two: Products Table

I chose `products` as the second example because it is simple and very useful for understanding forms.

### 5.1 Create a product

Route:

```text
POST /api/products
```

Request body:

```json
{
  "products_name": "Chocolate Cake",
  "products_category": "cakes",
  "products_price": 120
}
```

Current idea:

```js
router.post('/', (req, res) => {
  const requiredFields = ['products_name', 'products_category', 'products_price'];
  const missingFields = requiredFields.filter(field => !req.body[field]);

  if (missingFields.length > 0) {
    return res.status(400).json({
      Status: 'Error',
      Message: `Missing required fields: ${missingFields.join(', ')}`
    });
  }

  con.query(
    'INSERT INTO products (name, category, price) VALUES (?, ?, ?)',
    [
      req.body.products_name,
      req.body.products_category,
      req.body.products_price
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({ Status: 'Error', Message: 'Database insertion failed' });
      }

      res.json({
        Status: 'OK',
        Message: 'Product created successfully',
        ProductId: result.insertId
      });
    }
  );
});
```

### 5.2 Update a product

Route:

```text
PUT /api/products/:id
```

Example:

```js
router.put('/:id', (req, res) => {
  con.query(
    'UPDATE products SET name = ?, category = ?, price = ? WHERE id = ?',
    [
      req.body.products_name,
      req.body.products_category,
      req.body.products_price,
      req.params.id
    ],
    function (err, result) {
      if (err) throw err;

      res.json({
        Status: 'OK',
        Message: 'product updated successfully',
        AffectedRows: result.affectedRows
      });
    }
  );
});
```

Why this example matters:

- it is smaller than `orders` or `delivery`
- it shows the same backend pattern as most tables
- if you understand `products`, you can understand `reviews`, `payments`, and `delivery`

---

## 6. Prevent Deleting Related Records

Before deleting a product, the backend checks if it exists in any order.

```js
router.delete('/', (req, res) => {
  var product_id = req.query.id;

  con.query(
    'SELECT * FROM order_products WHERE product_id = ? LIMIT 1',
    [product_id],
    function (err, results) {
      if (err) return res.status(500).json({ Status: 'Error', Message: err.message });

      if (results.length > 0) {
        return res.status(400).json({
          Status: 'Error',
          Message: 'Cannot delete product. It exists in one or more orders.'
        });
      }

      con.query('DELETE FROM products WHERE id = ?', [product_id], function (err, result) {
        if (err) return res.status(500).json({ Status: 'Error', Message: err.message });
        res.json({ Status: 'OK', Message: `Record Id [${product_id}] deleted Successfully` });
      });
    }
  );
});
```

Study note:

- First check the associative table `order_products`.
- If related records exist, return `400` and block deletion.
- Only delete if no related records exist.

---

## 7. Search Any Column (Inside Entities)

Each entity now has its own `/search` endpoint that searches across multiple columns using `LIKE`.

### Products search example

```text
GET /api/products/search?search=bread
```

Backend code:

```js
router.get('/search', (req, res) => {
  const search = req.query.search;
  const searchTerm = `%${search}%`;
  const query = `
    SELECT * FROM products 
    WHERE name LIKE ? 
       OR category LIKE ? 
       OR price LIKE ?
    ORDER BY id ASC
    LIMIT 50
  `;
  con.query(query, [searchTerm, searchTerm, searchTerm], function (err, result) {
    if (err) return res.status(500).json({ Status: 'Error', Message: err.message });
    res.json(result);
  });
});
```

Study note:

- `%${search}%` wraps the keyword so partial matches work.
- `OR` connects multiple columns.
- Every entity (users, orders, payments, reviews, delivery) uses the same pattern.

---

## 8. Many-to-Many: Orders ↔ Products

The associative entity is `order_products`:

```sql
CREATE TABLE order_products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);
```

### Get order with product names

```js
router.get('/', (req, res) => {
  const query = `
    SELECT o.*, 
      GROUP_CONCAT(DISTINCT p.name SEPARATOR ', ') as product_names
    FROM orders o
    LEFT JOIN order_products op ON o.id = op.order_id
    LEFT JOIN products p ON op.product_id = p.id
    GROUP BY o.id
  `;
  con.query(query, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});
```

### Add product to order

```text
POST /api/orders/:id/products
```

```js
router.post('/:id/products', (req, res) => {
  const orderId = req.params.id;
  const { product_id, quantity } = req.body;

  con.query(
    'INSERT INTO order_products (order_id, product_id, quantity) VALUES (?, ?, ?)',
    [orderId, product_id, quantity || 1],
    (err, result) => {
      if (err) return res.status(500).json({ Status: 'Error', Message: err.message });
      res.json({
        Status: 'OK',
        Message: 'Product added to order successfully',
        orderProductId: result.insertId
      });
    }
  );
});
```

---

## 9. Get User ID From Payment

When payment succeeds, the user ID can come from the authenticated request:

```js
router.post('/', (req, res) => {
  // When payment succeeds, get user ID from authenticated request:
  // const userId = req.user ? req.user.id : req.body.payments_user_id;

  const userId = req.body.payments_user_id;

  con.query(
    'INSERT INTO payments (payment_date, payment_method, amount, user_id, orders_id) VALUES (?, ?, ?, ?, ?)',
    [payment_date, payment_method, amount, userId, orders_id],
    (err, result) => {
      // ...
    }
  );
});
```

Study note:

- In production with JWT auth, use `req.user.id`.
- For now the form sends `payments_user_id` in the body.

---

## 10. Login Example

Current login route:

```text
GET /api/users/login
```

Current idea:

```js
router.get('/login', (req, res) => {
  con.query(
    'SELECT * FROM users where email = ? and password = ?',
    [req.body.email, req.body.password],
    function (err, result) {
      if (err) {
        res.json({ Status: 'Error', Message: err });
      } else if (result.length === 0) {
        res.json({ Status: 'Error', Message: 'Authentication Failed' });
      } else {
        res.json({ Status: 'OK', Message: 'Loged In Successfully' });
      }
    }
  );
});
```

Study note:

- this works as a teaching example, but it is not ideal design
- login is normally better as `POST`
- passwords should be hashed, not stored plain text
- credentials are usually read from `req.body` in a `POST`, not a `GET`

---

## 11. Backend Flow in Simple Words

For almost every table in this project, the flow is:

1. Frontend sends request.
2. Express route receives request.
3. Route reads `req.query`, `req.params`, or `req.body`.
4. Route runs SQL with `con.query(...)`.
5. MySQL returns result.
6. Backend sends `res.json(...)`.

---

## 12. How to Read Request Data

There are three common places:

### Query string

Example URL:

```text
/api/users?id=5
```

Code:

```js
req.query.id
```

### URL parameter

Example URL:

```text
/api/products/5
```

Code:

```js
req.params.id
```

### Request body

Example JSON:

```json
{
  "products_name": "Bread",
  "products_price": 15
}
```

Code:

```js
req.body.products_name
req.body.products_price
```

---

## 13. Useful SQL Patterns in This Project

Read all rows:

```sql
SELECT * FROM users;
```

Read one row:

```sql
SELECT * FROM users WHERE id = ?;
```

Insert row:

```sql
INSERT INTO users (name, email, password, role, Phone_number, Address)
VALUES (?, ?, ?, ?, ?, ?);
```

Update row:

```sql
UPDATE users
SET name = ?, email = ?, password = ?, role = ?, Phone_number = ?, Address = ?
WHERE id = ?;
```

Delete row:

```sql
DELETE FROM users WHERE id = ?;
```

Search multiple columns:

```sql
SELECT * FROM products 
WHERE name LIKE ? OR category LIKE ? OR price LIKE ?;
```

Join orders with products (M:M):

```sql
SELECT o.*, GROUP_CONCAT(p.name SEPARATOR ', ') as product_names
FROM orders o
LEFT JOIN order_products op ON o.id = op.order_id
LEFT JOIN products p ON op.product_id = p.id
GROUP BY o.id;
```

---

## 14. Best Way to Study This Backend

Start in this order:

1. Read `backend/oop_server.js`
2. Read `backend/api/users/users.services.js`
3. Test `GET /api/users`
4. Test `POST /api/users`
5. Read `backend/api/products/products.services.js`
6. Compare how `products` uses the same pattern
7. Read `backend/api/orders/orders.services.js` to see M:M and search

If you understand `users`, `products`, and `orders`, the rest of the backend will feel repetitive and easier.

---

## 15. Short Summary

- Backend means routes plus SQL.
- `users` is the easiest full example for CRUD.
- `products` shows delete protection (check related records first).
- `orders` shows many-to-many with `order_products`.
- Every entity has `/search` using `LIKE` across multiple columns.
- The same pattern is reused in most other backend files.

---

## 16. Stateless RBAC & Data Isolation

In this system, **Role-Based Access Control (RBAC)** is primarily handled by the **Frontend**. 

The backend is intentionally kept **stateless and generic**:
- Endpoints like `GET /api/payments` return *all* payments.
- Endpoints like `GET /api/orders` return *all* orders.

**Why?**
1. **Simplicity:** The backend remains extremely simple and easy to learn. It just serves data from MySQL directly.
2. **Frontend Responsibility:** The React frontend checks the `user.role` from `localStorage`.
   - If the user is an `admin`, it shows the full array of data.
   - If the user is a `user` (Customer), the frontend filters the data *before displaying it* (e.g. `payments.filter(p => p.user_id === user.id)`).
3. **API Reusability:** By keeping the backend generic, the same `/api/orders` endpoint can be consumed by an Admin Dashboard app, a Customer Mobile App, or a Reporting tool without needing separate API routes for each role!
