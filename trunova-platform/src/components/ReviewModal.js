import React, { useState } from 'react';

const ReviewModal = ({ isOpen, onClose, application, onApprove, onReject }) => {
  const [verifiedDocs, setVerifiedDocs] = useState(new Set());
  const [adminNotes, setAdminNotes] = useState('');

  if (!isOpen || !application) return null;

  const documents = [
    { id: 'doc1', name: 'Business Registration Certificate', icon: '📄', file: 'CERTIFICATE.PDF' },
    { id: 'doc2', name: 'Business PAN Card', icon: '🆔', file: 'BUSINESS_PAN.JPG' },
    { id: 'doc3', name: 'Owner ID Proof (PAN Card)', icon: '🪪', file: 'OWNER_PAN.JPG' },
    { id: 'doc4', name: 'Bank Proof (Cancelled Cheque)', icon: '🏦', file: 'CHEQUE.PDF' },
    { id: 'doc5', name: 'Address Proof (Utility Bill)', icon: '🏠', file: 'UTILITY_BILL.PDF' }
  ];

  const verifyDoc = (docId, isApproved) => {
    if (isApproved) {
      setVerifiedDocs(new Set([...verifiedDocs, docId]));
    } else {
      const reason = prompt('Reason for rejection:');
      if (reason) {
        const newVerified = new Set(verifiedDocs);
        newVerified.delete(docId);
        setVerifiedDocs(newVerified);
      }
    }
  };

  const viewDocument = (docName) => {
    alert(`📄 Document Viewer\n\nOpening full-screen view for document verification.\n\nIn production:\n• View high-resolution scan\n• Zoom & inspect details\n• Check for tampering\n• Verify authenticity\n• Compare with database records`);
  };

  const handleApprove = () => {
    if (verifiedDocs.size < 5) {
      alert('⚠️ Document Verification Required\n\nPlease verify all 5 documents before approving:\n\n1. Business Registration Certificate\n2. Business PAN Card\n3. Owner ID Proof\n4. Bank Proof\n5. Address Proof\n\n✓ Click "Original & Verified" on each document after reviewing.');
      return;
    }

    if (window.confirm('✅ Approve Merchant Application?\n\nThis will:\n• Activate merchant account\n• Enable payment processing\n• Generate API credentials\n• Send approval email\n\nProceed with approval?')) {
      onApprove(application.id, adminNotes);
    }
  };

  const handleReject = () => {
    const reason = prompt('❌ Reject Application\n\nPlease provide a detailed reason for rejection.\n\nThis will be sent to the merchant:');
    if (reason && reason.trim()) {
      onReject(application.id, reason);
    }
  };

  return (
    <div className={`modal ${isOpen ? 'active' : ''}`} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>MOF Application Review - {application.id}</h3>
          <button className="close-modal" onClick={onClose}>×</button>
        </div>

        <div className="alert alert-warning">
          <strong>PSP Verification Checklist:</strong> As Trunova PSP, you must verify all information and documents for authenticity before approval.
        </div>

        <div className="verification-section">
          <h4>1️⃣ Business Information</h4>
          <div className="verification-item">
            <span>Legal Business Name:</span>
            <strong>TechCart Solutions Pvt Ltd</strong>
          </div>
          <div className="verification-item">
            <span>Trade Name:</span>
            <strong>TechCart Store</strong>
          </div>
          <div className="verification-item">
            <span>Industry:</span>
            <strong>Retail & E-commerce</strong>
          </div>
          <div className="verification-item">
            <span>Business Model:</span>
            <strong>B2C (Business to Consumer)</strong>
          </div>
          <div className="verification-item">
            <span>Registration Type:</span>
            <strong>Private Limited Company</strong>
          </div>
          <div className="verification-item">
            <span>Years in Operation:</span>
            <strong>3 years</strong>
          </div>
        </div>

        <div className="verification-section">
          <h4>2️⃣ Customer Support Details</h4>
          <div className="verification-item">
            <span>Support Email:</span>
            <strong>support@techcart.com</strong>
          </div>
          <div className="verification-item">
            <span>Dispute Email:</span>
            <strong>disputes@techcart.com</strong>
          </div>
          <div className="verification-item">
            <span>Contact Phone:</span>
            <strong>+91 9876543210</strong>
          </div>
        </div>

        <div className="verification-section">
          <h4>3️⃣ Business Address</h4>
          <div className="verification-item">
            <span>Address:</span>
            <strong>Building 5, Andheri West, Mumbai, Maharashtra - 400053, India</strong>
          </div>
        </div>

        <div className="verification-section">
          <h4>5️⃣ Transaction Details</h4>
          <div className="verification-item">
            <span>Expected Monthly Volume:</span>
            <strong>5,000 transactions</strong>
          </div>
          <div className="verification-item">
            <span>Average Transaction:</span>
            <strong>₹2,500</strong>
          </div>
          <div className="verification-item">
            <span>Total Monthly Value:</span>
            <strong>₹12,50,000</strong>
          </div>
        </div>

        <div className="verification-section">
          <h4>8️⃣ Document Verification (KYC)</h4>
          <p style={{ color: 'var(--text-dim)', fontSize: '12px', marginBottom: '20px' }}>
            <strong>Your Role as Trunova PSP:</strong> Verify each document for authenticity. Check if documents are original, not tampered, and match the provided information.
          </p>

          {documents.map((doc) => (
            <div key={doc.id} className="doc-preview" onClick={() => viewDocument(doc.name)}>
              <div className="doc-preview-header">
                <strong>{doc.icon} {doc.name}</strong>
                <span className={`status-badge ${verifiedDocs.has(doc.id) ? 'verified' : 'pending'}`}>
                  {verifiedDocs.has(doc.id) ? 'Verified ✓' : 'Pending Review'}
                </span>
              </div>
              <div className="doc-thumbnail">{doc.file}</div>
              {!verifiedDocs.has(doc.id) && (
                <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                  <button
                    className="btn btn-success btn-small"
                    onClick={(e) => {
                      e.stopPropagation();
                      verifyDoc(doc.id, true);
                    }}
                  >
                    ✓ Original & Verified
                  </button>
                  <button
                    className="btn btn-error btn-small"
                    onClick={(e) => {
                      e.stopPropagation();
                      verifyDoc(doc.id, false);
                    }}
                  >
                    ✕ Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="verification-section">
          <h4>Risk Assessment</h4>
          <div className="verification-item">
            <span>Expected Monthly Volume:</span>
            <strong>5,000 transactions</strong>
          </div>
          <div className="verification-item">
            <span>Total Monthly Value:</span>
            <strong>₹12,50,000</strong>
          </div>
          <div className="verification-item">
            <span>Industry Risk:</span>
            <strong>Low (Retail)</strong>
          </div>
          <div className="verification-item">
            <span>Overall Risk Level:</span>
            <span className="status-badge success">Low Risk</span>
          </div>
        </div>

        <div className="form-group">
          <label>PSP Admin Verification Notes</label>
          <textarea
            value={adminNotes}
            onChange={(e) => setAdminNotes(e.target.value)}
            placeholder="Add your verification notes, concerns, or additional requirements...&#10;&#10;Example:&#10;- All documents verified as original&#10;- Business operations confirmed&#10;- Bank account validated&#10;- Low risk profile approved"
          />
        </div>

        <div className="form-actions">
          <button className="btn btn-error" onClick={handleReject}>
            ✕ Reject Application
          </button>
          <button className="btn btn-success" onClick={handleApprove}>
            ✓ Approve & Activate Merchant
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;