import React, { useState } from 'react';
import FreeDeliveryProgress from './FreeDeliveryProgress';

const NOTE_CHIPS = ['Less spicy', 'Extra sambar', 'No onion'];

export default function CartSummary({
  subtotal,
  discount,
  appliedPromo,
  delivery,
  total,
  progressPercent,
  remainingForFreeDelivery,
  comboSuggestion,
  onAddCombo,
  cookingNote,
  onCookingNoteChange,
  promoInput,
  onPromoInputChange,
  promoError,
  onApplyPromo,
  onRemovePromo,
  onCheckout,
}) {
  const [splitCount, setSplitCount] = useState(1);

  const toggleChip = (chip) => {
    const parts = cookingNote
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.includes(chip)) {
      onCookingNoteChange(parts.filter((p) => p !== chip).join(', '));
    } else {
      onCookingNoteChange([...parts, chip].join(', '));
    }
  };

  return (
    <div className="cart-summary">
      {comboSuggestion && (
        <div className="combo-banner">
          <span>Pair with <strong>{comboSuggestion.name}</strong> (₹{comboSuggestion.price})?</span>
          <button
            type="button"
            className="combo-add-btn"
            onClick={() => onAddCombo(comboSuggestion)}
          >
            + Add
          </button>
        </div>
      )}

      <div className="notes-block">
        <label htmlFor="cooking-note" className="notes-label">
          Cooking instructions
        </label>
        <div className="note-chips">
          {NOTE_CHIPS.map((chip) => {
            const active = cookingNote.toLowerCase().includes(chip.toLowerCase());
            return (
              <button
                key={chip}
                type="button"
                className={`note-chip ${active ? 'active' : ''}`}
                aria-pressed={active}
                onClick={() => toggleChip(chip)}
              >
                {chip}
              </button>
            );
          })}
        </div>
        <input
          id="cooking-note"
          type="text"
          className="notes-input"
          placeholder="Optional note for kitchen..."
          value={cookingNote}
          onChange={(e) => onCookingNoteChange(e.target.value)}
        />
      </div>

      <div className="promo-block">
        <label htmlFor="promo-code" className="notes-label">
          Promo code (TIFFIN50 / WELCOME10)
        </label>
        {appliedPromo ? (
          <div className="promo-applied-row">
            <span className="promo-badge">
              {appliedPromo.code} ({appliedPromo.label})
            </span>
            <button type="button" className="promo-remove-btn" onClick={onRemovePromo}>
              Remove
            </button>
          </div>
        ) : (
          <div className="promo-row">
            <input
              id="promo-code"
              type="text"
              className="promo-input"
              placeholder="Enter code"
              value={promoInput}
              onChange={(e) => onPromoInputChange(e.target.value.toUpperCase())}
            />
            <button type="button" className="promo-apply-btn" onClick={() => onApplyPromo()}>
              Apply
            </button>
          </div>
        )}
        {promoError && <p className="form-error">{promoError}</p>}
      </div>

      <div className="summary-row">
        <span>Subtotal</span>
        <span>₹{subtotal}</span>
      </div>
      {discount > 0 && (
        <div className="summary-row discount-row">
          <span>Promo discount</span>
          <span>−₹{discount}</span>
        </div>
      )}
      <div className="summary-row">
        <span>Delivery</span>
        <span>{delivery === 0 ? 'Free' : `₹${delivery}`}</span>
      </div>
      <div className="summary-total-row">
        <span>Total</span>
        <span>₹{total}</span>
      </div>

      <div className="split-bill-row" role="group" aria-label="Split bill">
        <span className="split-label">Split bill:</span>
        {[1, 2, 3, 4].map((num) => (
          <button
            key={num}
            type="button"
            className={`split-chip ${splitCount === num ? 'active' : ''}`}
            onClick={() => setSplitCount(num)}
          >
            {num === 1 ? 'Solo' : `${num}`}
          </button>
        ))}
        {splitCount > 1 && (
          <strong className="split-result">₹{Math.ceil(total / splitCount)}/each</strong>
        )}
      </div>

      <FreeDeliveryProgress
        subtotal={subtotal}
        progressPercent={progressPercent}
        remainingForFreeDelivery={remainingForFreeDelivery}
      />

      <button type="button" className="btn-primary" onClick={onCheckout}>
        Checkout
      </button>
    </div>
  );
}
