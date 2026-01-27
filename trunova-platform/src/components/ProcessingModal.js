import React, { useState, useEffect } from 'react';

const ProcessingModal = ({ isOpen, onClose, amount, method, onComplete }) => {
  const [activeStep, setActiveStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [progressWidth, setProgressWidth] = useState(0);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    if (isOpen) {
      // Reset state
      setActiveStep(1);
      setCompletedSteps([]);
      setProgressWidth(0);
      setLogs([
        `Stage 1: Customer initiated payment of ₹${amount} via ${method?.toUpperCase()}`
      ]);

      // Stage 2
      setTimeout(() => {
        setActiveStep(2);
        setProgressWidth(25);
        setLogs(prev => [
          ...prev,
          'Stage 2: Trunova PSP Gateway received request → Routing to acquiring bank'
        ]);
      }, 1000);

      // Stage 3
      setTimeout(() => {
        setCompletedSteps([2]);
        setActiveStep(3);
        setProgressWidth(50);
        setLogs(prev => [
          ...prev,
          'Stage 3: Issuing bank authorizing transaction → Verifying customer account'
        ]);
      }, 2000);

      // Stage 4
      setTimeout(() => {
        setCompletedSteps([2, 3]);
        setActiveStep(4);
        setProgressWidth(75);
        setLogs(prev => [
          ...prev,
          'Stage 4: Card network processing → Authorization approved'
        ]);
      }, 3500);

      // Stage 5
      setTimeout(() => {
        setCompletedSteps([2, 3, 4]);
        setActiveStep(5);
        setProgressWidth(100);
        setLogs(prev => [
          ...prev,
          'Stage 5: Transaction successful! → Initiating settlement to merchant account'
        ]);
      }, 5000);

      // Complete
      setTimeout(() => {
        setCompletedSteps([2, 3, 4, 5]);
        onComplete();
      }, 6500);
    }
  }, [isOpen, amount, method, onComplete]);

  if (!isOpen) return null;

  const steps = [
    { id: 1, icon: '🔒', label: 'Customer\nInitiates' },
    { id: 2, icon: '⚡', label: 'Trunova PSP\nGateway' },
    { id: 3, icon: '🏦', label: 'Issuing Bank\nAuthorization' },
    { id: 4, icon: '💳', label: 'Card Network\nProcessing' },
    { id: 5, icon: '✓', label: 'Settlement\nComplete' }
  ];

  return (
    <div className={`modal ${isOpen ? 'active' : ''}`}>
      <div className="modal-content" style={{ maxWidth: '800px' }}>
        <div className="flow-diagram">
          <div className="flow-title">Payment Transaction Flow</div>
          <div className="flow-steps">
            <div className="flow-line"></div>
            <div className="flow-progress" style={{ width: `${progressWidth}%` }}></div>

            {steps.map((step) => (
              <div
                key={step.id}
                className={`flow-step ${
                  activeStep === step.id ? 'active' : ''
                } ${completedSteps.includes(step.id) ? 'completed' : ''}`}
              >
                <div className="flow-icon">{step.icon}</div>
                <div className="flow-label">{step.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '30px' }}>
          {logs.map((log, index) => (
            <div key={index} className="alert alert-info" style={{ marginBottom: '10px' }}>
              <strong>{log}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProcessingModal;