import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function PaymentEdit() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    payments_payment_date: '',
    payments_payment_method: '',
    payments_amount: '',
    payments_user_id: '',
    payments_orders_id: '',
  });

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL}/payments`, { params: { id } })
      .then(response => {
        const data = Array.isArray(response.data) ? response.data[0] : response.data;
        if (data) {
          setFormData({
            payments_payment_date: data.payment_date ? data.payment_date.split('T')[0] : '',
            payments_payment_method: data.payment_method || '',
            payments_amount: data.amount || '',
            payments_user_id: data.user_id || '',
            payments_orders_id: data.orders_id || ''
          });
        }
      })
      .catch(err => console.error('Failed to fetch payment:', err));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${process.env.REACT_APP_API_URL}/payments/${id}`, formData);
      navigate('/payments');
    } catch (err) {
      console.error('Failed to update payment:', err);
      alert('Could not update payment.');
    }
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Edit Payment (ID: {id})</h1>
          <p>Modify payment details</p>
        </div>
        <Link to="/payments" className="btn-secondary-form">Back to List</Link>
      </div>

      <div className="form-container">
        <div className="form-card">
          <h2 className="form-section-title">Payment Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Payment Date</label>
                <input type="date" name="payments_payment_date" className="form-control" value={formData.payments_payment_date} onChange={handleChange} required />
              </div>
              <div className="form-group half-width">
                <label className="form-label">Payment Method</label>
                <select name="payments_payment_method" className="form-control form-select" value={formData.payments_payment_method} onChange={handleChange}>
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                  <option value="online">Online</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Amount ($)</label>
                <input type="number" name="payments_amount" className="form-control" step="0.01" min="0" value={formData.payments_amount} onChange={handleChange} required />
              </div>
              <div className="form-group half-width">
                <label className="form-label">User ID</label>
                <input type="number" name="payments_user_id" className="form-control" value={formData.payments_user_id} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Order ID</label>
              <input type="number" name="payments_orders_id" className="form-control" value={formData.payments_orders_id} onChange={handleChange} required />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save">Save</button>
              <Link to="/payments" className="btn-secondary-form">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PaymentEdit;
