import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function DeliveryEdit() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    delivery_address: '',
    delivery_status: '',
    delivery_tracking_number: '',
    delivery_estimated_date: '',
    delivery_actual_date: '',
    delivery_arrival_time: '',
    delivery_orders_id: '',
  });

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL}/delivery`, { params: { id } })
      .then(response => {
        const data = Array.isArray(response.data) ? response.data[0] : response.data;
        if (data) {
          setFormData({
            delivery_address: data.address || '',
            delivery_status: data.status || '',
            delivery_tracking_number: data.tracking_number || '',
            delivery_estimated_date: data.estimated_date ? data.estimated_date.split('T')[0] : '',
            delivery_actual_date: data.actual_date ? data.actual_date.split('T')[0] : '',
            delivery_arrival_time: data.arrival_time || '',
            delivery_orders_id: data.orders_id || ''
          });
        }
      })
      .catch(err => console.error('Failed to fetch delivery:', err));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${process.env.REACT_APP_API_URL}/delivery/${id}`, formData);
      navigate('/delivery');
    } catch (err) {
      console.error('Failed to update delivery:', err);
      alert('Could not update delivery.');
    }
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Edit Delivery (ID: {id})</h1>
          <p>Modify delivery details</p>
        </div>
        <Link to="/delivery" className="btn-secondary-form">Back to List</Link>
      </div>

      <div className="form-container">
        <div className="form-card">
          <h2 className="form-section-title">Delivery Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Delivery Address</label>
              <input type="text" name="delivery_address" className="form-control" value={formData.delivery_address} onChange={handleChange} required />
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Status</label>
                <select name="delivery_status" className="form-control form-select" value={formData.delivery_status} onChange={handleChange}>
                  <option value="prepared">Prepared</option>
                  <option value="Delivery is in progress">In Progress</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
              <div className="form-group half-width">
                <label className="form-label">Tracking Number</label>
                <input type="text" name="delivery_tracking_number" className="form-control" value={formData.delivery_tracking_number} onChange={handleChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Estimated Date</label>
                <input type="date" name="delivery_estimated_date" className="form-control" value={formData.delivery_estimated_date} onChange={handleChange} />
              </div>
              <div className="form-group half-width">
                <label className="form-label">Actual Date</label>
                <input type="date" name="delivery_actual_date" className="form-control" value={formData.delivery_actual_date} onChange={handleChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Arrival Time</label>
                <input type="number" name="delivery_arrival_time" className="form-control" value={formData.delivery_arrival_time} onChange={handleChange} />
              </div>
              <div className="form-group half-width">
                <label className="form-label">Order ID</label>
                <input type="number" name="delivery_orders_id" className="form-control" value={formData.delivery_orders_id} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save">Save</button>
              <Link to="/delivery" className="btn-secondary-form">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default DeliveryEdit;
