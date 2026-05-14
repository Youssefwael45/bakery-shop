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
    <Route path="/" element={<Home />} />
    <Route path="/users" element={<Users />} />
    <Route path="/users/create" element={<UserCreate />} />
    <Route path="/users/edit/:id" element={<UserEdit />} />
    <Route path="/products" element={<Products />} />
  </Route>
</Routes>
```

Meaning:

- `/login` opens the login page.
- `/users` opens the users table page.
- `/users/create` opens the create user form.
- `/users/edit/5` opens edit form for user with id `5`.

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

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL}/users`)
      .then(response => setUsers(response.data))
      .catch(error => console.error('Error fetching users:', error));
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

      <table>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.user_name}</td>
              <td>{user.user_email}</td>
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
2. `useEffect(..., [])` runs once when the page opens.
3. `axios.get(...)` asks the backend for users.
4. `setUsers(response.data)` stores the result.
5. React renders one table row for each user.
6. When delete is pressed, frontend calls backend delete API.
7. After success, frontend removes that row from local state.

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

## 6. Login Page Example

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

## 7. Frontend Flow in Simple Words

For most pages in this project, the flow is:

1. Open page.
2. call backend with `axios.get(...)`.
3. store result with `useState`.
4. render table or form.
5. if user submits or deletes, call `axios.post`, `axios.put`, or `axios.delete`.
6. update state or navigate to another page.

---

## 8. When to Use Each Axios Method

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

---

## 9. Data Display Patterns

This project mostly uses three simple UI patterns.

### Table page

Example: `Users.js`, `Products.js`, `Orders.js`

Use this when you need:

- list many records
- edit or delete records
- show actions per row

### Create form page

Example: `UserCreate.js`, `ProductCreate.js`

Use this when you need:

- collect new data
- submit one form

### Edit form page

Example: `UserEdit.js`, `ProductEdit.js`

Use this when you need:

- load one existing record
- prefill the form
- submit updated values

---

## 10. Best Way to Study This Frontend

Start in this order:

1. Read `frontend/src/App.js`
2. Read `frontend/src/components/Layout.js`
3. Read `frontend/src/pages/Users.js`
4. Read `frontend/src/pages/UserCreate.js`
5. Read `frontend/src/pages/ProductCreate.js`
6. Compare the same pattern in other pages

If you understand `Users.js` and `ProductCreate.js`, most of the new frontend becomes much easier.

---

## 11. Short Summary

- Frontend means pages, forms, tables, and API calls.
- `Users.js` is the best beginner example for table display and delete flow.
- `ProductCreate.js` is the best second example for form submission.
- Most other frontend pages repeat the same React pattern with different field names.
