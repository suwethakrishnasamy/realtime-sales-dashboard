import { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import RevenueCard from './RevenueCard';
import MonthlySales from './MonthlySales';
import TopCustomers from './TopCustomers';
import MonthlyRevenueChart from './MonthlyRevenueChart';
import ProductsPieChart from './ProductsPieChart';

const Dashboard = ({ user, token, onLogout }) => {
  const [revenue, setRevenue] = useState({ totalRevenue: 0, totalOrders: 0 });
  const [monthlySales, setMonthlySales] = useState([]);
  const [topCustomers, setTopCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Axios config with auth header
  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  // Fetch all analytics data
  const fetchAnalytics = async () => {
    try {
      const [revenueRes, monthlyRes, customersRes, ordersRes] = await Promise.all([
        axios.get('http://localhost:3000/analytics/revenue', axiosConfig),
        axios.get('http://localhost:3000/analytics/monthly-sales', axiosConfig),
        axios.get('http://localhost:3000/analytics/top-customers', axiosConfig),
        axios.get('http://localhost:3000/orders', axiosConfig)
      ]);

      setRevenue(revenueRes.data.data);
      setMonthlySales(monthlyRes.data.data);
      setTopCustomers(customersRes.data.data);
      setOrders(ordersRes.data.orders);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      if (error.response?.status === 401) {
        alert('Session expired. Please login again.');
        onLogout();
      }
    }
  };

  useEffect(() => {
    fetchAnalytics();

    // Setup Socket.IO for real-time updates
    const socket = io('http://localhost:3000');

    socket.on('connect', () => {
      console.log('✅ Connected to real-time updates');
    });

    socket.on('newOrder', (order) => {
      console.log('🔔 New order received:', order);
      // Refresh all analytics when new order comes in
      fetchAnalytics();
    });

    socket.on('disconnect', () => {
      console.log('❌ Disconnected from server');
    });

    // Cleanup on unmount
    return () => {
      socket.disconnect();
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    onLogout();
  };

  if (loading) {
    return <div className="loading">✨ Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>SHOPSPHERE</h1>
        <div className="user-info">
          <span>Welcome, {user.username}!</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        <RevenueCard 
          revenue={revenue.totalRevenue} 
          orders={revenue.totalOrders} 
        />
      </div>

      <div className="dashboard-grid">
        <MonthlyRevenueChart data={monthlySales} />
      </div>

      <div className="dashboard-grid">
        <ProductsPieChart orders={orders} />
      </div>

      <div className="dashboard-grid">
        <MonthlySales data={monthlySales} />
        <TopCustomers customers={topCustomers} />
      </div>
    </div>
  );
};

export default Dashboard;