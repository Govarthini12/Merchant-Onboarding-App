import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProcessingModal from '../components/ProcessingModal';

const PaymentGateway = () => {
  const [amount, setAmount] = useState(2500);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const navigate = useNavigate();
  const { currentUser, addTransaction } = useApp();

  const selectPaymentMethod = (method) => {
    setSelectedMethod(method);
  };

  const selectWallet = (wallet) => {
    alert(`Redirecting to ${wallet} wallet...`);
  };

  const processPayment = () => {
    if (!selectedMethod) {
      alert('⚠️ Please select a payment method');
      return;
    }

    setIsProcessing(true);
  };

  const handlePaymentComplete = () => {
    const txnId = addTransaction({
      amount: amount,
      customer: 'test@customer.com',
      method: selectedMethod,
      status: 'success'
    });

    setIsProcessing(false);

    alert(`✅ Payment Successful!\n\n━━━━━━━━━━━━━━━━━━━━━━\nTransaction ID: ${txnId}\nAmount: ₹${amount}\nMethod: ${selectedMethod.toUpperCase()}\nStatus: SUCCESS\n━━━━━━━━━━━━━━━━━━━━━━\n\n📊 Flow Breakdown:\n\n1. Customer → Payment Initiated\n2. Trunova PSP → Request Received\n3. Issuing Bank → Authorization\n4. Card Network → Processing\n5. Settlement → Merchant Account\n\n💰 Funds will be settled to merchant account within T+1 business days.\n\n🔐 Transaction processed securely by Trunova PSP.`);

    // Reset form
    setSelectedMethod(null);
    setCardDetails({ number: '', expiry: '', cvv: '', name: '' });
    setUpiId('');
    setSelectedBank('');

    if (currentUser?.type === 'merchant') {
      navigate('/merchant-dashboard');
    }
  };

  const goBack = () => {
    if (currentUser?.type === 'merchant') {
      navigate('/merchant-dashboard');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="section">
      <div className="payment-container">
        <div className="card-header">
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: '32px' }}>Payment Gateway</h2>
          <button className="btn btn-secondary" onClick={goBack}>
            ← Back
          </button>
        </div>

        <div className="alert alert-info">
          <strong>Demo Mode:</strong> This is a simulated payment interface. Real payment integration would connect to actual payment gateways.
        </div>

        <div className="merchant-info">
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '5px' }}>
              MERCHANT
            </div>
            <div style={{ fontSize: '18px', fontWeight: '700' }}>
              {currentUser?.name || 'Demo Corp'}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '5px' }}>
              POWERED BY
            </div>
            <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--accent)' }}>
              TRUNOVA PSP
            </div>
          </div>
        </div>

        <div className="payment-amount-display">
          <div className="amount-label">AMOUNT TO PAY</div>
          <div className="amount-value">
            ₹
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
              min="1"
            />
          </div>
        </div>

        <h4 style={{ marginBottom: '20px', textAlign: 'center', color: 'var(--text-dim)' }}>
          Select Payment Method
        </h4>

        <div className="payment-methods">
          <div
            className={`payment-method ${selectedMethod === 'card' ? 'selected' : ''}`}
            onClick={() => selectPaymentMethod('card')}
          >
            <div className="payment-method-icon">💳</div>
            <div style={{ fontSize: '14px', fontWeight: '700' }}>Debit/Credit Card</div>
          </div>
          <div
            className={`payment-method ${selectedMethod === 'upi' ? 'selected' : ''}`}
            onClick={() => selectPaymentMethod('upi')}
          >
            <div className="payment-method-icon">📱</div>
            <div style={{ fontSize: '14px', fontWeight: '700' }}>UPI</div>
          </div>
          <div
            className={`payment-method ${selectedMethod === 'netbanking' ? 'selected' : ''}`}
            onClick={() => selectPaymentMethod('netbanking')}
          >
            <div className="payment-method-icon">🏦</div>
            <div style={{ fontSize: '14px', fontWeight: '700' }}>Net Banking</div>
          </div>
          <div
            className={`payment-method ${selectedMethod === 'wallet' ? 'selected' : ''}`}
            onClick={() => selectPaymentMethod('wallet')}
          >
            <div className="payment-method-icon">👛</div>
            <div style={{ fontSize: '14px', fontWeight: '700' }}>Wallet</div>
          </div>
        </div>

        {/* Card Details */}
        <div className={`payment-details ${selectedMethod === 'card' ? 'active' : ''}`}>
          <h4 style={{ marginBottom: '20px' }}>Card Details</h4>
          <div className="form-group">
            <label>Card Number</label>
            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              maxLength="19"
              value={cardDetails.number}
              onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
            />
          </div>
          <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div className="form-group">
              <label>Expiry (MM/YY)</label>
              <input
                type="text"
                placeholder="12/25"
                maxLength="5"
                value={cardDetails.expiry}
                onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>CVV</label>
              <input
                type="text"
                placeholder="123"
                maxLength="3"
                value={cardDetails.cvv}
                onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Cardholder Name</label>
            <input
              type="text"
              placeholder="JOHN DOE"
              value={cardDetails.name}
              onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
            />
          </div>
        </div>

        {/* UPI Details */}
        <div className={`payment-details ${selectedMethod === 'upi' ? 'active' : ''}`}>
          <h4 style={{ marginBottom: '20px' }}>UPI Payment</h4>
          <div className="form-group">
            <label>UPI ID</label>
            <input
              type="text"
              placeholder="yourname@upi"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
            />
          </div>
          <div style={{
            textAlign: 'center',
            padding: '40px',
            background: 'var(--secondary)',
            borderRadius: '12px',
            marginTop: '20px'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '15px' }}>📱</div>
            <p style={{ color: 'var(--text-dim)' }}>Or scan QR code with any UPI app</p>
          </div>
        </div>

        {/* Net Banking Details */}
        <div className={`payment-details ${selectedMethod === 'netbanking' ? 'active' : ''}`}>
          <h4 style={{ marginBottom: '20px' }}>Select Your Bank</h4>
          <div className="form-group">
            <select value={selectedBank} onChange={(e) => setSelectedBank(e.target.value)}>
              <option value="">Choose your bank</option>
              <option value="hdfc">HDFC Bank</option>
              <option value="icici">ICICI Bank</option>
              <option value="sbi">State Bank of India</option>
              <option value="axis">Axis Bank</option>
              <option value="kotak">Kotak Mahindra Bank</option>
            </select>
          </div>
        </div>

        {/* Wallet Details */}
        <div className={`payment-details ${selectedMethod === 'wallet' ? 'active' : ''}`}>
          <h4 style={{ marginBottom: '20px' }}>Select Wallet</h4>
          <div className="payment-methods" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))' }}>
            <div className="payment-method" style={{ padding: '20px' }} onClick={() => selectWallet('paytm')}>
              <div style={{ fontSize: '14px', fontWeight: '700' }}>Paytm</div>
            </div>
            <div className="payment-method" style={{ padding: '20px' }} onClick={() => selectWallet('phonepe')}>
              <div style={{ fontSize: '14px', fontWeight: '700' }}>PhonePe</div>
            </div>
            <div className="payment-method" style={{ padding: '20px' }} onClick={() => selectWallet('gpay')}>
              <div style={{ fontSize: '14px', fontWeight: '700' }}>Google Pay</div>
            </div>
          </div>
        </div>

        <button
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '30px', padding: '18px', fontSize: '16px' }}
          onClick={processPayment}
        >
          PAY ₹{amount.toLocaleString()}
        </button>
      </div>

      <ProcessingModal
        isOpen={isProcessing}
        onClose={() => setIsProcessing(false)}
        amount={amount}
        method={selectedMethod}
        onComplete={handlePaymentComplete}
      />
    </div>
  );
};

export default PaymentGateway;