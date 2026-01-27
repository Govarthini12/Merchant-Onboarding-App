import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Zap, 
  FileText, 
  Shield, 
  TrendingUp, 
  Users,
  BarChart3,
  ArrowRight,
  Lock,
  Sun,
  Moon,
  Menu,
  X,
  Clock,
  Globe
} from 'lucide-react';

const WelcomeScreen = () => {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setCurrentTime(timeString);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  // Navigation handlers - using navigate from React Router
  const handleHome = () => {
    navigate('/');
  };

  const handlePricing = () => {
    navigate('/pricing');
  };

  const handleAboutUs = () => {
    navigate('/about');
  };

  const handleMerchantDashboard = () => {
    navigate('/merchant-login');
  };

  const handlePSPAdmin = () => {
    navigate('/psp-login');
  };

  const handleOnboarding = () => {
    navigate('/onboarding');
  };

  const stats = [
    { value: "99.9%", label: "Platform Uptime", icon: Shield },
    { value: "2M+", label: "Transactions Daily", icon: TrendingUp },
    { value: "50K+", label: "Merchant Partners", icon: Users },
    { value: "₹5000Cr+", label: "Annual Volume", icon: BarChart3 },
  ];

  return (
    <div
      className={`relative min-h-screen w-full overflow-hidden transition-colors duration-300 ${
        darkMode
          ? 'dark bg-gray-900 text-white'
          : 'bg-gradient-to-b from-gray-50 to-white text-gray-900'
      }`}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div
          className={`absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl opacity-30 animate-blob ${
            darkMode ? 'bg-blue-900' : 'bg-blue-100'
          }`}
        ></div>
        <div
          className={`absolute top-40 -left-20 w-80 h-80 rounded-full blur-3xl opacity-30 animate-blob animation-delay-2000 ${
            darkMode ? 'bg-purple-900' : 'bg-purple-100'
          }`}
        ></div>
      </div>

      <div className="relative w-full h-full flex flex-col py-6 overflow-y-auto">
        {/* Top Bar with Time & Theme */}
        <div className="w-full px-4 sm:px-6 lg:px-8 mb-4">
          <div className="flex justify-between items-center p-3 rounded-xl bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/50">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">{currentTime}</span>
              </div>
            </div>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Navigation Bar */}
        <nav className="w-full px-4 sm:px-6 lg:px-8 flex justify-between items-center mb-12">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-400 rounded-xl flex items-center justify-center">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-3xl font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                TRUNOVA
              </span>
              <div className="text-xs text-gray-500 dark:text-gray-400">Payment Solutions</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              <button 
                onClick={handleHome}
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
                style={{ cursor: 'pointer' }}
              >
                Home
              </button>
              <button 
                onClick={handlePricing}
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
                style={{ cursor: 'pointer' }}
              >
                Pricing
              </button>
              <button 
                onClick={handleAboutUs}
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
                style={{ cursor: 'pointer' }}
              >
                About Us
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-28 z-50 bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800 shadow-lg rounded-b-xl">
            <div className="p-6 space-y-4">
              <button 
                onClick={() => { handleHome(); setMobileMenuOpen(false); }}
                className="block w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                style={{ cursor: 'pointer' }}
              >
                Home
              </button>
              <button 
                onClick={() => { handlePricing(); setMobileMenuOpen(false); }}
                className="block w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                style={{ cursor: 'pointer' }}
              >
                Pricing
              </button>
              <button 
                onClick={() => { handleAboutUs(); setMobileMenuOpen(false); }}
                className="block w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                style={{ cursor: 'pointer' }}
              >
                About Us
              </button>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="w-full px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center">
          <div className="text-center mb-16 pt-4">
            {/* Trust Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 mb-8">
              <Lock className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2" />
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Trusted by 50,000+ businesses worldwide
              </span>
            </div>
            
            {/* Main Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight" style={{
              background: 'linear-gradient(135deg, #2563EB 0%, #0D9488 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontFamily: 'Syne, sans-serif',
              letterSpacing: '-0.02em'
            }}>
              Unified Payment
              <br />
              Infrastructure Platform
            </h1>
            
            {/* Description */}
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
              Enterprise-grade payment processing with automated KYC verification, 
              seamless gateway integration, and real-time analytics for businesses of all sizes.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
              {stats.map((stat, index) => (
                <div key={index} className={`p-6 rounded-xl border ${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'} shadow-sm`}>
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/30 mx-auto mb-4">
                    <stat.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="text-3xl font-bold text-center mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 text-center">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Action Cards Grid */}
            <div className="grid md:grid-cols-3 gap-8">
              {/* Merchant Dashboard Card */}
              <div 
                className="relative group"
                onMouseEnter={() => setHoveredCard('merchant')}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                <div className={`relative rounded-2xl p-8 text-left transition-all duration-300 ${darkMode ? 'bg-gray-800/70 border border-gray-700' : 'bg-white border border-gray-200'} ${hoveredCard === 'merchant' ? 'scale-105 shadow-2xl' : 'shadow-lg'}`}>
                  <div className="flex flex-col h-full">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Building2 className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Merchant Dashboard</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow">
                      Complete control over your payment operations with real-time monitoring, 
                      settlement tracking, and comprehensive analytics.
                    </p>
                    <button
                      onClick={handleMerchantDashboard}
                      className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
                    >
                      <span>Access Dashboard</span>
                      <ArrowRight className={`w-4 h-4 transform transition-transform ${hoveredCard === 'merchant' ? 'translate-x-1' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Admin Console Card */}
              <div 
                className="relative group"
                onMouseEnter={() => setHoveredCard('admin')}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                <div className={`relative rounded-2xl p-8 text-left transition-all duration-300 ${darkMode ? 'bg-gray-800/70 border border-gray-700' : 'bg-white border border-gray-200'} ${hoveredCard === 'admin' ? 'scale-105 shadow-2xl' : 'shadow-lg'}`}>
                  <div className="flex flex-col h-full">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Zap className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Admin Console</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow">
                      Advanced tools for merchant underwriting, risk management, KYC approvals, 
                      and platform oversight with detailed audit trails.
                    </p>
                    <button
                      onClick={handlePSPAdmin}
                      className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
                    >
                      <span>Admin Access</span>
                      <ArrowRight className={`w-4 h-4 transform transition-transform ${hoveredCard === 'admin' ? 'translate-x-1' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* New Merchant Onboarding Card */}
              <div 
                className="relative group"
                onMouseEnter={() => setHoveredCard('onboarding')}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                <div className={`relative rounded-2xl p-8 text-left transition-all duration-300 ${darkMode ? 'bg-gray-800/70 border border-gray-700' : 'bg-white border border-gray-200'} ${hoveredCard === 'onboarding' ? 'scale-105 shadow-2xl' : 'shadow-lg'}`}>
                  <div className="flex flex-col h-full">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-teal-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <FileText className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">New Merchant Onboarding</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow">
                      Start accepting payments in minutes with our automated onboarding, 
                      instant KYC verification.
                    </p>
                    <button
                      onClick={handleOnboarding}
                      className="w-full py-3 bg-gradient-to-r from-green-500 to-teal-600 text-white font-semibold rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
                    >
                      <span>Get Started</span>
                      <ArrowRight className={`w-4 h-4 transform transition-transform ${hoveredCard === 'onboarding' ? 'translate-x-1' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="pt-12 border-t border-gray-200 dark:border-gray-800">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-400 rounded-lg flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-bold">Trunova</span>
              </div>
              <div className="text-gray-500 dark:text-gray-400 text-sm">
                © {new Date().getFullYear()} Trunova Technologies. All rights reserved.
              </div>
            </div>
          </footer>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default WelcomeScreen;