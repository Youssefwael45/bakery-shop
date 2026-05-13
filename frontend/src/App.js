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


function PrivateRoute({ children }) {
  const user = localStorage.getItem('user');
  return user ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<PrivateRoute><Layout /></PrivateRoute>}>
          <Route path="/" element={<Home />} />

          <Route path="/users" element={<Users />} />
          <Route path="/users/create" element={<UserCreate />} />
          <Route path="/users/edit/:id" element={<UserEdit />} />

          <Route path="/products" element={<Products />} />
          <Route path="/products/create" element={<ProductCreate />} />
          <Route path="/products/edit/:id" element={<ProductEdit />} />

          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/create" element={<OrderCreate />} />
          <Route path="/orders/edit/:id" element={<OrderEdit />} />

          <Route path="/reviews" element={<Reviews />} />
          <Route path="/reviews/create" element={<ReviewCreate />} />
          <Route path="/reviews/edit/:id" element={<ReviewEdit />} />

          <Route path="/payments" element={<Payments />} />
          <Route path="/payments/create" element={<PaymentCreate />} />
          <Route path="/payments/edit/:id" element={<PaymentEdit />} />
          
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/delivery/create" element={<DeliveryCreate />} />
          <Route path="/delivery/edit/:id" element={<DeliveryEdit />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
