import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function ProductEdit() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    products_name: '',
    products_category: '',
    products_price: '',
  });

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL}/products`, { params: { id } })
      .then(response => {
        const data = Array.isArray(response.data) ? response.data[0] : response.data;
        if (data) {
          setFormData({
            products_name: data.name || '',
            products_category: data.category || '',
            products_price: data.price || ''
          });
        }
      })
      .catch(err => console.error('Failed to fetch product:', err));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${process.env.REACT_APP_API_URL}/products/${id}`, formData);
      navigate('/products');
    } catch (err) {
      console.error('Failed to update product:', err);
      alert('Could not update product.');
    }
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Edit Product (ID: {id})</h1>
          <p>Modify product details</p>
        </div>
        <Link to="/products" className="btn-secondary-form">Back to List</Link>
      </div>

      <div className="form-container">
        <div className="form-card">
          <h2 className="form-section-title">Product Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Product Name</label>
              <input type="text" name="products_name" className="form-control" value={formData.products_name} onChange={handleChange} required />
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Category</label>
                <select name="products_category" className="form-control form-select" value={formData.products_category} onChange={handleChange}>
                  <option value="">Select category</option>
                  <option value="cakes">Cakes</option>
                  <option value="bread">Bread</option>
                  <option value="pastries">Pastries</option>
                  <option value="cookies">Cookies</option>
                  <option value="beverages">Beverages</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group half-width">
                <label className="form-label">Price ($)</label>
                <input type="number" name="products_price" className="form-control" step="0.01" min="0" value={formData.products_price} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save">Save</button>
              <Link to="/products" className="btn-secondary-form">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ProductEdit;
