import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Payments() {
  const [payments, setPayments] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [search, setSearch] = useState('');

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const isAdmin = user && (user.role?.toLowerCase() === 'admin' || user.role?.toLowerCase() === 'manager');

  useEffect(() => {
    fetchPayments();
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios.get(`${process.env.REACT_APP_API_URL}/users`)
      .then(response => setUsersList(response.data))
      .catch(error => console.error('Error fetching users:', error));
  };

  const getUserName = (id) => {
    const foundUser = usersList.find(u => String(u.id) === String(id));
    return foundUser ? (foundUser.name || foundUser.email) : id;
  };

  const fetchPayments = (searchTerm = '') => {
    const url = searchTerm 
      ? `${process.env.REACT_APP_API_URL}/payments/search?search=${encodeURIComponent(searchTerm)}`
      : `${process.env.REACT_APP_API_URL}/payments`;
    axios.get(url)
      .then(response => setPayments(response.data))
      .catch(error => console.error('Error fetching payments:', error));
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    fetchPayments(value);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this payment?')) return;
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/payments`, { params: { id } });
      setPayments(payments.filter(p => p.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Failed to delete the payment.');
    }
  };

  const getMethodClass = (method) => {
    switch (method?.toLowerCase()) {
      case 'cash': return 'badge badge-success';
      case 'card': return 'badge badge-info';
      case 'online': return 'badge badge-secondary';
      default: return 'badge badge-secondary';
    }
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Payments</h1>
          <p>{isAdmin ? 'Manage payment transactions' : 'Your payment history'}</p>
        </div>
        {isAdmin && <Link to="/payments/create" className="btn btn-primary">+ Add Payment</Link>}
      </div>

      <div style={{ marginBottom: '16px' }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search payments by method, amount, or customer..."
          value={search}
          onChange={handleSearchChange}
          style={{ maxWidth: '400px' }}
        />
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Method</th>
              <th>Amount</th>
              <th>Customer</th>
              <th>Order ID</th>
              {isAdmin && <th style={{ textAlign: 'center' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {(() => {
              const displayedPayments = isAdmin
                ? payments
                : payments.filter(p => String(p.user_id) === String(user?.id));

              return displayedPayments.length > 0 ? displayedPayments.map(payment => (
                <tr key={payment.id}>
                  <td>{payment.id}</td>
                  <td>{payment.payment_date ? new Date(payment.payment_date).toLocaleDateString() : '-'}</td>
                  <td><span className={getMethodClass(payment.payment_method)}>{payment.payment_method}</span></td>
                  <td>${parseFloat(payment.amount || 0).toFixed(2)}</td>
                  <td>{getUserName(payment.user_id)}</td>
                  <td>{payment.orders_id}</td>
                  {isAdmin && (
                    <td className="actions-cell">
                      <Link to={`/payments/edit/${payment.id}`} className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                        </svg>
                      </Link>
                      <button className="btn-icon" onClick={() => handleDelete(payment.id)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                      </button>
                    </td>
                  )}
                </tr>
              )) : (
                <tr><td colSpan={isAdmin ? "7" : "6"} style={{ textAlign: 'center', padding: '20px' }}>No payments found</td></tr>
              );
            })()}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Payments;
