import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../assets/style.css';

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const isAdmin = user && (user.role?.toLowerCase() === 'admin' || user.role?.toLowerCase() === 'manager');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = (searchTerm = '') => {
    const url = searchTerm
      ? `${process.env.REACT_APP_API_URL}/products/search?search=${encodeURIComponent(searchTerm)}`
      : `${process.env.REACT_APP_API_URL}/products`;
    axios.get(url)
      .then(response => setProducts(response.data))
      .catch(error => console.error('Error fetching products:', error));
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    fetchProducts(value);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/products`, { params: { id } });
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
      const message = err.response?.data?.Message || 'Failed to delete the product.';
      alert(message);
    }
  };

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Products</h1>
          <p>{isAdmin ? 'Manage bakery products and items' : 'View our delicious bakery products'}</p>
        </div>
        {isAdmin && <Link to="/products/create" className="btn btn-primary">+ Add Product</Link>}
      </div>

      <div style={{ marginBottom: '16px' }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search products by name, category, or price..."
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
              <th>Category</th>
              <th>Price</th>
              {isAdmin && <th style={{ textAlign: 'center' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? products.map(product => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>${parseFloat(product.price || 0).toFixed(2)}</td>
                {isAdmin && (
                  <td className="actions-cell">
                    <Link to={`/products/edit/${product.id}`} className="btn-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </Link>
                    <button className="btn-icon" onClick={() => handleDelete(product.id)}>
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </td>
                )}
              </tr>
            )) : (
              <tr><td colSpan={isAdmin ? "5" : "4"} style={{ textAlign: 'center', padding: '20px' }}>No products found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;
