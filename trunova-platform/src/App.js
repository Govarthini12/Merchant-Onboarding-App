import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Welcome from './pages/WelcomeScreen';
import PricingPage from './pages/PricingPage';
import AboutUsPage from './pages/AboutUsPage';
import PSPLogin from './pages/PSPlogin';
import MerchantLogin from './pages/MerchantLogin';
import MerchantOnboarding from './pages/MerchantOnboarding';
import MerchantDashboard from './pages/MerchantDashboard';
import PSPDashboard from './pages/PSPDashboard';
import PaymentGateway from './pages/PaymentGateway';
import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="bg-pattern"></div>
        <div className="container">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/home" element={<Welcome />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/apply-now" element={<MerchantOnboarding />} />
            <Route path="/merchant-login" element={<MerchantLogin />} />
            <Route path="/psp-login" element={<PSPLogin />} />
            <Route path="/onboarding" element={<MerchantOnboarding />} />
            <Route path="/merchant-dashboard" element={<MerchantDashboard />} />
            <Route path="/psp-dashboard" element={<PSPDashboard />} />
            <Route path="/payment-gateway" element={<PaymentGateway />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;