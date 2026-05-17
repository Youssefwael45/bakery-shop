import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../assets/login-style.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/users/login`, {
        email,
        password
      });

      if (response.data.Status === 'OK') {
        const { id: user_id, email: user_email, role: user_role } = response.data.User;
        localStorage.setItem('user', JSON.stringify({ id: user_id, email: user_email, role: user_role }));
        navigate('/');
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      console.error('Login error:', err);
      if (err.response && err.response.status === 401) {
        setError('Invalid email or password');
      } else {
        setError('Could not connect to server');
      }
    }
  };

  return (
    <div className="split-screen-container">
      <div className="branding-section">
        <div className="pattern-overlay" />
        <div className="branding-content">
          <h1>Bakery Shop</h1>
          <p>Management System</p>
        </div>
      </div>

      <div className="form-section">
        <div className="login-card">
          <div className="card-header">
            <h3>Welcome Back</h3>
            <p>Sign in to your account</p>
          </div>

          <form onSubmit={handleLogin}>
            {error && (
              <div style={{ color: '#dc3545', marginBottom: '16px', textAlign: 'center', fontSize: '14px' }}>
                {error}
              </div>
            )}

            <div className="input-group">
              <i className="fas fa-envelope input-icon" />
              <input
                type="email"
                className="form-control"
                placeholder="Email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <i className="fas fa-lock input-icon" />
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-login">Sign In</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
