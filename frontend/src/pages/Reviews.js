import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [search, setSearch] = useState('');

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const isAdmin = user && (user.role?.toLowerCase() === 'admin' || user.role?.toLowerCase() === 'manager');

  useEffect(() => {
    fetchReviews();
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

  const fetchReviews = (searchTerm = '') => {
    const url = searchTerm 
      ? `${process.env.REACT_APP_API_URL}/reviews/search?search=${encodeURIComponent(searchTerm)}`
      : `${process.env.REACT_APP_API_URL}/reviews`;
    axios.get(url)
      .then(response => setReviews(response.data))
      .catch(error => console.error('Error fetching reviews:', error));
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    fetchReviews(value);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/reviews`, { params: { id } });
      setReviews(reviews.filter(r => r.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Failed to delete the review.');
    }
  };

  const getRateClass = (rate) => {
    if (rate >= 4) return 'badge badge-success';
    if (rate >= 3) return 'badge badge-warning';
    return 'badge badge-danger';
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Reviews</h1>
          <p>{isAdmin ? 'Manage customer reviews and ratings' : 'Read and share your reviews'}</p>
        </div>
        <Link to="/reviews/create" className="btn btn-primary">+ Add Review</Link>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search reviews by rating, text, or user ID..."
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
              <th>Rating</th>
              <th>Review Text</th>
              <th>Customer</th>
              <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.length > 0 ? reviews.map(review => {
              const canManage = isAdmin || (user && String(review.user_id) === String(user.id));
              return (
                <tr key={review.id}>
                  <td>{review.id}</td>
                  <td><span className={getRateClass(review.rate)}>{review.rate} / 5</span></td>
                  <td style={{ maxWidth: '300px' }}>{review.text}</td>
                  <td>{getUserName(review.user_id)}</td>
                  <td className="actions-cell">
                    {canManage ? (
                      <>
                        <Link to={`/reviews/edit/${review.id}`} className="btn-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                          </svg>
                        </Link>
                        <button className="btn-icon" onClick={() => handleDelete(review.id)}>
                          <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                          </svg>
                        </button>
                      </>
                    ) : (
                      <span style={{ color: '#9ca3af', fontSize: '12px' }}>Read-only</span>
                    )}
                  </td>
                </tr>
              );
            }) : (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>No reviews found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Reviews;
