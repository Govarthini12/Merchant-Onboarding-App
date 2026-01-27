import React from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    alert('Logged out successfully');
  };

  // Navigation handlers
  const handleHome = () => navigate('/');
  const handlePricing = () => navigate('/pricing');
  const handleAbout = () => navigate('/about');
  const handleMerchantDashboard = () => navigate('/merchant-dashboard');
  const handlePayment = () => navigate('/payment-gateway');
  const handlePSPDashboard = () => navigate('/psp-dashboard');

  return (
    <header>
      <div
        className="logo"
        onClick={handleHome}
        style={{ cursor: 'pointer' }}
      >
        TRUNOVA
      </div>

      <nav className="nav-links">
        {!currentUser ? (
          <>
            <button onClick={handleHome} className="nav-btn">
              Home
            </button>
            <button onClick={handlePricing} className="nav-btn">
              Pricing
            </button>
            <button onClick={handleAbout} className="nav-btn">
              About Us
            </button>
          </>
        ) : currentUser.type === 'merchant' ? (
          <>
            <button onClick={handleMerchantDashboard} className="nav-btn">
              Dashboard
            </button>
            <button onClick={handlePayment} className="nav-btn">
              Process Payment
            </button>

            <div className="user-badge">
              <div className="role">Merchant</div>
              <span>{currentUser.name}</span>
            </div>

            <button
              className="btn btn-secondary btn-small"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button onClick={handlePSPDashboard} className="nav-btn">
              Dashboard
            </button>

            <div className="user-badge">
              <div className="role">PSP Admin</div>
              <span>{currentUser.name}</span>
            </div>

            <button
              className="btn btn-secondary btn-small"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
