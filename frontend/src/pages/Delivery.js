import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Delivery() {
  const [deliveries, setDeliveries] = useState([]);
  const [search, setSearch] = useState('');
  const [userOrderIds, setUserOrderIds] = useState([]);

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const isAdmin = user && (user.role?.toLowerCase() === 'admin' || user.role?.toLowerCase() === 'manager');

  useEffect(() => {
    fetchDeliveries();
    if (!isAdmin && user?.id) {
      axios.get(`${process.env.REACT_APP_API_URL}/orders`)
        .then(response => {
          const myOrders = response.data.filter(o => String(o.users_id) === String(user.id));
          setUserOrderIds(myOrders.map(o => o.id));
        })
        .catch(error => console.error('Error fetching orders for delivery filter:', error));
    }
  }, []);

  const fetchDeliveries = (searchTerm = '') => {
    const url = searchTerm 
      ? `${process.env.REACT_APP_API_URL}/delivery/search?search=${encodeURIComponent(searchTerm)}`
      : `${process.env.REACT_APP_API_URL}/delivery`;
    axios.get(url)
      .then(response => setDeliveries(response.data))
      .catch(error => console.error('Error fetching deliveries:', error));
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    fetchDeliveries(value);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this delivery?')) return;
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/delivery`, { params: { id } });
      setDeliveries(deliveries.filter(d => d.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Failed to delete the delivery.');
    }
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'badge badge-success';
      case 'delivery is in progress': return 'badge badge-success';
      case 'prepared': return 'badge badge-secondary';
      case 'pending': return 'badge badge-warning';
      default: return 'badge badge-secondary';
    }
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Delivery</h1>
          <p>{isAdmin ? 'Track and manage deliveries' : 'Track your deliveries'}</p>
        </div>
        {isAdmin && <Link to="/delivery/create" className="btn btn-primary">+ Add Delivery</Link>}
      </div>

      <div style={{ marginBottom: '16px' }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search deliveries by address, status, or tracking number..."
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
              <th>Address</th>
              <th>Status</th>
              <th>Tracking #</th>
              <th>Est. Date</th>
              <th>Actual Date</th>
              <th>Order ID</th>
              {isAdmin && <th style={{ textAlign: 'center' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {(() => {
              const displayedDeliveries = isAdmin
                ? deliveries
                : deliveries.filter(d => userOrderIds.includes(d.orders_id));

              return displayedDeliveries.length > 0 ? displayedDeliveries.map(delivery => (
                <tr key={delivery.id}>
                  <td>{delivery.id}</td>
                  <td>{delivery.address}</td>
                  <td><span className={getStatusClass(delivery.status)}>{delivery.status}</span></td>
                  <td>{delivery.tracking_number}</td>
                  <td>{delivery.estimated_date ? new Date(delivery.estimated_date).toLocaleDateString() : '-'}</td>
                  <td>{delivery.actual_date ? new Date(delivery.actual_date).toLocaleDateString() : '-'}</td>
                  <td>{delivery.orders_id}</td>
                  {isAdmin && (
                    <td className="actions-cell">
                      <Link to={`/delivery/edit/${delivery.id}`} className="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                        </svg>
                      </Link>
                      <button className="btn-icon" onClick={() => handleDelete(delivery.id)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                      </button>
                    </td>
                  )}
                </tr>
              )) : (
                <tr><td colSpan={isAdmin ? "8" : "7"} style={{ textAlign: 'center', padding: '20px' }}>No deliveries found</td></tr>
              );
            })()}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Delivery;
