import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ReviewModal from '../components/ReviewModal';

const PSPDashboard = () => {
  const navigate = useNavigate();
  const { currentUser, transactions, applications, updateApplicationStatus, logout } = useApp();
  const [filterStatus, setFilterStatus] = useState('all');
  const [reviewingApp, setReviewingApp] = useState(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    alert('Logged out successfully');
  };

  const refreshTransactions = () => {
    alert('Platform transactions refreshed ✓');
  };

  const reviewApplication = (appId) => {
    const app = applications.find(a => a.id === appId);
    setReviewingApp(app);
    setIsReviewModalOpen(true);
  };

  const viewApplication = (appId) => {
    alert(`Viewing approved application: ${appId}`);
  };

  const handleApprove = (appId, notes) => {
    updateApplicationStatus(appId, 'approved');
    setIsReviewModalOpen(false);
    alert('✅ Merchant Approved!\n\n━━━━━━━━━━━━━━━━━━━━━━\nSTATUS: ACTIVE\n━━━━━━━━━━━━━━━━━━━━━━\n\nActions completed:\n\n✓ All 5 documents verified as original\n✓ Complete MOF reviewed (8 sections)\n✓ KYC check passed\n✓ Risk assessment: LOW\n✓ Bank details validated\n✓ Account activated\n✓ API keys generated\n✓ Welcome email sent\n\nThe merchant can now:\n• Login to dashboard\n• Process payments\n• View transactions\n• Receive settlements\n\nSettlement schedule: T+1 business days');
  };

  const handleReject = (appId, reason) => {
    updateApplicationStatus(appId, 'rejected');
    setIsReviewModalOpen(false);
    alert(`❌ Application Rejected\n\nReason: ${reason}\n\n✉️ Rejection email sent to merchant with:\n• Rejection reason\n• Steps to rectify\n• Reapplication guidelines\n\nMerchant can reapply after addressing the issues.`);
  };

  const filteredApplications = filterStatus === 'all'
    ? applications
    : applications.filter(app => app.status === filterStatus);

  const pendingCount = applications.filter(app => app.status === 'pending').length;
  const activeCount = applications.filter(app => app.status === 'approved').length;

  return (
    <div className="section">
      <div className="card-header">
        <div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: '32px' }}>PSP Admin Dashboard</h2>
          <div className="user-badge" style={{ marginTop: '10px' }}>
            <div className="role">PSP Admin</div>
            <span>{currentUser?.name || 'Trunova'}</span>
          </div>
        </div>
        <button className="btn btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-label">Pending Applications</div>
          <div className="stat-value">{pendingCount}</div>
          <p style={{ fontSize: '11px', color: 'var(--warning)', marginTop: '5px' }}>
            Requires review
          </p>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Merchants</div>
          <div className="stat-value">{activeCount}</div>
          <div className="stat-change positive">+15 this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Platform Transactions</div>
          <div className="stat-value">{(transactions.length / 1000).toFixed(1)}K</div>
          <div className="stat-change positive">+18% this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Volume</div>
          <div className="stat-value">₹89M</div>
          <div className="stat-change positive">+22% this month</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Merchant Applications</h3>
          <select
            style={{
              background: 'var(--secondary)',
              border: '2px solid var(--border)',
              padding: '8px 16px',
              borderRadius: '6px',
              color: 'var(--text)',
              fontFamily: "'Space Mono', monospace",
              fontSize: '12px'
            }}
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
        <table>
          <thead>
            <tr>
              <th>Application ID</th>
              <th>Business Name</th>
              <th>Industry</th>
              <th>Submitted</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredApplications.map((app) => (
              <tr key={app.id}>
                <td>{app.id}</td>
                <td>{app.businessName}</td>
                <td>{app.industry}</td>
                <td>{app.submitted}</td>
                <td>
                  <span className={`status-badge ${app.status}`}>
                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                  </span>
                </td>
                <td>
                  {app.status === 'pending' ? (
                    <button
                      className="btn btn-primary btn-small"
                      onClick={() => reviewApplication(app.id)}
                    >
                      Review
                    </button>
                  ) : (
                    <button
                      className="btn btn-secondary btn-small"
                      onClick={() => viewApplication(app.id)}
                    >
                      View
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Platform Transactions</h3>
          <button className="btn btn-secondary btn-small" onClick={refreshTransactions}>
            🔄 Refresh
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Merchant</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {transactions.slice(0, 10).map((txn) => (
              <tr key={txn.id}>
                <td>{txn.id}</td>
                <td>{txn.merchant}</td>
                <td>₹{txn.amount.toLocaleString()}</td>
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

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        application={reviewingApp}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
};

export default PSPDashboard;