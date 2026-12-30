import React from 'react';

export default function CartItem({ item, quantity, onAdd, onDecrement }) {
  return (
    <div className="tiffin-layer">
      <div className="tiffin-item-info">
        <div className="tiffin-item-name">{item.name}</div>
        <div className="tiffin-item-unit">₹{item.price} each</div>
      </div>

      <div className="tiffin-item-right">
        <div className="qty-control compact" role="group" aria-label={`Quantity for ${item.name}`}>
          <button
            type="button"
            className="qty-btn"
            aria-label={`Remove one ${item.name}`}
            onClick={() => onDecrement(item)}
          >
            −
          </button>
          <span className="qty-value">{quantity}</span>
          <button
            type="button"
            className="qty-btn"
            aria-label={`Add one more ${item.name}`}
            onClick={() => onAdd(item)}
          >
            +
          </button>
        </div>
        <div className="tiffin-item-total">₹{item.price * quantity}</div>
      </div>
    </div>
  );
}
