import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function CheckoutDelivery() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const orderId = searchParams.get('orderId') || '';

  const [formData, setFormData] = useState({
    delivery_address:          '',
    delivery_status:           'prepared',
    delivery_tracking_number:  '',
    delivery_estimated_date:   '',
    delivery_actual_date:      '',
    delivery_arrival_time:     '',
    delivery_orders_id:        orderId,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/delivery`, formData);
      // Final step complete – go to orders list
      navigate('/orders');
    } catch (err) {
      console.error('Failed to create delivery:', err);
      const errorMessage = err.response?.data?.Error || err.response?.data?.Message || 'Could not save delivery.';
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
        <div className="checkout-step completed">
          <div className="step-circle">✓</div>
          <span className="step-label">Payment</span>
        </div>
        <div className="checkout-connector active"></div>
        <div className="checkout-step active">
          <div className="step-circle">3</div>
          <span className="step-label">Delivery</span>
        </div>
      </div>

      <div className="page-header">
        <div>
          <h1>Delivery Details</h1>
          <p>Step 3 of 3 — Where should we deliver your order?</p>
        </div>
        <Link to="/orders" className="btn-secondary-form">Cancel</Link>
      </div>

      <div className="form-container">
        <div className="form-card">
          <h2 className="form-section-title">Delivery Information</h2>

          {/* Order reference banner */}
          {orderId && (
            <div className="checkout-summary-banner">
              <span>🛒 Order <strong>#{orderId}</strong></span>
              <span>📦 Almost done — just fill in your delivery address!</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Delivery Address</label>
              <input
                type="text"
                name="delivery_address"
                className="form-control"
                placeholder="Enter your full delivery address"
                value={formData.delivery_address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Estimated Delivery Date</label>
                <input
                  type="date"
                  name="delivery_estimated_date"
                  className="form-control"
                  value={formData.delivery_estimated_date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group half-width">
                <label className="form-label">Arrival Time (hours)</label>
                <input
                  type="number"
                  name="delivery_arrival_time"
                  className="form-control"
                  placeholder="e.g. 2"
                  min="1"
                  value={formData.delivery_arrival_time}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Hidden / read-only: order ID auto-linked */}
            <input type="hidden" name="delivery_orders_id" value={formData.delivery_orders_id} />

            <div className="form-actions">
              <button type="submit" className="btn-save btn-checkout-next">
                🎉 Confirm Order &amp; Finish
              </button>
              <Link to="/orders" className="btn-secondary-form">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CheckoutDelivery;
