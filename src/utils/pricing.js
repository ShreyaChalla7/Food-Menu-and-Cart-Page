export const FREE_DELIVERY_THRESHOLD = 600;
export const DELIVERY_FEE = 30;

export const PROMO_CODES = {
  TIFFIN50: { code: 'TIFFIN50', type: 'flat', value: 50, label: '₹50 off' },
  WELCOME10: { code: 'WELCOME10', type: 'percent', value: 10, label: '10% off' },
};

export function calculateCartPricing(cartItems, promoCode = '') {
  const subtotal = cartItems.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  const normalized = promoCode.trim().toUpperCase();
  const promo = PROMO_CODES[normalized] || null;

  let discount = 0;
  if (subtotal > 0 && promo) {
    discount =
      promo.type === 'flat'
        ? Math.min(subtotal, promo.value)
        : Math.round((subtotal * promo.value) / 100);
  }

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const delivery =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = discountedSubtotal + delivery;
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return {
    subtotal,
    discount,
    appliedPromo: promo,
    delivery,
    total,
    remainingForFreeDelivery,
    progressPercent,
  };
}
