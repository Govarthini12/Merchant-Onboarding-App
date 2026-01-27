import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const MerchantDashboard = () => {
  const navigate = useNavigate();
  const { currentUser, transactions, logout } = useApp();

  const merchantTransactions = transactions.filter(t => t.merchant === currentUser?.name);

  const handleLogout = () => {
    logout();
    navigate('/');
    alert('Logged out successfully');
  };

  const refreshTransactions = () => {
    alert('Transactions refreshed ✓');
  };

  return (
    <div className="section">
      <div className="card-header">
        <div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: '32px' }}>Merchant Dashboard</h2>
          <div className="user-badge" style={{ marginTop: '10px' }}>
            <div className="role">Merchant</div>
            <span>{currentUser?.name || 'Demo Corp'}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button className="btn btn-primary" onClick={() => navigate('/payment-gateway')}>
            Process Payment
          </button>
          <button className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-label">Account Status</div>
          <div style={{ marginTop: '10px' }}>
            <span className="status-badge approved">Active</span>
          </div>
          <p style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '5px' }}>
            Verified merchant
          </p>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Transactions</div>
          <div className="stat-value">{merchantTransactions.length.toLocaleString()}</div>
          <div className="stat-change positive">+12.5% this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Volume</div>
          <div className="stat-value">₹3.2M</div>
          <div className="stat-change positive">+8.3% this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Success Rate</div>
          <div className="stat-value">98.2%</div>
          <div className="stat-change positive">Excellent</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Recent Transactions</h3>
          <button className="btn btn-secondary btn-small" onClick={refreshTransactions}>
            🔄 Refresh
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Amount</th>
              <th>Customer</th>
              <th>Method</th>
              <th>Status</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {merchantTransactions.slice(0, 10).map((txn) => (
              <tr key={txn.id}>
                <td>{txn.id}</td>
                <td>₹{txn.amount.toLocaleString()}</td>
                <td>{txn.customer}</td>
                <td>{txn.method}</td>
                <td>
                  <span className={`status-badge ${txn.status}`}>
                    {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                  </span>
                </td>
                <td>{txn.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MerchantDashboard;