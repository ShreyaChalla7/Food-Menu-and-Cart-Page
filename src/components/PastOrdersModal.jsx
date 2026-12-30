import React, { useEffect } from 'react';

export default function PastOrdersModal({ orders, onReorder, onTrackOrder, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="orders-title">
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="orders-title" className="modal-title">Past Orders</h2>
          <button type="button" className="modal-close" aria-label="Close past orders" onClick={onClose}>
            ×
          </button>
        </div>

        {orders.length === 0 ? (
          <p className="empty-cart-text">No orders placed yet in this browser.</p>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-card-top">
                  <strong>#{order.id}</strong>
                  <span>{order.createdAt}</span>
                </div>
                <div className="order-card-items">
                  {order.items.map((i) => `${i.name} ×${i.quantity}`).join(', ')}
                </div>
                {order.paymentMethod && (
                  <div className="order-card-meta">{order.paymentMethod}</div>
                )}
                <div className="order-card-bottom">
                  <strong>₹{order.total}</strong>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="track-btn"
                      onClick={() => {
                        onClose();
                        onTrackOrder(order);
                      }}
                    >
                      Track
                    </button>
                    <button
                      type="button"
                      className="reorder-btn"
                      onClick={() => {
                        onReorder(order);
                        onClose();
                      }}
                    >
                      Reorder
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
