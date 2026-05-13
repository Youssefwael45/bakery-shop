import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function ReviewCreate() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    reviews_rate: '5',
    reviews_text: '',
    reviews_user_id: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/reviews`, formData);
      navigate('/reviews');
    } catch (err) {
      console.error('Failed to create review:', err);
      alert('Could not create review.');
    }
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Create Review</h1>
          <p>Add a new customer review</p>
        </div>
        <Link to="/reviews" className="btn-secondary-form">Back to List</Link>
      </div>

      <div className="form-container">
        <div className="form-card">
          <h2 className="form-section-title">Review Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Rating (1â€“5)</label>
                <select name="reviews_rate" className="form-control form-select" value={formData.reviews_rate} onChange={handleChange} required>
                  <option value="5">5 â€” Excellent</option>
                  <option value="4">4 â€” Good</option>
                  <option value="3">3 â€” Average</option>
                  <option value="2">2 â€” Poor</option>
                  <option value="1">1 â€” Terrible</option>
                </select>
              </div>
              <div className="form-group half-width">
                <label className="form-label">User ID</label>
                <input type="number" name="reviews_user_id" className="form-control" placeholder="User ID" value={formData.reviews_user_id} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Review Text</label>
              <textarea name="reviews_text" className="form-control" rows="4" placeholder="Write the review here..." value={formData.reviews_text} onChange={handleChange} required style={{ resize: 'vertical' }} />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary-form">Submit Review</button>
              <Link to="/reviews" className="btn-secondary-form">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ReviewCreate;
