# 🎓 Frontend Code Examples - Detailed Learning Guide

This file explains **how the frontend code is written in detail** with complete examples for every CRUD operation.

---

## 📁 Frontend File Structure

```
frontend/
├── public/                    # Static files served to browser
│   └── index.html            # Main HTML file (React mounts here)
│
├── src/                       # Source code
│   ├── components/            # Reusable UI components
│   │   ├── Navbar.js         # Top navigation bar
│   │   ├── DataTable.js      # Reusable data display table
│   │   ├── FormModal.js      # Reusable form popup
│   │   └── PrivateRoute.js   # Protected route wrapper
│   │
│   ├── pages/                # Full page components
│   │   ├── Home.js           # Homepage
│   │   ├── Products.js       # Products page (READ, CREATE, UPDATE, DELETE)
│   │   ├── Orders.js         # Orders page
│   │   ├── Users.js          # Users management
│   │   ├── Delivery.js       # Delivery tracking
│   │   ├── Payments.js       # Payment records
│   │   ├── Reviews.js        # Product reviews
│   │   └── login.js          # Login page
│   │
│   ├── services/             # API communication
│   │   └── api.js            # Axios instance and all API calls
│   │
│   ├── contexts/             # React Context (Global State)
│   │   └── Authcontext.js    # Authentication state & user info
│   │
│   ├── App.js                # Main app component with routing
│   ├── index.js              # React entry point
│   ├── theme.js              # UI theme configuration
│   ├── App.css               # App styles
│   └── index.css             # Global styles
│
└── package.json              # Dependencies & scripts
```

---

## 🔧 How API Connection Works (Step by Step)

### Step 1: Create Axios Instance (`src/services/api.js`)

```javascript
// ========================
// STEP 1: Import Axios
// ========================
import axios from 'axios';

// ========================
// STEP 2: Create API instance
// ========================
// This creates a pre-configured axios instance that all components use
// All requests will go to http://localhost:5000
const api = axios.create({
  baseURL: 'http://localhost:5000',  // Backend server address
  headers: {
    'Content-Type': 'application/json',  // We're sending JSON data
  },
});

// ========================
// STEP 3: Add JWT Token to Every Request (Auto-login)
// ========================
// This interceptor runs BEFORE every API request
// It automatically adds the JWT token to the Authorization header
api.interceptors.request.use((config) => {
  // Get token from browser's localStorage
  const token = localStorage.getItem('token');
  
  // If token exists, add it to request header
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});

// ========================
// STEP 4: Handle Errors Globally (Optional)
// ========================
// This interceptor runs if request fails
api.interceptors.response.use(
  (response) => response,  // If success, return as is
  (error) => {
    // If 401 (unauthorized), user's token expired
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ========================
// STEP 5: Export API instance
// ========================
// Components import this to make API calls
export default api;
```

---

## 📖 Example: Products Page (CRUD Operations)

This shows how to READ, CREATE, UPDATE, DELETE products.

### File: `src/pages/Products.js`

```javascript
// ========================
// IMPORTS
// ========================
import React, { useState, useEffect } from 'react';
import api from '../services/api';  // Import API instance
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import { Button, Box } from '@mui/material';

// ========================
// MAIN COMPONENT
// ========================
function Products() {
  // ========================
  // STATE VARIABLES (Data storage in memory)
  // ========================
  
  // List of all products from database
  const [products, setProducts] = useState([]);
  
  // Show/hide the form modal (create/edit form)
  const [openModal, setOpenModal] = useState(false);
  
  // Currently editing product (null = create new, object = edit)
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Loading state (show spinner while fetching)
  const [loading, setLoading] = useState(false);
  
  // Error messages
  const [error, setError] = useState('');
  
  // New product form data
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
  });

  // ========================
  // READ: Fetch all products from backend
  // ========================
  // This runs when page loads (empty dependency array = once)
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      
      // ========================
      // MAKE API REQUEST
      // ========================
      // GET request to backend
      // URL: http://localhost:5000/api/products
      // Response: { data: [product1, product2, ...] }
      const response = await api.get('/api/products');
      
      // ========================
      // STORE DATA IN STATE
      // ========================
      // Save products in state so component re-renders with data
      setProducts(response.data);
      
      setError('');  // Clear any previous errors
    } catch (err) {
      setError('Failed to load products: ' + err.message);
      console.error(err);
    } finally {
      setLoading(false);  // Hide spinner
    }
  };

  // ========================
  // CREATE: Add new product
  // ========================
  const handleCreateProduct = async () => {
    try {
      setLoading(true);
      
      // ========================
      // MAKE API REQUEST
      // ========================
      // POST request with new product data
      // URL: http://localhost:5000/api/products
      // Body: { name, price, description, category }
      // Response: { id, name, price, ... }
      const response = await api.post('/api/products', formData);
      
      // ========================
      // UPDATE STATE (UI updates automatically)
      // ========================
      // Add new product to beginning of list
      setProducts([response.data, ...products]);
      
      // Reset form
      setFormData({ name: '', price: '', description: '', category: '' });
      setOpenModal(false);
      setError('');
    } catch (err) {
      setError('Failed to create product: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // ========================
  // READ (Single): Get one product by ID
  // ========================
  const handleEditProduct = (productId) => {
    try {
      // Find product in current list
      const product = products.find(p => p.id === productId);
      
      // Load product data into form
      setFormData({
        name: product.name,
        price: product.price,
        description: product.description,
        category: product.category,
      });
      
      // Set editing mode
      setEditingProduct(product);
      
      // Open form modal
      setOpenModal(true);
    } catch (err) {
      setError('Failed to edit product: ' + err.message);
    }
  };

  // ========================
  // UPDATE: Save edited product
  // ========================
  const handleUpdateProduct = async () => {
    try {
      setLoading(true);
      
      // ========================
      // MAKE API REQUEST
      // ========================
      // PUT request to update product
      // URL: http://localhost:5000/api/products/123 (product ID)
      // Body: { name, price, description, category }
      // Response: { id, name, price, ... }
      const response = await api.put(
        `/api/products/${editingProduct.id}`,
        formData
      );
      
      // ========================
      // UPDATE STATE (Replace old product with updated one)
      // ========================
      setProducts(
        products.map(p => 
          p.id === editingProduct.id ? response.data : p
        )
      );
      
      // Reset form and close modal
      setFormData({ name: '', price: '', description: '', category: '' });
      setEditingProduct(null);
      setOpenModal(false);
      setError('');
    } catch (err) {
      setError('Failed to update product: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // ========================
  // DELETE: Remove product
  // ========================
  const handleDeleteProduct = async (productId) => {
    try {
      // Confirm deletion
      if (!window.confirm('Are you sure you want to delete this product?')) {
        return;
      }
      
      setLoading(true);
      
      // ========================
      // MAKE API REQUEST
      // ========================
      // DELETE request to remove product
      // URL: http://localhost:5000/api/products/123 (product ID)
      // Response: { success: true }
      await api.delete(`/api/products/${productId}`);
      
      // ========================
      // UPDATE STATE (Remove product from list)
      // ========================
      setProducts(products.filter(p => p.id !== productId));
      setError('');
    } catch (err) {
      setError('Failed to delete product: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // ========================
  // RENDER: Display HTML
  // ========================
  return (
    <Box sx={{ p: 2 }}>
      {/* Error Message */}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {/* Create Button */}
      <Button
        variant="contained"
        onClick={() => {
          setEditingProduct(null);
          setFormData({ name: '', price: '', description: '', category: '' });
          setOpenModal(true);
        }}
        sx={{ mb: 2 }}
      >
        Add New Product
      </Button>

      {/* Data Table */}
      <DataTable
        rows={products}
        loading={loading}
        columns={[
          { field: 'name', headerName: 'Product Name', width: 150 },
          { field: 'price', headerName: 'Price', width: 100 },
          { field: 'description', headerName: 'Description', width: 250 },
          {
            field: 'actions',
            headerName: 'Actions',
            width: 150,
            renderCell: (params) => (
              <>
                <Button
                  onClick={() => handleEditProduct(params.row.id)}
                  size="small"
                  variant="outlined"
                >
                  Edit
                </Button>
                <Button
                  onClick={() => handleDeleteProduct(params.row.id)}
                  size="small"
                  color="error"
                >
                  Delete
                </Button>
              </>
            ),
          },
        ]}
      />

      {/* Form Modal (Create/Edit) */}
      <FormModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
        fields={[
          { name: 'name', label: 'Product Name', type: 'text' },
          { name: 'price', label: 'Price', type: 'number' },
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'category', label: 'Category', type: 'text' },
        ]}
        formData={formData}
        onFormChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
        onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}
        loading={loading}
      />
    </Box>
  );
}

export default Products;
```

---

## 🔐 Authentication Context (Global State)

### File: `src/contexts/Authcontext.js`

```javascript
import React, { createContext, useState } from 'react';
import api from '../services/api';

// ========================
// CREATE CONTEXT
// ========================
// This allows all components to access user info without prop drilling
export const AuthContext = createContext();

// ========================
// CONTEXT PROVIDER COMPONENT
// ========================
// Wraps entire app to provide auth state to all components
export function AuthProvider({ children }) {
  // ========================
  // STATE: User information
  // ========================
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);

  // ========================
  // LOGIN FUNCTION
  // ========================
  const login = async (email, password) => {
    try {
      setLoading(true);
      
      // ========================
      // API CALL: Send credentials to backend
      // ========================
      const response = await api.post('/api/users/login', {
        email,
        password,
      });

      // ========================
      // STORE TOKEN AND USER DATA
      // ========================
      const { token, user } = response.data;
      
      // Save in state
      setToken(token);
      setUser(user);
      
      // Save token in browser storage (survives page refresh)
      localStorage.setItem('token', token);
      
      return true;
    } catch (err) {
      console.error('Login failed:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // ========================
  // LOGOUT FUNCTION
  // ========================
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  // ========================
  // PROVIDE TO ALL CHILDREN
  // ========================
  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
```

---

## 🖼️ Component Usage (How to use in any page)

```javascript
// ========================
// IMPORT AND USE CONTEXT
// ========================
import { useContext } from 'react';
import { AuthContext } from '../contexts/Authcontext';

function MyComponent() {
  // ========================
  // GET USER DATA FROM CONTEXT
  // ========================
  const { user, token, logout } = useContext(AuthContext);

  return (
    <div>
      {/* DISPLAY USER INFO */}
      <p>Welcome, {user?.name}!</p>
      
      {/* LOGOUT BUTTON */}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

## 📊 How Data Flows (Diagram)

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND FLOW                             │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1. User clicks "Get Products" button                        │
│           ↓                                                  │
│  2. Call fetchProducts() function                            │
│           ↓                                                  │
│  3. Make API call: api.get('/api/products')                  │
│           ↓ (HTTP GET request)                              │
│  4. Backend receives request (http://localhost:5000)         │
│           ↓                                                  │
│  5. Backend queries database                                 │
│           ↓                                                  │
│  6. Backend sends response: { data: [...products] }          │
│           ↓ (HTTP 200 OK)                                    │
│  7. Frontend receives response.data                          │
│           ↓                                                  │
│  8. Update state: setProducts(response.data)                 │
│           ↓                                                  │
│  9. React re-renders component with new data                 │
│           ↓                                                  │
│  10. User sees products displayed in HTML table              │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 CRUD Operations Summary

| Operation | HTTP Method | URL | Purpose |
|-----------|------------|-----|---------|
| **READ All** | GET | `/api/products` | Fetch all products |
| **READ One** | GET | `/api/products/5` | Fetch product with ID=5 |
| **CREATE** | POST | `/api/products` | Add new product |
| **UPDATE** | PUT | `/api/products/5` | Update product ID=5 |
| **DELETE** | DELETE | `/api/products/5` | Delete product ID=5 |

---

## 💾 Data Storage Locations

```
┌────────────────────────────────────────────┐
│          WHERE DATA IS STORED              │
├────────────────────────────────────────────┤
│                                            │
│  Component State (useState)                │
│  ├─ Temporary storage                      │
│  ├─ Lost when component unmounts           │
│  └─ Used for form inputs, UI state         │
│                                            │
│  React Context (useContext)                │
│  ├─ Global state (auth, user info)         │
│  ├─ Available to all components            │
│  └─ Shared state across app                │
│                                            │
│  Browser localStorage                      │
│  ├─ Persistent storage                     │
│  ├─ Survives page refresh                  │
│  └─ Used for JWT tokens                    │
│                                            │
│  Backend Database (MySQL)                  │
│  ├─ Permanent storage                      │
│  ├─ Shared across all users                │
│  └─ Source of truth                        │
│                                            │
└────────────────────────────────────────────┘
```

---

## 🎨 Putting Data in HTML (Rendering)

### Option 1: Display in List

```javascript
// ========================
// DISPLAY PRODUCTS IN LIST
// ========================
function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch and store in state
    api.get('/api/products').then(res => setProducts(res.data));
  }, []);

  return (
    <ul>
      {/* Loop through products array and render each one */}
      {products.map(product => (
        <li key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ${product.price}</p>
          <p>{product.description}</p>
        </li>
      ))}
    </ul>
  );
}
```

### Option 2: Display in Table (using Material-UI DataGrid)

```javascript
import { DataGrid } from '@mui/x-data-grid';

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/api/products').then(res => setProducts(res.data));
  }, []);

  return (
    <DataGrid
      rows={products}  // Data to display
      columns={[       // Column definitions
        { field: 'name', headerName: 'Product Name', width: 200 },
        { field: 'price', headerName: 'Price', width: 100 },
      ]}
      pageSize={10}
    />
  );
}
```

### Option 3: Display in Cards

```javascript
import { Card, CardContent, Typography } from '@mui/material';

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/api/products').then(res => setProducts(res.data));
  }, []);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
      {products.map(product => (
        <Card key={product.id}>
          <CardContent>
            <Typography variant="h5">{product.name}</Typography>
            <Typography>${product.price}</Typography>
            <Typography>{product.description}</Typography>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
```

---

## 📋 Complete Component Checklist

```
✅ Import necessary libraries (React, axios, components)
✅ Create useState for data storage
✅ Create useEffect for initial data fetch
✅ Create async function for API calls
✅ Handle loading state (show spinner)
✅ Handle error state (show error message)
✅ Create handler functions for CRUD operations
✅ Update state based on API response
✅ Render data in HTML/JSX
✅ Add event handlers to buttons (onClick)
✅ Style with CSS or Material-UI
```

---

**Key Takeaway:** Frontend = UI that calls API → stores data in state → displays in HTML 🎯
