import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function OrderCreate() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const isAdmin = user && (user.role?.toLowerCase() === 'admin' || user.role?.toLowerCase() === 'manager');

  const [formData, setFormData] = useState({
    orders_date: isAdmin ? '' : new Date().toISOString().substring(0, 10),
    orders_status: 'pending',
    orders_total_amount: '',
    orders_users_id: isAdmin ? '' : (user?.id || ''),
    orders_products_id: '',
  });

  useEffect(() => {
    // Fetch all products to populate dropdown
    axios.get(`${process.env.REACT_APP_API_URL}/products`)
      .then(response => setProducts(response.data))
      .catch(error => console.error('Error fetching products:', error));
  }, [isAdmin, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleProductChange = (e) => {
    const productId = e.target.value;
    const selectedProd = products.find(p => String(p.id) === String(productId));
    
    setFormData({
      ...formData,
      orders_products_id: productId,
      orders_total_amount: selectedProd ? selectedProd.price : ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/orders`, formData);
      if (!isAdmin) {
        // For regular users: redirect to checkout payment step
        const orderId = response.data?.orderId || '';
        navigate(`/checkout/payment?orderId=${orderId}&amount=${formData.orders_total_amount}&userId=${formData.orders_users_id}`);
      } else {
        navigate('/orders');
      }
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
          <h1>{isAdmin ? 'Create Order' : 'Place Order'}</h1>
          <p>{isAdmin ? 'Add a new customer order' : 'Place an order for our delicious items'}</p>
        </div>
        <Link to="/orders" className="btn-secondary-form">Back to List</Link>
      </div>

      <div className="form-container">
        <div className="form-card">
          <h2 className="form-section-title">Order Details</h2>
          <form onSubmit={handleSubmit}>
            {/* Show Date and Status only to Admin */}
            {isAdmin && (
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
            )}

            {/* Product Dropdown Selector */}
            <div className="form-group">
              <label className="form-label">Select Product</label>
              <select 
                name="orders_products_id" 
                className="form-control form-select" 
                value={formData.orders_products_id} 
                onChange={handleProductChange} 
                required
              >
                <option value="">-- Choose a Product --</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.category}) - ${parseFloat(p.price || 0).toFixed(2)}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Total Amount ($)</label>
                <input 
                  type="number" 
                  name="orders_total_amount" 
                  className="form-control" 
                  placeholder="0.00" 
                  step="0.01" 
                  min="0" 
                  value={formData.orders_total_amount} 
                  onChange={handleChange} 
                  required 
                  readOnly={!isAdmin} // Lock price auto-calculation for standard users
                />
              </div>

              {/* Show User ID field only to Admin */}
              {isAdmin ? (
                <div className="form-group half-width">
                  <label className="form-label">User ID</label>
                  <input type="number" name="orders_users_id" className="form-control" placeholder="User ID" value={formData.orders_users_id} onChange={handleChange} required />
                </div>
              ) : null}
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

export default OrderCreate;
