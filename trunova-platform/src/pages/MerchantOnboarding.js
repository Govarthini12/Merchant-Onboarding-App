import React, { useState } from 'react';

import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const MerchantOnboarding = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [uploadedFiles, setUploadedFiles] = useState({});
  const navigate = useNavigate();
  const { addApplication } = useApp();

  const totalSteps = 8;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileUpload = (e, fieldName) => {
    const files = Array.from(e.target.files);
    setUploadedFiles({
      ...uploadedFiles,
      [fieldName]: files
    });
  };

  const changeStep = (direction) => {
    const newStep = currentStep + direction;
    if (newStep >= 1 && newStep <= totalSteps) {
      setCurrentStep(newStep);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const appId = addApplication({
      businessName: formData.businessName,
      industry: formData.industry,
      submitted: new Date().toISOString().split('T')[0]
    });

    alert(`✅ Application Submitted Successfully!\n\nApplication ID: ${appId}\n\nYour merchant onboarding application has been received by Trunova PSP. Our verification team will:\n\n1. Review your business information\n2. Verify all documents (check if original)\n3. Assess risk profile\n4. Approve or request more information\n\nYou'll receive email updates within 24-48 hours.`);

    setFormData({});
    setUploadedFiles({});
    setCurrentStep(1);
    navigate('/');
  };

  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="section">
      <div className="card-header">
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: '32px' }}>
          Merchant Onboarding Form (MOF)
        </h2>
        <button className="btn btn-secondary" onClick={() => navigate('/')}>
          ← Back
        </button>
      </div>

      <div className="alert alert-info">
        <strong>Complete MOF for Trunova PSP</strong> - Please fill all sections accurately. This information will be used for KYC verification and risk assessment.
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Business Information */}
        {currentStep === 1 && (
          <div className="form-step active">
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '24px', marginBottom: '15px', color: 'var(--accent)' }}>
              1️⃣ Business Information
            </h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '13px', marginBottom: '30px' }}>
              Provide complete details about your business entity
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label>Legal Business Name *</label>
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="ABC Corporation Pvt Ltd"
                />
              </div>
              <div className="form-group">
                <label>Trade/Brand Name</label>
                <input
                  type="text"
                  name="tradeName"
                  value={formData.tradeName || ''}
                  onChange={handleInputChange}
                  placeholder="ABC Store"
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Industry/Service Type *</label>
                <select name="industry" value={formData.industry || ''} onChange={handleInputChange} required>
                  <option value="">Select Industry</option>
                  <option value="retail">Retail & E-commerce</option>
                  <option value="food">Food & Beverage</option>
                  <option value="tech">Technology & Software</option>
                  <option value="health">Healthcare</option>
                  <option value="education">Education</option>
                  <option value="finance">Financial Services</option>
                  <option value="travel">Travel & Tourism</option>
                  <option value="entertainment">Entertainment & Media</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Business Model *</label>
                <select name="businessModel" value={formData.businessModel || ''} onChange={handleInputChange} required>
                  <option value="">Select Model</option>
                  <option value="b2c">B2C (Business to Consumer)</option>
                  <option value="b2b">B2B (Business to Business)</option>
                  <option value="both">Both B2B & B2C</option>
                </select>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Registration Type *</label>
                <select name="registrationType" value={formData.registrationType || ''} onChange={handleInputChange} required>
                  <option value="">Select Type</option>
                  <option value="pvt_ltd">Private Limited Company</option>
                  <option value="llp">Limited Liability Partnership (LLP)</option>
                  <option value="proprietorship">Sole Proprietorship</option>
                  <option value="partnership">Partnership Firm</option>
                  <option value="public">Public Limited Company</option>
                </select>
              </div>
              <div className="form-group">
                <label>Years in Operation *</label>
                <input
                  type="number"
                  name="yearsOperation"
                  value={formData.yearsOperation || ''}
                  onChange={handleInputChange}
                  min="0"
                  required
                  placeholder="5"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Business Description *</label>
              <textarea
                name="businessDescription"
                value={formData.businessDescription || ''}
                onChange={handleInputChange}
                required
                placeholder="Describe your business, products, and services in detail..."
              />
            </div>
          </div>
        )}

        {/* Step 2: Customer Support Details */}
        {currentStep === 2 && (
          <div className="form-step active">
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '24px', marginBottom: '15px', color: 'var(--accent)' }}>
              2️⃣ Customer Support Details
            </h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '13px', marginBottom: '30px' }}>
              Contact information for customer support and dispute resolution
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label>General Support Email *</label>
                <input
                  type="email"
                  name="supportEmail"
                  value={formData.supportEmail || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="support@yourbusiness.com"
                />
              </div>
              <div className="form-group">
                <label>Dispute/Escalation Email *</label>
                <input
                  type="email"
                  name="disputeEmail"
                  value={formData.disputeEmail || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="disputes@yourbusiness.com"
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Contact Phone Number *</label>
                <input
                  type="tel"
                  name="contactPhone"
                  value={formData.contactPhone || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="+91 9876543210"
                />
              </div>
              <div className="form-group">
                <label>Alternative Phone</label>
                <input
                  type="tel"
                  name="altPhone"
                  value={formData.altPhone || ''}
                  onChange={handleInputChange}
                  placeholder="+91 9876543211"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Business Address */}
        {currentStep === 3 && (
          <div className="form-step active">
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '24px', marginBottom: '15px', color: 'var(--accent)' }}>
              3️⃣ Business Address
            </h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '13px', marginBottom: '30px' }}>
              Complete registered business address
            </p>

            <div className="form-group">
              <label>Registered Business Address *</label>
              <textarea
                name="businessAddress"
                value={formData.businessAddress || ''}
                onChange={handleInputChange}
                required
                placeholder="Building/Floor, Street, Area, Landmark"
              />
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="Mumbai"
                />
              </div>
              <div className="form-group">
                <label>State/Province *</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="Maharashtra"
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Postal/ZIP Code *</label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="400001"
                />
              </div>
              <div className="form-group">
                <label>Country *</label>
                <select name="country" value={formData.country || ''} onChange={handleInputChange} required>
                  <option value="">Select Country</option>
                  <option value="IN">India</option>
                  <option value="US">United States</option>
                  <option value="GB">United Kingdom</option>
                  <option value="SG">Singapore</option>
                  <option value="AE">United Arab Emirates</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Business Profile */}
        {currentStep === 4 && (
          <div className="form-step active">
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '24px', marginBottom: '15px', color: 'var(--accent)' }}>
              4️⃣ Business Profile
            </h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '13px', marginBottom: '30px' }}>
              Customer type and operational details
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label>Primary Customer Type *</label>
                <select name="customerType" value={formData.customerType || ''} onChange={handleInputChange} required>
                  <option value="">Select Type</option>
                  <option value="b2c">B2C - Individual Consumers</option>
                  <option value="b2b">B2B - Other Businesses</option>
                  <option value="both">Both B2C & B2B</option>
                </select>
              </div>
              <div className="form-group">
                <label>Years of Operation *</label>
                <input
                  type="number"
                  name="yearsActive"
                  value={formData.yearsActive || ''}
                  onChange={handleInputChange}
                  min="0"
                  required
                  placeholder="3"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Website URL</label>
              <input
                type="url"
                name="website"
                value={formData.website || ''}
                onChange={handleInputChange}
                placeholder="https://www.yourbusiness.com"
              />
            </div>

            <div className="form-group">
              <label>Social Media Presence (Optional)</label>
              <textarea
                name="socialMedia"
                value={formData.socialMedia || ''}
                onChange={handleInputChange}
                placeholder="Facebook: @yourpage&#10;Instagram: @yourhandle&#10;Twitter: @yourhandle"
              />
            </div>
          </div>
        )}

        {/* Step 5: Transaction Details */}
        {currentStep === 5 && (
          <div className="form-step active">
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '24px', marginBottom: '15px', color: 'var(--accent)' }}>
              5️⃣ Transaction Details
            </h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '13px', marginBottom: '30px' }}>
              Expected transaction volumes and values for risk assessment
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label>Expected Monthly Volume *</label>
                <input
                  type="number"
                  name="monthlyVolume"
                  value={formData.monthlyVolume || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="1000"
                />
                <p style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '5px' }}>
                  Number of transactions per month
                </p>
              </div>
              <div className="form-group">
                <label>Average Transaction Value *</label>
                <input
                  type="number"
                  name="avgTransaction"
                  value={formData.avgTransaction || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="5000"
                />
                <p style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '5px' }}>
                  In your chosen currency
                </p>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Minimum Transaction Value *</label>
                <input
                  type="number"
                  name="minTransaction"
                  value={formData.minTransaction || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="100"
                />
              </div>
              <div className="form-group">
                <label>Maximum Transaction Value *</label>
                <input
                  type="number"
                  name="maxTransaction"
                  value={formData.maxTransaction || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="50000"
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Primary Currency *</label>
                <select name="currency" value={formData.currency || ''} onChange={handleInputChange} required>
                  <option value="">Select Currency</option>
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="AED">AED - UAE Dirham</option>
                </select>
              </div>
              <div className="form-group">
                <label>Transaction Nature *</label>
                <select name="txnNature" value={formData.txnNature || ''} onChange={handleInputChange} required>
                  <option value="">Select Nature</option>
                  <option value="goods">Sale of Goods</option>
                  <option value="services">Sale of Services</option>
                  <option value="both">Both Goods & Services</option>
                  <option value="subscription">Subscription Based</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 6: Business Owner/Director Details */}
        {currentStep === 6 && (
          <div className="form-step active">
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '24px', marginBottom: '15px', color: 'var(--accent)' }}>
              6️⃣ Business Owner/Director Details
            </h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '13px', marginBottom: '30px' }}>
              Information about the business owner or authorized director
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="ownerName"
                  value={formData.ownerName || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="John Doe"
                />
              </div>
              <div className="form-group">
                <label>Designation *</label>
                <select name="ownerDesignation" value={formData.ownerDesignation || ''} onChange={handleInputChange} required>
                  <option value="">Select Designation</option>
                  <option value="owner">Owner/Proprietor</option>
                  <option value="director">Director</option>
                  <option value="partner">Partner</option>
                  <option value="ceo">CEO</option>
                  <option value="authorized">Authorized Signatory</option>
                </select>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="ownerEmail"
                  value={formData.ownerEmail || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="john@yourbusiness.com"
                />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="ownerPhone"
                  value={formData.ownerPhone || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="+91 9876543210"
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Government ID (PAN/CNIC/SSN) *</label>
                <input
                  type="text"
                  name="ownerId"
                  value={formData.ownerId || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="ABCDE1234F"
                />
              </div>
              <div className="form-group">
                <label>ID Expiry Date (if applicable)</label>
                <input
                  type="date"
                  name="idExpiry"
                  value={formData.idExpiry || ''}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Residential Address</label>
              <textarea
                name="ownerAddress"
                value={formData.ownerAddress || ''}
                onChange={handleInputChange}
                placeholder="Complete residential address of the owner/director"
              />
            </div>
          </div>
        )}

        {/* Step 7: Bank Details */}
        {currentStep === 7 && (
          <div className="form-step active">
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '24px', marginBottom: '15px', color: 'var(--accent)' }}>
              7️⃣ Bank Account Details
            </h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '13px', marginBottom: '30px' }}>
              Bank account for settlement of transaction funds
            </p>

            <div className="alert alert-warning">
              <strong>Important:</strong> Settlement will be processed to this bank account. Ensure all details are accurate.
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Bank Name *</label>
                <input
                  type="text"
                  name="bankName"
                  value={formData.bankName || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="HDFC Bank"
                />
              </div>
              <div className="form-group">
                <label>Branch Name *</label>
                <input
                  type="text"
                  name="branchName"
                  value={formData.branchName || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="Andheri West"
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Account Number *</label>
                <input
                  type="text"
                  name="accountNumber"
                  value={formData.accountNumber || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="1234567890"
                />
              </div>
              <div className="form-group">
                <label>Confirm Account Number *</label>
                <input
                  type="text"
                  name="confirmAccount"
                  value={formData.confirmAccount || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="1234567890"
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>IFSC Code / IBAN *</label>
                <input
                  type="text"
                  name="ifscCode"
                  value={formData.ifscCode || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="HDFC0001234"
                />
              </div>
              <div className="form-group">
                <label>Account Type *</label>
                <select name="accountType" value={formData.accountType || ''} onChange={handleInputChange} required>
                  <option value="">Select Type</option>
                  <option value="current">Current Account</option>
                  <option value="savings">Savings Account</option>
                </select>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Account Holder Name *</label>
                <input
                  type="text"
                  name="accountHolder"
                  value={formData.accountHolder || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="ABC Corporation Pvt Ltd"
                />
              </div>
              <div className="form-group">
                <label>Branch City *</label>
                <input
                  type="text"
                  name="branchCity"
                  value={formData.branchCity || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="Mumbai"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 8: Document Upload */}
        {currentStep === 8 && (
          <div className="form-step active">
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '24px', marginBottom: '15px', color: 'var(--accent)' }}>
              8️⃣ Document Upload & KYC
            </h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '13px', marginBottom: '30px' }}>
              Upload required documents for verification (PDF, JPG, or PNG - Max 5MB each)
            </p>

            <div className="alert alert-info">
              <strong>KYC Requirements:</strong> All documents must be clear, legible, and valid. Trunova PSP will verify authenticity.
            </div>

            {['docReg', 'docPAN', 'docId', 'docBank', 'docAddress', 'docAdditional'].map((docType, index) => {
              const labels = [
                'Business Registration Certificate',
                'Business PAN Card',
                'Owner/Director ID Proof',
                'Bank Account Proof',
                'Address Proof',
                'Additional Documents (Optional)'
              ];
              const icons = ['📄', '🆔', '🪪', '🏦', '🏠', '📋'];
              const descriptions = [
                'Certificate of Incorporation / Registration',
                'Business PAN Card / Tax ID',
                'PAN Card / Aadhaar / Passport / Driver\'s License',
                'Cancelled Cheque / Bank Statement (Last 3 months)',
                'Utility Bill / Rent Agreement / Property Tax Receipt',
                'Business License, GST Certificate, Trade License (if applicable)'
              ];

              return (
                <div className="form-group" key={docType}>
                  <label>{labels[index]} {index < 5 ? '*' : ''}</label>
                  <div className="file-upload" onClick={() => document.getElementById(docType).click()}>
                    <input
                      type="file"
                      id={docType}
                      accept=".pdf,.jpg,.jpeg,.png"
                      multiple={docType === 'docAdditional'}
                      onChange={(e) => handleFileUpload(e, docType)}
                      style={{ display: 'none' }}
                    />
                    <div style={{ fontSize: '48px', marginBottom: '10px' }}>{icons[index]}</div>
                    <p><strong>Click to upload</strong> or drag and drop</p>
                    <p style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '5px' }}>
                      {descriptions[index]}
                    </p>
                  </div>
                  {uploadedFiles[docType] && (
                    <div className="uploaded-files">
                      {uploadedFiles[docType].map((file, idx) => (
                        <div key={idx} className="uploaded-file">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span>📎</span>
                            <div>
                              <div>{file.name}</div>
                              <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>
                                {(file.size / 1024 / 1024).toFixed(2)} MB
                              </div>
                            </div>
                          </div>
                          <span className="status-badge pending">Uploaded</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="form-group" style={{ marginTop: '30px' }}>
              <label style={{ display: 'flex', alignItems: 'start', gap: '10px', fontSize: '13px', textTransform: 'none', letterSpacing: 0 }}>
                <input type="checkbox" required style={{ width: 'auto', marginTop: '3px' }} />
                <span>
                  I hereby declare that all information provided is true, accurate, and complete to the best of my knowledge.
                  I understand that Trunova PSP will verify all documents for authenticity and any false information may lead
                  to rejection or legal action. I agree to the <a href="#" style={{ color: 'var(--accent)' }}>Terms & Conditions</a> and{' '}
                  <a href="#" style={{ color: 'var(--accent)' }}>Privacy Policy</a>.
                </span>
              </label>
            </div>
          </div>
        )}

        <div className="form-actions">
          <button
            type="button"
            className={`btn btn-secondary ${currentStep === 1 ? 'hidden' : ''}`}
            onClick={() => changeStep(-1)}
          >
            ← Previous
          </button>
          <button
            type="button"
            className={`btn btn-primary ${currentStep === totalSteps ? 'hidden' : ''}`}
            onClick={() => changeStep(1)}
          >
            Next →
          </button>
          <button
            type="submit"
            className={`btn btn-primary ${currentStep !== totalSteps ? 'hidden' : ''}`}
          >
            Submit MOF Application
          </button>
        </div>
      </form>
    </div>
  );
};

export default MerchantOnboarding;