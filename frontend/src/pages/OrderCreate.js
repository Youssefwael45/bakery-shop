import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function OrderCreate() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    orders_date: '',
    orders_status: 'pending',
    orders_total_amount: '',
    orders_users_id: '',
    orders_products_id: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/orders`, formData);
      navigate('/orders');
    } catch (err) {
      console.error('Failed to create order:', err);
      const errorMessage = err.response?.data?.Error || err.response?.data?.Message || 'Could not create order.';
      alert(`Error: ${errorMessage}`);
    }
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Create Order</h1>
          <p>Add a new customer order</p>
        </div>
        <Link to="/orders" className="btn-secondary-form">Back to List</Link>
      </div>

      <div className="form-container">
        <div className="form-card">
          <h2 className="form-section-title">Order Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Order Date</label>
                <input type="date" name="orders_date" className="form-control" value={formData.orders_date} onChange={handleChange} required />
              </div>
              <div className="form-group half-width">
                <label className="form-label">Status</label>
                <select name="orders_status" className="form-control form-select" value={formData.orders_status} onChange={handleChange}>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Total Amount ($)</label>
                <input type="number" name="orders_total_amount" className="form-control" placeholder="0.00" step="0.01" min="0" value={formData.orders_total_amount} onChange={handleChange} required />
              </div>
              <div className="form-group half-width">
                <label className="form-label">User ID</label>
                <input type="number" name="orders_users_id" className="form-control" placeholder="User ID" value={formData.orders_users_id} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Product ID</label>
              <input type="number" name="orders_products_id" className="form-control" placeholder="Product ID" value={formData.orders_products_id} onChange={handleChange} required />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary-form">Create Order</button>
              <Link to="/orders" className="btn-secondary-form">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default OrderCreate;
