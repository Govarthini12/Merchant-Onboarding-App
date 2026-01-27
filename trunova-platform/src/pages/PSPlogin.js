import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const PSPLogin = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'admin@trunova.com' && password === 'admin123') {
      login('psp', 'Trunova', email);
      alert('✅ PSP Admin Login Successful! Redirecting to PSP dashboard...');
      navigate('/psp-dashboard');
    } else {
      alert('Invalid credentials. Use demo: admin@trunova.com / admin123');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md glass p-8 rounded-2xl">
        <h2 className="text-2xl font-bold mb-4">PSP Admin Login</h2>
        <p className="text-sm text-gray-400 mb-6">Trunova verification dashboard</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-4">
            <label className="block text-sm mb-2">Admin Email</label>
            <input
              type="email"
              id="pspEmail"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@trunova.com"
              className="w-full p-3 bg-dark-200 border border-gray-700 rounded-lg text-white"
            />
          </div>

          <div className="form-group mb-4">
            <label className="block text-sm mb-2">Password</label>
            <input
              type="password"
              id="pspPassword"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-3 bg-dark-200 border border-gray-700 rounded-lg text-white"
            />
          </div>

          <button type="submit" className="btn btn-primary w-full py-3 rounded-lg">
            Access PSP Dashboard
          </button>
        </form>

        <div className="text-center mt-5 text-sm text-gray-400">
          <strong>Demo Credentials:</strong>
          <div>admin@trunova.com / admin123</div>
        </div>
      </div>
    </div>
  );
};

export default PSPLogin;