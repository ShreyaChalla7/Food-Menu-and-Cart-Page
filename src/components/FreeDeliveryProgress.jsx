import React from 'react';
import { FREE_DELIVERY_THRESHOLD } from '../utils/pricing';

export default function FreeDeliveryProgress({ subtotal, progressPercent, remainingForFreeDelivery }) {
  if (remainingForFreeDelivery === 0) {
    return (
      <p className="free-delivery-unlocked" role="status">
        Congratulations! You unlocked FREE DELIVERY.
      </p>
    );
  }

  return (
    <div className="free-delivery-box">
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={subtotal}
        aria-valuemin={0}
        aria-valuemax={FREE_DELIVERY_THRESHOLD}
        aria-label="Progress toward free delivery"
      >
        <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
      </div>
      <p className="free-delivery-hint">
        Add ₹{remainingForFreeDelivery} more for free delivery!
      </p>
    </div>
  );
}
