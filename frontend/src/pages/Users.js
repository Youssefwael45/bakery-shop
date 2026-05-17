import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = (searchTerm = '') => {
    const url = searchTerm
      ? `${process.env.REACT_APP_API_URL}/users/search?search=${encodeURIComponent(searchTerm)}`
      : `${process.env.REACT_APP_API_URL}/users`;
    axios.get(url)
      .then(response => setUsers(response.data))
      .catch(error => console.error('Error fetching users:', error));
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    fetchUsers(value);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/users`, { params: { id } });
      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Failed to delete the user.');
    }
  };

  const getRoleClass = (role) => {
    switch (role?.toLowerCase()) {
      case 'admin': return 'badge badge-danger';
      case 'manager': return 'badge badge-warning';
      default: return 'badge badge-secondary';
    }
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Users</h1>
          <p>Manage bakery system users</p>
        </div>
        <Link to="/users/create" className="btn btn-primary">+ Add User</Link>
      </div>


      <div style={{ marginBottom: '16px' }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search users by name, email, role, phone, or address..."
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
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Phone</th>
              <th>Address</th>
              <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td><span className={getRoleClass(user.role)}>{user.role}</span></td>
                <td>{user.Phone_number}</td>
                <td>{user.Address}</td>
                <td className="actions-cell">
                  <Link to={`/users/edit/${user.id}`} className="btn-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                  </Link>

                  <button className="btn-icon" onClick={() => handleDelete(user.id)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>No users found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
