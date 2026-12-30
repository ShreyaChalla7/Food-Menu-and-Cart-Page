import React, { useState, useEffect } from 'react';

const SAVED_ADDR_KEY = 'tiffin_lane_saved_addresses_v5';
const DELIVERY_SLOTS = [
  'Deliver Now (30–40 mins)',
  'Lunch Slot (1:00 PM – 2:00 PM)',
  'Evening Tiffin (5:30 PM – 6:30 PM)',
  'Dinner Slot (8:00 PM – 9:00 PM)',
];

export default function Checkout({ total, cookingNote, defaultName, onClose, onConfirmOrder, onTrackOrder }) {
  const [name, setName] = useState(defaultName || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [slot, setSlot] = useState(DELIVERY_SLOTS[0]);
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // 'UPI' | 'COD'
  const [upiId, setUpiId] = useState('');
  const [saveLabel, setSaveLabel] = useState('Home');
  const [savedAddresses, setSavedAddresses] = useState(() => {
    try {
      const raw = localStorage.getItem(SAVED_ADDR_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const validate = () => {
    const newErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      newErrors.name = 'Please enter your full name.';
    }
    if (!/^[0-9]{10}$/.test(phone.trim())) {
      newErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!address.trim() || address.trim().length < 10) {
      newErrors.address = 'Please enter a complete delivery address.';
    }
    if (paymentMethod === 'UPI' && !/^[a-zA-Z0-9._-]+@[a-zA-Z]{2,}$/.test(upiId.trim())) {
      newErrors.upiId = 'Enter a valid UPI ID (e.g., name@upi).';
    }
    return newErrors;
  };

  const handleSaveAddress = () => {
    if (!address.trim() || address.trim().length < 10) return;
    const updated = [
      ...savedAddresses.filter((a) => a.label !== saveLabel),
      { label: saveLabel, text: address.trim() },
    ];
    setSavedAddresses(updated);
    try {
      localStorage.setItem(SAVED_ADDR_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const paymentLabel = paymentMethod === 'UPI' ? `UPI (${upiId.trim()})` : 'Cash on Delivery';
    const createdOrder = onConfirmOrder({
      customerName: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      slot,
      paymentMethod: paymentLabel,
    });
    setReceipt({ ...createdOrder, slot, paymentMethod: paymentLabel });
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
      <div className="modal-card printable-receipt">
        <div className="modal-header">
          <h2 id="checkout-title" className="modal-title">
            {receipt ? `Receipt #${receipt.id}` : 'Checkout'}
          </h2>
          <button type="button" className="modal-close no-print" aria-label="Close checkout" onClick={onClose}>
            ×
          </button>
        </div>

        {receipt ? (
          <div className="order-success-box">
            <div className="success-badge">✓</div>
            <p className="success-heading">Thank you, {receipt.customerName}!</p>
            <p className="success-subtext">
              Order <strong>#{receipt.id}</strong> for <strong>₹{receipt.total}</strong> ({receipt.paymentMethod}) is being packed.
            </p>
            <p className="receipt-note">Delivery slot: {receipt.slot}</p>
            {receipt.note && <p className="receipt-note">Kitchen note: {receipt.note}</p>}
            <div className="receipt-actions no-print">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  onClose();
                  onTrackOrder(receipt);
                }}
              >
                Track Delivery
              </button>
              <button type="button" className="btn-primary" onClick={onClose}>
                Back to Menu
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="customer-name" className="form-label">Customer Name</label>
              <input
                id="customer-name"
                type="text"
                className={`form-input ${errors.name ? 'invalid' : ''}`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ananya Rao"
              />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="customer-phone" className="form-label">10-Digit Mobile Number</label>
              <input
                id="customer-phone"
                type="tel"
                maxLength={10}
                className={`form-input ${errors.phone ? 'invalid' : ''}`}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="e.g., 9876543210"
              />
              {errors.phone && <p className="form-error">{errors.phone}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="customer-address" className="form-label">Delivery Address</label>
              {savedAddresses.length > 0 && (
                <div className="saved-addr-row">
                  {savedAddresses.map((addr) => (
                    <button
                      key={addr.label}
                      type="button"
                      className="saved-addr-chip"
                      onClick={() => setAddress(addr.text)}
                    >
                      📍 {addr.label}
                    </button>
                  ))}
                </div>
              )}
              <textarea
                id="customer-address"
                rows={3}
                className={`form-textarea ${errors.address ? 'invalid' : ''}`}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House/Flat no., Street, Landmark"
              />
              <div className="save-addr-bar">
                <select
                  aria-label="Address label"
                  className="save-addr-select"
                  value={saveLabel}
                  onChange={(e) => setSaveLabel(e.target.value)}
                >
                  <option value="Home">Home</option>
                  <option value="Office">Office</option>
                  <option value="Other">Other</option>
                </select>
                <button type="button" className="save-addr-btn" onClick={handleSaveAddress}>
                  Save address
                </button>
              </div>
              {errors.address && <p className="form-error">{errors.address}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="delivery-slot" className="form-label">Delivery Slot</label>
              <select
                id="delivery-slot"
                className="form-input"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
              >
                {DELIVERY_SLOTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <span className="form-label">Payment Method</span>
              <div className="pay-method-row">
                <button
                  type="button"
                  className={`pay-chip ${paymentMethod === 'UPI' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('UPI')}
                >
                  UPI
                </button>
                <button
                  type="button"
                  className={`pay-chip ${paymentMethod === 'COD' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('COD')}
                >
                  Cash on Delivery
                </button>
              </div>
              {paymentMethod === 'UPI' && (
                <div style={{ marginTop: '8px' }}>
                  <input
                    type="text"
                    aria-label="UPI ID"
                    className={`form-input ${errors.upiId ? 'invalid' : ''}`}
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="Enter UPI ID (e.g., keerthi@okaxis)"
                  />
                  {errors.upiId && <p className="form-error">{errors.upiId}</p>}
                </div>
              )}
            </div>

            {cookingNote && <p className="receipt-note">Kitchen note: {cookingNote}</p>}

            <button type="submit" className="btn-primary">
              {paymentMethod === 'UPI' ? `Pay via UPI · ₹${total}` : `Place COD Order · ₹${total}`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
