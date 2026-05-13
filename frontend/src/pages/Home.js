import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../assets/style.css';

function Home() {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    reviews: 0,
    payments: 0,
    delivery: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, productsRes, ordersRes, reviewsRes, paymentsRes, deliveryRes] = await Promise.all([
          axios.get(`${process.env.REACT_APP_API_URL}/users`),
          axios.get(`${process.env.REACT_APP_API_URL}/products`),
          axios.get(`${process.env.REACT_APP_API_URL}/orders`),
          axios.get(`${process.env.REACT_APP_API_URL}/reviews`),
          axios.get(`${process.env.REACT_APP_API_URL}/payments`),
          axios.get(`${process.env.REACT_APP_API_URL}/delivery`),
        ]);
        setStats({
          users:    Array.isArray(usersRes.data)    ? usersRes.data.length    : 0,
          products: Array.isArray(productsRes.data) ? productsRes.data.length : 0,
          orders:   Array.isArray(ordersRes.data)   ? ordersRes.data.length   : 0,
          reviews:  Array.isArray(reviewsRes.data)  ? reviewsRes.data.length  : 0,
          payments: Array.isArray(paymentsRes.data) ? paymentsRes.data.length : 0,
          delivery: Array.isArray(deliveryRes.data) ? deliveryRes.data.length : 0,
        });
      } catch (err) {
        console.error('Error loading dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const StatCard = ({ title, count, color, icon }) => (
    <div className="card" style={{ display: 'flex', alignItems: 'center', padding: '20px' }}>
      <div style={{ background: `${color}20`, padding: '15px', borderRadius: '50%', marginRight: '15px', color: color }}>
        {icon}
      </div>
      <div>
        <h3 style={{ margin: 0, fontSize: '26px', fontWeight: 700 }}>{loading ? '-' : count}</h3>
        <span style={{ color: '#6b7280', fontSize: '14px' }}>{title}</span>
      </div>
    </div>
  );

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Bakery Shop â€” System Overview</p>
        </div>
        <div style={{ color: '#6b7280', fontSize: '14px' }}>{new Date().toLocaleDateString()}</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
        <StatCard title="Users" count={stats.users} color="#007bff"
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx={9} cy={7} r={4}/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
        />
        <StatCard title="Products" count={stats.products} color="#28a745"
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1={3} y1={6} x2={21} y2={6}/><path d="M16 10a4 4 0 0 1-8 0"/></svg>}
        />
        <StatCard title="Orders" count={stats.orders} color="#ffc107"
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x={9} y={3} width={6} height={4} rx={1} ry={1}/></svg>}
        />
        <StatCard title="Reviews" count={stats.reviews} color="#6f42c1"
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>}
        />
        <StatCard title="Payments" count={stats.payments} color="#20c997"
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><rect x={1} y={4} width={22} height={16} rx={2} ry={2}/><line x1={1} y1={10} x2={23} y2={10}/></svg>}
        />
        <StatCard title="Deliveries" count={stats.delivery} color="#dc3545"
          icon={<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><rect x={1} y={3} width={15} height={13} rx={1}/><path d="M16 8h4l3 7v3h-7V8z"/><circle cx={5.5} cy={18.5} r={2.5}/><circle cx={18.5} cy={18.5} r={2.5}/></svg>}
        />
      </div>
    </div>
  );
}

export default Home;
