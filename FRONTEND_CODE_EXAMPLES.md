# Frontend Study Guide

This guide explains the current frontend in the simplest way possible.

The frontend is responsible for three jobs:
1. Show pages to the user.
2. collect input from forms.
3. call the backend API and display the result.

---

## 1. Frontend Structure

```text
frontend/
|-- src/
|   |-- assets/
|   |   |-- style.css
|   |   `-- login-style.css
|   |-- components/
|   |   `-- Layout.js
|   |-- pages/
|   |   |-- Home.js
|   |   |-- Users.js
|   |   |-- UserCreate.js
|   |   |-- UserEdit.js
|   |   |-- Products.js
|   |   |-- ProductCreate.js
|   |   |-- ProductEdit.js
|   |   |-- Orders.js
|   |   |-- OrderCreate.js
|   |   |-- OrderEdit.js
|   |   |-- Payments.js
|   |   |-- Reviews.js
|   |   |-- Delivery.js
|   |   `-- login.js
|   |-- services/
|   |   `-- api.js
|   `-- App.js
|-- .env.development
|-- .env.example
`-- package.json
```

What each part does:

- `App.js`: defines routes.
- `Layout.js`: shared page structure after login.
- `pages/...`: actual screens like users, products, login.
- `assets/style.css`: main dashboard styles.
- `assets/login-style.css`: login page styles.
- `.env.development`: tells frontend where the backend API is running.

---

## 2. API URL Setup

The frontend needs to know where the backend is running.

In this project, we set that address in:

```text
frontend/.env.development
```

Inside that file:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Simple meaning:

- `http://localhost:5000` = the backend server
- `/api` = the main API part

So when the frontend asks for users, it goes to:

```text
http://localhost:5000/api/users
```

And when it asks for products, it goes to:

```text
http://localhost:5000/api/products
```

In the code, React reads that value like this:

```js
process.env.REACT_APP_API_URL
```

You can think of it like a saved base address for all API calls.

---

## 3. Routing Idea

The main app uses React Router.

Simple idea:

```js
<Routes>
  <Route path="/login" element={<Login />} />

  <Route element={<PrivateRoute><Layout /></PrivateRoute>}>
    {/* Admin Only Routes */}
    <Route path="/" element={<AdminRoute><Home /></AdminRoute>} />
    <Route path="/users" element={<AdminRoute><Users /></AdminRoute>} />
    <Route path="/users/create" element={<AdminRoute><UserCreate /></AdminRoute>} />
    <Route path="/users/edit/:id" element={<AdminRoute><UserEdit /></AdminRoute>} />
    <Route path="/products/create" element={<AdminRoute><ProductCreate /></AdminRoute>} />

    {/* Shared Customer & Admin Routes */}
    <Route path="/products" element={<Products />} />
    <Route path="/orders" element={<Orders />} />
    <Route path="/orders/create" element={<OrderCreate />} />
    <Route path="/payments" element={<Payments />} />
  </Route>
</Routes>
```

Meaning:

- `/login` opens the login page.
- `/users` opens the users table page (Blocked by `AdminRoute` if not Admin).
- `/products` opens the products list (Accessible by both Users and Admins).
- `/orders/create` adapts to the role: Customers see a dynamic product dropdown with auto-calculated prices and hidden/locked User IDs. Admins see the full form.

---

## 4. Example One: Users Table

This is the easiest frontend example because it shows:

- loading data
- showing data in a table
- deleting data
- moving to create and edit pages

### 4.1 Current users page

File:

```text
frontend/src/pages/Users.js
```

Core idea:

```js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');

  const fetchUsers = (searchTerm = '') => {
    const url = searchTerm 
      ? `${process.env.REACT_APP_API_URL}/users/search?search=${encodeURIComponent(searchTerm)}`
      : `${process.env.REACT_APP_API_URL}/users`;
    axios.get(url)
      .then(response => setUsers(response.data))
      .catch(error => console.error('Error fetching users:', error));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/users`, {
        params: { id }
      });

      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Failed to delete the user.');
    }
  };

  return (
    <div>
      <Link to="/users/create">Add User</Link>
      <input 
        type="text" 
        placeholder="Search..."
        value={search}
        onChange={(e) => { setSearch(e.target.value); fetchUsers(e.target.value); }}
      />

      <table>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <Link to={`/users/edit/${user.id}`}>Edit</Link>
                <button onClick={() => handleDelete(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

### 4.2 How this page works

Step by step:

1. `useState([])` creates local memory for the users list.
2. `useState('')` creates local memory for the search text.
3. `useEffect(..., [])` runs once when the page opens.
4. `axios.get(...)` asks the backend for users.
5. `setUsers(response.data)` stores the result.
6. React renders one table row for each user.
7. When delete is pressed, frontend calls backend delete API.
8. After success, frontend removes that row from local state.
9. When search changes, frontend calls `/users/search` and updates the list.

### 4.3 Important React ideas here

`useState`

```js
const [users, setUsers] = useState([]);
```

Meaning:

- `users` is the current value.
- `setUsers(...)` changes the value and rerenders the page.

`useEffect`

```js
useEffect(() => {
  // fetch data here
}, []);
```

Meaning:

- run this code when the component first loads.

`map`

```js
users.map(user => (
  <tr key={user.id}>...</tr>
))
```

Meaning:

- loop through the array
- create HTML for each item

---

## 5. Example Two: Product Create Form

I chose `ProductCreate.js` as the second example because it teaches form handling clearly.

File:

```text
frontend/src/pages/ProductCreate.js
```

Core idea:

```js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function ProductCreate() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    products_name: '',
    products_category: '',
    products_price: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/products`, formData);
      navigate('/products');
    } catch (err) {
      console.error('Failed to create product:', err);
      alert('Could not create product.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="products_name" value={formData.products_name} onChange={handleChange} />
      <input name="products_category" value={formData.products_category} onChange={handleChange} />
      <input name="products_price" value={formData.products_price} onChange={handleChange} />
      <button type="submit" className="btn-save">Save</button>
    </form>
  );
}
```

### 5.1 What this teaches

`formData`

```js
const [formData, setFormData] = useState({
  products_name: '',
  products_category: '',
  products_price: '',
});
```

Meaning:

- this object stores everything the user types in the form.

`handleChange`

```js
const handleChange = (e) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
};
```

Meaning:

- read the changed input
- keep old values
- only update the field that changed

`handleSubmit`

```js
await axios.post(`${process.env.REACT_APP_API_URL}/products`, formData);
```

Meaning:

- send form data to backend
- if success, go back to the products page

### 5.2 Why this is a good second example

- it is shorter than `orders` or `delivery`
- it shows the most common form pattern
- the same idea is reused in `UserCreate`, `PaymentCreate`, `ReviewCreate`, and others

---

## 6. Edit Form with Correct Data Mapping

When editing, the backend returns raw database columns (`name`, `category`, `price`), but the form uses prefixed names (`products_name`, `products_category`, `products_price`). You must map them correctly.

```js
useEffect(() => {
  axios.get(`${process.env.REACT_APP_API_URL}/products`, { params: { id } })
    .then(response => {
      const data = Array.isArray(response.data) ? response.data[0] : response.data;
      if (data) {
        setFormData({
          products_name: data.name || '',
          products_category: data.category || '',
          products_price: data.price || ''
        });
      }
    })
    .catch(err => console.error('Failed to fetch product:', err));
}, [id]);
```

Study note:

- The GET response uses DB column names: `data.name`, `data.category`.
- The form state uses prefixed names: `products_name`, `products_category`.
- Always map response fields to form fields in the `useEffect`.

---

## 7. Search Input Example

Every list page now has a search box that searches across multiple columns.

```js
const [search, setSearch] = useState('');

const fetchProducts = (searchTerm = '') => {
  const url = searchTerm 
    ? `${process.env.REACT_APP_API_URL}/products/search?search=${encodeURIComponent(searchTerm)}`
    : `${process.env.REACT_APP_API_URL}/products`;
  axios.get(url)
    .then(response => setProducts(response.data))
    .catch(error => console.error('Error fetching products:', error));
};

// In JSX:
<input
  type="text"
  placeholder="Search products by name, category, or price..."
  value={search}
  onChange={(e) => {
    setSearch(e.target.value);
    fetchProducts(e.target.value);
  }}
/>
```

Study note:

- `encodeURIComponent` makes the search text safe for URLs.
- If search is empty, fetch all records.
- If search has text, call the `/search` endpoint.

---

## 8. Button Color: btn-save

All save/submit buttons now use the `.btn-save` class.

```jsx
<button type="submit" className="btn-save">
  Save
</button>
```

CSS in `style.css`:

```css
.btn-save {
  background-color: #10b981;
  color: white;
  border: none;
  padding: 10px 24px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-save:hover {
  background-color: #059669;
}
```

---

## 9. Login Page Example

The login page is another useful example because it combines form input and navigation.

Simple idea:

```js
const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(`${process.env.REACT_APP_API_URL}/users/login`, {
      email,
      password
    });

    if (response.data.Status === 'OK') {
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/');
    } else {
      setError('Invalid email or password');
    }
  } catch (err) {
    setError('Could not connect to server');
  }
};
```

Study note:

- the current backend login route is unusual in implementation, so this is an area you may improve later
- but as a learning example it still shows request, response, localStorage, and redirect

---

## 10. Frontend Flow in Simple Words

For most pages in this project, the flow is:

1. Open page.
2. call backend with `axios.get(...)`.
3. store result with `useState`.
4. render table or form.
5. if user submits or deletes, call `axios.post`, `axios.put`, or `axios.delete`.
6. update state or navigate to another page.

---

## 11. When to Use Each Axios Method

Read data:

```js
axios.get(`${process.env.REACT_APP_API_URL}/users`)
```

Create data:

```js
axios.post(`${process.env.REACT_APP_API_URL}/products`, formData)
```

Update data:

```js
axios.put(`${process.env.REACT_APP_API_URL}/users/${id}`, formData)
```

Delete data:

```js
axios.delete(`${process.env.REACT_APP_API_URL}/users`, {
  params: { id }
})
```

Search data:

```js
axios.get(`${process.env.REACT_APP_API_URL}/products/search?search=bread`)
```

---

## 12. Data Display Patterns

This project mostly uses three simple UI patterns.

### Table page with search

Example: `Users.js`, `Products.js`, `Orders.js`

Use this when you need:

- list many records
- search across multiple columns
- edit or delete records
- show actions per row

### Create form page

Example: `UserCreate.js`, `ProductCreate.js`

Use this when you need:

- collect new data
- submit one form
- show a green **Save** button

### Edit form page

Example: `UserEdit.js`, `ProductEdit.js`

Use this when you need:

- load one existing record
- map database columns to form fields
- prefill the form
- submit updated values

---

## 13. Best Way to Study This Frontend

Start in this order:

1. Read `frontend/src/App.js`
2. Read `frontend/src/components/Layout.js`
3. Read `frontend/src/pages/Users.js`
4. Read `frontend/src/pages/UserCreate.js`
5. Read `frontend/src/pages/ProductEdit.js` (to see data mapping)
6. Compare the same pattern in other pages

If you understand `Users.js`, `ProductCreate.js`, and `ProductEdit.js`, most of the new frontend becomes much easier.

---

## 14. Short Summary

- Frontend means pages, forms, tables, and API calls.
- `Users.js` is the best beginner example for table display, search, and delete flow.
- `ProductCreate.js` is the best second example for form submission.
- `ProductEdit.js` shows how to map API response fields to form state.
- Most other frontend pages repeat the same React pattern with different field names.
- All save buttons use `className="btn-save"`.
