import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';

import Login from './pages/login';
import Home from './pages/Home';

import Users from './pages/Users';
import UserCreate from './pages/UserCreate';
import UserEdit from './pages/UserEdit';

import Products from './pages/Products';
import ProductCreate from './pages/ProductCreate';
import ProductEdit from './pages/ProductEdit';

import Orders from './pages/Orders';
import OrderCreate from './pages/OrderCreate';
import OrderEdit from './pages/OrderEdit';

import Reviews from './pages/Reviews';
import ReviewCreate from './pages/ReviewCreate';
import ReviewEdit from './pages/ReviewEdit';

import Payments from './pages/Payments';
import PaymentCreate from './pages/PaymentCreate';
import PaymentEdit from './pages/PaymentEdit';

import Delivery from './pages/Delivery';
import DeliveryCreate from './pages/DeliveryCreate';
import DeliveryEdit from './pages/DeliveryEdit';

import CheckoutPayment from './pages/CheckoutPayment';
import CheckoutDelivery from './pages/CheckoutDelivery';


function PrivateRoute({ children }) {
  const user = localStorage.getItem('user');
  return user ? children : <Navigate to="/login" />;
}

function AdminRoute({ children }) {
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const isAdmin = user && (user.role?.toLowerCase() === 'admin' || user.role?.toLowerCase() === 'manager');
  return isAdmin ? children : <Navigate to="/products" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<PrivateRoute><Layout /></PrivateRoute>}>
          {/* Admin & Manager Only Routes */}
          <Route path="/" element={<AdminRoute><Home /></AdminRoute>} />

          <Route path="/users" element={<AdminRoute><Users /></AdminRoute>} />
          <Route path="/users/create" element={<AdminRoute><UserCreate /></AdminRoute>} />
          <Route path="/users/edit/:id" element={<AdminRoute><UserEdit /></AdminRoute>} />

          <Route path="/products/create" element={<AdminRoute><ProductCreate /></AdminRoute>} />
          <Route path="/products/edit/:id" element={<AdminRoute><ProductEdit /></AdminRoute>} />

          <Route path="/orders/create" element={<OrderCreate />} />
          <Route path="/orders/edit/:id" element={<AdminRoute><OrderEdit /></AdminRoute>} />

          <Route path="/payments" element={<Payments />} />
          <Route path="/payments/create" element={<AdminRoute><PaymentCreate /></AdminRoute>} />
          <Route path="/payments/edit/:id" element={<AdminRoute><PaymentEdit /></AdminRoute>} />
          
          <Route path="/delivery/create" element={<AdminRoute><DeliveryCreate /></AdminRoute>} />
          <Route path="/delivery/edit/:id" element={<AdminRoute><DeliveryEdit /></AdminRoute>} />

          {/* Shared / Regular User Accessible Routes (Read-Only/Self-Filtered in Components) */}
          <Route path="/products" element={<Products />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/reviews/create" element={<ReviewCreate />} />
          <Route path="/reviews/edit/:id" element={<ReviewEdit />} />
          <Route path="/delivery" element={<Delivery />} />

          {/* Checkout Flow: Order → Payment → Delivery (regular users) */}
          <Route path="/checkout/payment"  element={<CheckoutPayment />} />
          <Route path="/checkout/delivery" element={<CheckoutDelivery />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
