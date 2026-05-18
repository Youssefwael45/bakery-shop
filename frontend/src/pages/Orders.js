import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [search, setSearch] = useState('');

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const isAdmin = user && (user.role?.toLowerCase() === 'admin' || user.role?.toLowerCase() === 'manager');

  useEffect(() => {
    fetchOrders();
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

  const fetchOrders = (searchTerm = '') => {
    const url = searchTerm
      ? `${process.env.REACT_APP_API_URL}/orders/search?search=${encodeURIComponent(searchTerm)}`
      : `${process.env.REACT_APP_API_URL}/orders`;
    axios.get(url)
      .then(response => setOrders(response.data))
      .catch(error => console.error('Error fetching orders:', error));
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    fetchOrders(value);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this order?')) return;
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/orders`, { params: { id } });
      setOrders(orders.filter(o => o.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Failed to delete the order.');
    }
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'badge badge-success';
      case 'pending': return 'badge badge-warning';
      case 'cancelled': return 'badge badge-danger';
      case 'preparing': return 'badge badge-secondary';
      default: return 'badge badge-info';
    }
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Orders</h1>
          <p>{isAdmin ? 'Manage customer orders' : 'Your order history'}</p>
        </div>
        {isAdmin ? (
          <Link to="/orders/create" className="btn btn-primary">+ Add Order</Link>
        ) : (
          <Link to="/orders/create" className="btn btn-primary">+ Place Order</Link>
        )}
      </div>

      <div style={{ marginBottom: '16px' }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search orders by status, amount, or customer..."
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
              <th>Status</th>
              <th>Total Amount</th>
              <th>Customer</th>
              <th>Products</th>
              {isAdmin && <th style={{ textAlign: 'center' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {(() => {
              const displayedOrders = isAdmin
                ? orders
                : orders.filter(o => String(o.users_id) === String(user?.id));

              return displayedOrders.length > 0 ? displayedOrders.map(order => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.date ? new Date(order.date).toLocaleDateString() : '-'}</td>
                  <td><span className={getStatusClass(order.status)}>{order.status}</span></td>
                  <td>${parseFloat(order.total_amount || 0).toFixed(2)}</td>
                  <td>{getUserName(order.users_id)}</td>
                  <td>{order.product_name || '-'}</td>
                  {isAdmin && (
                    <td className="actions-cell">
                      <Link to={`/orders/edit/${order.id}`} className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                      </Link>
                      <button className="btn-icon" onClick={() => handleDelete(order.id)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </td>
                  )}
                </tr>
              )) : (
                <tr><td colSpan={isAdmin ? "7" : "6"} style={{ textAlign: 'center', padding: '20px' }}>No orders found</td></tr>
              );
            })()}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
