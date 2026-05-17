import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function OrderEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    orders_date: '',
    orders_status: '',
    orders_total_amount: '',
    orders_users_id: '',
  });

  // Products linked to this order (auto-loaded from order_products table)
  const [linkedProducts, setLinkedProducts] = useState([]);

  useEffect(() => {
    // Load order details
    axios.get(`${process.env.REACT_APP_API_URL}/orders`, { params: { id } })
      .then(response => {
        const data = Array.isArray(response.data) ? response.data[0] : response.data;
        if (data) {
          setFormData({
            orders_date: data.date ? data.date.split('T')[0] : '',
            orders_status: data.status || '',
            orders_total_amount: data.total_amount || '',
            orders_users_id: data.users_id || '',
          });
        }
      })
      .catch(err => console.error('Failed to fetch order:', err));

    // Auto-load products belonging to this order
    axios.get(`${process.env.REACT_APP_API_URL}/orders/${id}/products`)
      .then(response => setLinkedProducts(Array.isArray(response.data) ? response.data : []))
      .catch(err => console.error('Failed to fetch order products:', err));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${process.env.REACT_APP_API_URL}/orders/${id}`, formData);
      navigate('/orders');
    } catch (err) {
      console.error('Failed to update order:', err);
      alert('Could not update order.');
    }
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Edit Order (ID: {id})</h1>
          <p>Modify order details</p>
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
                <input type="number" name="orders_total_amount" className="form-control" step="0.01" min="0" value={formData.orders_total_amount} onChange={handleChange} required />
              </div>
              <div className="form-group half-width">
                <label className="form-label">User ID</label>
                <input type="number" name="orders_users_id" className="form-control" value={formData.orders_users_id} onChange={handleChange} required />
              </div>
            </div>

            {/* Auto-populated product list from order_products table */}
            <div className="form-group">
              <label className="form-label">Products in this Order</label>
              {linkedProducts.length > 0 ? (
                <div className="order-products-list">
                  {linkedProducts.map((p, idx) => (
                    <div key={p.order_product_id || idx} className="order-product-item">
                      <span className="order-product-id">ID: {p.product_id}</span>
                      <span className="order-product-name">{p.name}</span>
                      <span className="order-product-qty">×{p.quantity}</span>
                      <span className="order-product-price">${parseFloat(p.price || 0).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="form-control" style={{ color: '#9ca3af', background: '#f9fafb' }}>
                  No products linked to this order
                </div>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save">Save</button>
              <Link to="/orders" className="btn-secondary-form">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default OrderEdit;
