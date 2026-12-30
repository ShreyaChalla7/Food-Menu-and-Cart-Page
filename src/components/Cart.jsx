import React from 'react';
import CartItem from './CartItem';
import CartSummary from './CartSummary';

export default function Cart({
  cartItems,
  subtotal,
  discount,
  appliedPromo,
  delivery,
  total,
  progressPercent,
  remainingForFreeDelivery,
  comboSuggestion,
  cookingNote,
  onCookingNoteChange,
  promoInput,
  onPromoInputChange,
  promoError,
  onApplyPromo,
  onRemovePromo,
  onClearCart,
  onAdd,
  onDecrement,
  onQuickAdd,
  quickAddItems,
  onCheckout,
  onBrowseMenu,
  hiddenMobile,
}) {
  return (
    <aside className={`cart-sidebar ${hiddenMobile ? 'hidden-mobile' : ''}`} aria-label="Shopping cart">
      <button type="button" className="mobile-back-btn" onClick={onBrowseMenu}>
        &lt; Menu
      </button>

      <div className="tiffin-carrier">
        <div className="tiffin-handle-wrap" aria-hidden="true">
          <div className="tiffin-grip" />
        </div>

        <div className="tiffin-frame">
          <div className="tiffin-lid">
            <h2 className="tiffin-lid-title">Your cart</h2>
            <div className="lid-actions">
              {cartItems.length > 0 && (
                <button
                  type="button"
                  className="clear-cart-link"
                  onClick={onClearCart}
                >
                  Clear
                </button>
              )}
              <span className="tiffin-accent-dot" aria-hidden="true" />
            </div>
          </div>

          <div className="tiffin-layers">
            {cartItems.length === 0 ? (
              <div className="tiffin-layer-empty" aria-hidden="true" />
            ) : (
              cartItems.map(({ item, quantity }) => (
                <CartItem
                  key={item.id}
                  item={item}
                  quantity={quantity}
                  onAdd={onAdd}
                  onDecrement={onDecrement}
                />
              ))
            )}
          </div>
        </div>

        <div className="tiffin-base" aria-hidden="true" />
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart-box">
          <h3 className="empty-cart-title">Your cart is empty.</h3>
          <p className="empty-cart-text">Each dish you add becomes a layer in the carrier.</p>
          <div className="quick-add-row">
            {quickAddItems.map((dish) => (
              <button
                key={dish.id}
                type="button"
                className="quick-add-btn"
                onClick={() => onQuickAdd(dish)}
              >
                + {dish.name} (₹{dish.price})
              </button>
            ))}
          </div>
          <button type="button" className="btn-primary" onClick={onBrowseMenu}>
            Browse the menu
          </button>
        </div>
      ) : (
        <CartSummary
          subtotal={subtotal}
          discount={discount}
          appliedPromo={appliedPromo}
          delivery={delivery}
          total={total}
          progressPercent={progressPercent}
          remainingForFreeDelivery={remainingForFreeDelivery}
          comboSuggestion={comboSuggestion}
          onAddCombo={onAdd}
          cookingNote={cookingNote}
          onCookingNoteChange={onCookingNoteChange}
          promoInput={promoInput}
          onPromoInputChange={onPromoInputChange}
          promoError={promoError}
          onApplyPromo={onApplyPromo}
          onRemovePromo={onRemovePromo}
          onCheckout={onCheckout}
        />
      )}
    </aside>
  );
}
