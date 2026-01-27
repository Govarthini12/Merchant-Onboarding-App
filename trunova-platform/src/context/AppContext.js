import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [transactions, setTransactions] = useState([
    {
      id: 'TXN-001248',
      amount: 2500,
      customer: 'customer@email.com',
      method: 'Card',
      status: 'success',
      time: '2 mins ago',
      merchant: 'Demo Corp'
    },
    {
      id: 'TXN-001247',
      amount: 1800,
      customer: 'buyer@email.com',
      method: 'UPI',
      status: 'success',
      time: '15 mins ago',
      merchant: 'Demo Corp'
    },
    {
      id: 'TXN-001246',
      amount: 5000,
      customer: 'user@email.com',
      method: 'Net Banking',
      status: 'success',
      time: '32 mins ago',
      merchant: 'Demo Corp'
    }
  ]);

  const [applications, setApplications] = useState([
    {
      id: 'APP-2025-001',
      businessName: 'TechCart Solutions',
      industry: 'Retail',
      submitted: '2025-01-07',
      status: 'pending'
    },
    {
      id: 'APP-2025-002',
      businessName: 'FoodHub Express',
      industry: 'Food',
      submitted: '2025-01-06',
      status: 'pending'
    },
    {
      id: 'APP-2024-350',
      businessName: 'EduLearn Platform',
      industry: 'Education',
      submitted: '2024-12-28',
      status: 'approved'
    }
  ]);

  const [transactionCounter, setTransactionCounter] = useState(() => {
    const saved = localStorage.getItem('txnCounter');
    return saved ? parseInt(saved) : 1248;
  });

  useEffect(() => {
    localStorage.setItem('txnCounter', transactionCounter);
  }, [transactionCounter]);

  const login = (type, name, email) => {
    setCurrentUser({ type, name, email });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const addTransaction = (transaction) => {
    const newCounter = transactionCounter + 1;
    const newTransaction = {
      id: `TXN-${String(newCounter).padStart(6, '0')}`,
      ...transaction,
      time: 'Just now',
      merchant: currentUser?.name || 'Demo Corp'
    };
    setTransactions([newTransaction, ...transactions]);
    setTransactionCounter(newCounter);
  };

  const updateApplicationStatus = (appId, status) => {
    setApplications(applications.map(app =>
      app.id === appId ? { ...app, status } : app
    ));
  };

  const addApplication = (application) => {
    const newApp = {
      id: `APP-2025-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
      ...application,
      submitted: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    setApplications([newApp, ...applications]);
    return newApp.id;
  };

  const value = {
    currentUser,
    login,
    logout,
    transactions,
    addTransaction,
    applications,
    updateApplicationStatus,
    addApplication,
    transactionCounter
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};