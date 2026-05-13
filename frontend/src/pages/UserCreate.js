import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/style.css';

function UserCreate() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    user_password: '',
    user_role: 'user',
    user_Phone_number: '',
    user_Address: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/users`, formData);
      navigate('/users');
    } catch (err) {
      console.error('Failed to create user:', err);
      alert('Could not create user.');
    }
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Create User</h1>
          <p>Add a new system user</p>
        </div>
        <Link to="/users" className="btn-secondary-form">Back to List</Link>
      </div>

      <div className="form-container">
        <div className="form-card">
          <h2 className="form-section-title">User Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Full Name</label>
                <input type="text" name="user_name" className="form-control" placeholder="John Doe" value={formData.user_name} onChange={handleChange} required />
              </div>
              <div className="form-group half-width">
                <label className="form-label">Email Address</label>
                <input type="email" name="user_email" className="form-control" placeholder="john@example.com" value={formData.user_email} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Password</label>
                <input type="password" name="user_password" className="form-control" placeholder="Password" value={formData.user_password} onChange={handleChange} required />
              </div>
              <div className="form-group half-width">
                <label className="form-label">Role</label>
                <select name="user_role" className="form-control form-select" value={formData.user_role} onChange={handleChange}>
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">Phone Number</label>
                <input type="text" name="user_Phone_number" className="form-control" placeholder="+1234567890" value={formData.user_Phone_number} onChange={handleChange} />
              </div>
              <div className="form-group half-width">
                <label className="form-label">Address</label>
                <input type="text" name="user_Address" className="form-control" placeholder="123 Main St" value={formData.user_Address} onChange={handleChange} />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary-form">Create User</button>
              <Link to="/users" className="btn-secondary-form">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UserCreate;
