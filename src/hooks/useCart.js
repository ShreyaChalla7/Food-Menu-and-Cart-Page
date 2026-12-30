import { useState, useEffect, useMemo } from 'react';
import { calculateCartPricing } from '../utils/pricing';

const STORAGE_KEY = 'tiffin_lane_cart_v4';
const NOTES_KEY = 'tiffin_lane_notes_v4';
const ORDERS_KEY = 'tiffin_lane_orders_v4';

export function useCart(menuItems) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [cookingNote, setCookingNote] = useState(() => {
    try {
      return localStorage.getItem(NOTES_KEY) || '';
    } catch {
      return '';
    }
  });

  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState('');
  const [promoError, setPromoError] = useState('');

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_KEY, cookingNote);
    } catch {
      // ignore storage errors
    }
  }, [cookingNote]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, quantity]) => ({
        item: menuItems.find((m) => m.id === Number(id)),
        quantity,
      }))
      .filter((entry) => entry.item);
  }, [cart, menuItems]);

  const totalItems = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems]
  );

  const pricing = useMemo(
    () => calculateCartPricing(cartItems, appliedCode),
    [cartItems, appliedCode]
  );

  const addItem = (item) => {
    if (!item.isAvailable) return false;
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));
    return true;
  };

  const decrementItem = (id) => {
    let removed = false;
    setCart((prev) => {
      const current = prev[id] || 0;
      const next = current - 1;
      if (next <= 0) {
        removed = current > 0;
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: next };
    });
    return removed;
  };

  const clearCart = () => {
    setCart({});
    setAppliedCode('');
    setPromoInput('');
    setPromoError('');
  };

  const applyPromoCode = (codeOverride) => {
    const raw = (codeOverride ?? promoInput).trim().toUpperCase();
    if (!raw) {
      setPromoError('Enter TIFFIN50 or WELCOME10.');
      return false;
    }
    if (raw === 'TIFFIN50' || raw === 'WELCOME10') {
      setAppliedCode(raw);
      setPromoInput(raw);
      setPromoError('');
      return true;
    }
    setPromoError('Invalid code. Try TIFFIN50 or WELCOME10.');
    return false;
  };

  const removePromoCode = () => {
    setAppliedCode('');
    setPromoInput('');
    setPromoError('');
  };

  const recordOrder = ({ customerName, phone, address }) => {
    const order = {
      id: `TL-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customerName,
      phone,
      address,
      note: cookingNote,
      total: pricing.total,
      items: cartItems.map(({ item, quantity }) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity,
      })),
    };
    setOrders((prev) => [order, ...prev.slice(0, 9)]);
    clearCart();
    setCookingNote('');
    return order;
  };

  const reorderPastOrder = (order) => {
    const nextCart = {};
    order.items.forEach((entry) => {
      const menuItem = menuItems.find((m) => m.id === entry.id && m.isAvailable);
      if (menuItem) {
        nextCart[menuItem.id] = (nextCart[menuItem.id] || 0) + entry.quantity;
      }
    });
    setCart(nextCart);
    if (order.note) setCookingNote(order.note);
  };

  return {
    cart,
    cartItems,
    totalItems,
    ...pricing,
    cookingNote,
    setCookingNote,
    promoInput,
    setPromoInput,
    promoError,
    applyPromoCode,
    removePromoCode,
    orders,
    recordOrder,
    reorderPastOrder,
    addItem,
    decrementItem,
    clearCart,
  };
}
