// api.js
import axios from 'axios';

const API_BASE_URL = `${process.env.REACT_APP_API_URL}`;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Add error handling interceptor
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('user');
      window.location = '/login';
    }
    return Promise.reject(error);
  }
);

// Users API
export const getUsers = (id) => api.get('/users', id ? { params: { id } } : undefined);
export const createUser = (user) => api.post('/users', {
  user_name: user.name,
  user_email: user.email,
  user_password: user.password,
  user_role: user.role,
  user_Phone_number: user.phone_number,
  user_Address: user.address
});
export const updateUser = (id, user) => api.put(`/users/${id}`, {
  user_name: user.name,
  user_email: user.email,
  user_password: user.password,
  user_role: user.role,
  user_Phone_number: user.phone_number,
  user_Address: user.address
});
export const deleteUser = (id) => api.delete('/users', { params: { id } });

// Products API
export const getProducts = (id) => api.get('/products', id ? { params: { id } } : undefined);
export const createProduct = (product) => api.post('/products', {
  products_name: product.name,
  products_category: product.category,
  products_price: product.price
});
export const updateProduct = (id, product) => api.put(`/products/${id}`, {
  products_name: product.name,
  products_category: product.category,
  products_price: product.price
});
export const deleteProduct = (id) => api.delete('/products', { params: { id } });

// Orders API
export const getOrders = (id) => api.get('/orders', id ? { params: { id } } : undefined);
export const createOrder = (order) => api.post('/orders', {
  orders_date: order.date,
  orders_status: order.status,
  orders_total_amount: order.total_amount,
  orders_users_id: order.users_id,
  orders_products_id: order.products_id
});
export const updateOrder = (id, order) => api.put(`/orders/${id}`, {
  orders_date: order.date,
  orders_status: order.status,
  orders_total_amount: order.total_amount,
  orders_users_id: order.users_id,
  orders_products_id: order.products_id
});
export const deleteOrder = (id) => api.delete('/orders', { params: { id } });

// Reviews API
export const getReviews = (id) => api.get('/reviews', id ? { params: { id } } : undefined);
export const createReview = (review) => api.post('/reviews', {
  reviews_rate: review.rate,
  reviews_text: review.text,
  reviews_user_id: review.user_id
});
export const updateReview = (id, review) => api.put(`/reviews/${id}`, {
  reviews_rate: review.rate,
  reviews_text: review.text,
  reviews_user_id: review.user_id
});
export const deleteReview = (id) => api.delete('/reviews', { params: { id } });

// Payments API
export const getPayments = (id) => api.get('/payments', id ? { params: { id } } : undefined);
export const createPayment = (payment) => api.post('/payments', {
  payments_payment_date: payment.payment_date,
  payments_payment_method: payment.payment_method,
  payments_amount: payment.amount,
  payments_user_id: payment.user_id,
  payments_orders_id: payment.orders_id
});
export const updatePayment = (id, payment) => api.put(`/payments/${id}`, {
  payments_payment_date: payment.payment_date,
  payments_payment_method: payment.payment_method,
  payments_amount: payment.amount,
  payments_user_id: payment.user_id,
  payments_orders_id: payment.orders_id
});
export const deletePayment = (id) => api.delete('/payments', { params: { id } });

// Delivery API
export const getDelivery = (id) => api.get('/delivery', id ? { params: { id } } : undefined);
export const createDelivery = (delivery) => api.post('/delivery', {
  delivery_address: delivery.address,
  delivery_status: delivery.status,
  delivery_tracking_number: delivery.tracking_number,
  delivery_estimated_date: delivery.estimated_date,
  delivery_actual_date: delivery.actual_date,
  delivery_arrival_time: delivery.arrival_time,
  delivery_orders_id: delivery.orders_id
});
export const updateDelivery = (id, delivery) => api.put(`/delivery/${id}`, {
  delivery_address: delivery.address,
  delivery_status: delivery.status,
  delivery_tracking_number: delivery.tracking_number,
  delivery_estimated_date: delivery.estimated_date,
  delivery_actual_date: delivery.actual_date,
  delivery_arrival_time: delivery.arrival_time,
  delivery_orders_id: delivery.orders_id
});
export const deleteDelivery = (id) => api.delete('/delivery', { params: { id } });

// Search APIs (search inside entities)
export const searchProducts = (search) => api.get('/products/search', { params: { search } });
export const searchOrders = (search) => api.get('/orders/search', { params: { search } });
export const searchUsers = (search) => api.get('/users/search', { params: { search } });
export const searchPayments = (search) => api.get('/payments/search', { params: { search } });
export const searchReviews = (search) => api.get('/reviews/search', { params: { search } });
export const searchDelivery = (search) => api.get('/delivery/search', { params: { search } });

// Order Products (m:m)
export const getOrderProducts = (orderId) => api.get(`/orders/${orderId}/products`);
export const addProductToOrder = (orderId, productId, quantity) => api.post(`/orders/${orderId}/products`, { product_id: productId, quantity });
export const removeProductFromOrder = (orderId, productId) => api.delete(`/orders/${orderId}/products`, { params: { product_id: productId } });