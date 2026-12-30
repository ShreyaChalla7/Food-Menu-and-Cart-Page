import React, { useEffect } from 'react';
import DishPlate from './DishPlate';

export default function DishDetailModal({ item, quantity, onAdd, onDecrement, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="dish-detail-title">
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="dish-detail-title" className="modal-title">
            {item.name}
          </h2>
          <button type="button" className="modal-close" aria-label="Close dish details" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="detail-plate-wrap">
          <div className="detail-plate">
            <DishPlate id={item.id} name={item.name} />
          </div>
        </div>

        <p className="detail-desc">{item.description}</p>

        <div className="detail-meta-grid">
          <div className="detail-meta-box">
            <span>Prep Time</span>
            <strong>{item.prepTime}</strong>
          </div>
          <div className="detail-meta-box">
            <span>Spice</span>
            <strong>{item.spiceLevel}</strong>
          </div>
          <div className="detail-meta-box">
            <span>Serving</span>
            <strong>{item.serving}</strong>
          </div>
        </div>

        <div className="detail-footer">
          <span className="food-price" style={{ fontSize: '22px' }}>₹{item.price}</span>
          {!item.isAvailable ? (
            <button type="button" className="btn-sold-out" disabled>
              Sold Out
            </button>
          ) : quantity > 0 ? (
            <div className="qty-control">
              <button type="button" className="qty-btn" onClick={() => onDecrement(item)}>
                −
              </button>
              <span className="qty-value">{quantity}</span>
              <button type="button" className="qty-btn" onClick={() => onAdd(item)}>
                +
              </button>
            </div>
          ) : (
            <button type="button" className="btn-add" onClick={() => onAdd(item)}>
              Add to Tiffin
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
