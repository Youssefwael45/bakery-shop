import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function CheckoutPayment() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Pre-fill from URL query params passed by OrderCreate
  const orderId  = searchParams.get('orderId')  || '';
  const amount   = searchParams.get('amount')   || '';
  const userId   = searchParams.get('userId')   || '';

  const today = new Date().toISOString().substring(0, 10);

  const [formData, setFormData] = useState({
    payments_payment_date:   today,
    payments_payment_method: 'cash',
    payments_amount:         amount,
    payments_user_id:        userId,
    payments_orders_id:      orderId,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/payments`, formData);
      // Move to next checkout step: Delivery
      navigate(`/checkout/delivery?orderId=${orderId}`);
    } catch (err) {
      console.error('Failed to create payment:', err);
      const errorMessage = err.response?.data?.Error || err.response?.data?.Message || 'Could not save payment.';
      alert(`Error: ${errorMessage}`);
    }
  };

  return (
    <div className="content-wrapper">

      {/* ── Step Progress Indicator ── */}
      <div className="checkout-steps">
        <div className="checkout-step completed">
          <div className="step-circle">✓</div>
          <span className="step-label">Order</span>
        </div>
        <div className="checkout-connector active"></div>
        <div className="checkout-step active">
          <div className="step-circle">2</div>
          <span className="step-label">Payment</span>
        </div>
        <div className="checkout-connector"></div>
        <div className="checkout-step">
          <div className="step-circle">3</div>
          <span className="step-label">Delivery</span>
        </div>
      </div>

      <div className="page-header">
        <div>
          <h1>Payment Details</h1>
          <p>Step 2 of 3 — Choose how you'd like to pay</p>
        </div>
        <Link to="/orders" className="btn-secondary-form">Cancel Order</Link>
      </div>

      <div className="form-container">
        <div className="form-card">
          <h2 className="form-section-title">Payment Information</h2>

          {/* Order summary banner */}
          {orderId && (
            <div className="checkout-summary-banner">
              <span>🛒 Order <strong>#{orderId}</strong></span>
              {amount && <span>💰 Total: <strong>${parseFloat(amount).toFixed(2)}</strong></span>}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Payment Date</label>
                <input
                  type="date"
                  name="payments_payment_date"
                  className="form-control"
                  value={formData.payments_payment_date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group half-width">
                <label className="form-label">Payment Method</label>
                <select
                  name="payments_payment_method"
                  className="form-control form-select"
                  value={formData.payments_payment_method}
                  onChange={handleChange}
                >
                  <option value="cash">💵 Cash</option>
                  <option value="card">💳 Card</option>
                  <option value="online">🌐 Online</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Amount ($)</label>
                <input
                  type="number"
                  name="payments_amount"
                  className="form-control"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  value={formData.payments_amount}
                  onChange={handleChange}
                  required
                  readOnly
                />
              </div>
              <div className="form-group half-width">
                <label className="form-label">Order ID</label>
                <input
                  type="number"
                  name="payments_orders_id"
                  className="form-control"
                  value={formData.payments_orders_id}
                  readOnly
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save btn-checkout-next">
                Confirm Payment &amp; Continue →
              </button>
              <Link to="/orders" className="btn-secondary-form">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPayment;
