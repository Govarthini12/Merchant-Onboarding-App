import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const MerchantLogin = () => {
	const navigate = useNavigate();
	const { login } = useApp();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');

	const handleSubmit = (e) => {
		e.preventDefault();
		if (email === 'merchant@demo.com' && password === 'merchant123') {
			login('merchant', 'Demo Corp', email);
			alert('✅ Login successful! Redirecting to merchant dashboard...');
			navigate('/merchant-dashboard');
		} else {
			alert('Invalid credentials. Use demo: merchant@demo.com / merchant123');
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center p-6">
			<div className="w-full max-w-md glass p-8 rounded-2xl">
				<h2 className="text-2xl font-bold mb-4">Merchant Portal</h2>
				<p className="text-sm text-gray-400 mb-6">Login to access your payment dashboard</p>

				<form onSubmit={handleSubmit}>
					<div className="form-group mb-4">
						<label className="block text-sm mb-2">Email</label>
						<input
							type="email"
							id="merchantEmail"
							required
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder="merchant@business.com"
							className="w-full p-3 bg-dark-200 border border-gray-700 rounded-lg text-white"
						/>
					</div>

					<div className="form-group mb-4">
						<label className="block text-sm mb-2">Password</label>
						<input
							type="password"
							id="merchantPassword"
							required
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="••••••••"
							className="w-full p-3 bg-dark-200 border border-gray-700 rounded-lg text-white"
						/>
					</div>

					<button type="submit" className="btn btn-primary w-full py-3 rounded-lg">
						Login to Dashboard
					</button>
				</form>

				<div className="text-center mt-5 text-sm text-gray-400">
					<strong>Demo Credentials:</strong>
					<div>merchant@demo.com / merchant123</div>
					<div className="mt-3">
						<a onClick={() => navigate('/onboarding')} style={{ color: 'var(--accent)', cursor: 'pointer' }}>
							New merchant? Apply here
						</a>
					</div>
				</div>
			</div>
		</div>
	);
};

export default MerchantLogin;
