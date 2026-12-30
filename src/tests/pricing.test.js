import { describe, it, expect } from 'vitest';
import { calculateCartPricing } from '../utils/pricing.js';

const dosa = { id: 2, name: 'Masala Dosa', price: 90 };
const biryani = { id: 4, name: 'Chicken Biryani', price: 260 };
const coffee = { id: 8, name: 'Filter Coffee', price: 40 };

describe('calculateCartPricing', () => {
  it('returns 0 subtotal, 0 delivery, and 0 total for an empty cart', () => {
    const res = calculateCartPricing([]);
    expect(res.subtotal).toBe(0);
    expect(res.delivery).toBe(0);
    expect(res.total).toBe(0);
  });

  it('charges ₹30 delivery at ₹590 subtotal', () => {
    const items = [
      { item: biryani, quantity: 2 }, // 520
      { item: coffee, quantity: 1 },  // 40 -> 560
      { item: { id: 99, name: 'Add-on', price: 30 }, quantity: 1 }, // 590
    ];
    const res = calculateCartPricing(items);
    expect(res.subtotal).toBe(590);
    expect(res.delivery).toBe(30);
    expect(res.total).toBe(620);
    expect(res.remainingForFreeDelivery).toBe(10);
  });

  it('unlocks free delivery at ₹600 subtotal', () => {
    const items = [
      { item: biryani, quantity: 2 }, // 520
      { item: coffee, quantity: 2 },  // 80 -> 600
    ];
    const res = calculateCartPricing(items);
    expect(res.subtotal).toBe(600);
    expect(res.delivery).toBe(0);
    expect(res.total).toBe(600);
    expect(res.remainingForFreeDelivery).toBe(0);
  });

  it('applies TIFFIN50 and WELCOME10 promo codes accurately', () => {
    const items = [{ item: dosa, quantity: 2 }]; // 180
    const flat = calculateCartPricing(items, 'TIFFIN50');
    expect(flat.discount).toBe(50);
    expect(flat.total).toBe(160); // 130 + 30

    const pct = calculateCartPricing(items, 'welcome10');
    expect(pct.discount).toBe(18);
    expect(pct.total).toBe(192); // 162 + 30
  });
});
