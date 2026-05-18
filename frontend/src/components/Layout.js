import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import '../assets/style.css';

function Layout() {
  const navigate = useNavigate();
  
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const isAdmin = user && (user.role?.toLowerCase() === 'admin' || user.role?.toLowerCase() === 'manager');

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>
            <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Bakery Shop
          </h2>
          <p>{isAdmin ? 'Management' : 'Customer'}</p>
        </div>

        <nav className="sidebar-nav">
          {isAdmin ? (
            <>
              <Link to="/" className="nav-item"> Admin Dashboard</Link>
              <Link to="/users" className="nav-item">Users</Link>
              <Link to="/products" className="nav-item">Products</Link>
              <Link to="/orders" className="nav-item">Orders</Link>
              <Link to="/reviews" className="nav-item">Reviews</Link>
              <Link to="/payments" className="nav-item">Payments</Link>
              <Link to="/delivery" className="nav-item">Delivery</Link>
            </>
          ) : (
            <>
              <Link to="/products" className="nav-item">Products Menu</Link>
              <Link to="/orders" className="nav-item">My Orders</Link>
              <Link to="/reviews" className="nav-item">Reviews</Link>
              <Link to="/payments" className="nav-item">My Payments</Link>
              <Link to="/delivery" className="nav-item">My Delivery</Link>
            </>
          )}
        </nav>

        <div style={{ padding: '10px', marginTop: 'auto' }}>
          <button onClick={handleLogout} className="nav-item" style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', color: '#f87171', textAlign: 'left' }}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-bar">
          <div className="top-bar-title">
            <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth={2}>
              <rect x={3} y={3} width={7} height={7} /><rect x={14} y={3} width={7} height={7} />
              <rect x={3} y={14} width={7} height={7} /><rect x={14} y={14} width={7} height={7} />
            </svg>
            <h2>Bakery Shop Management System</h2>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
