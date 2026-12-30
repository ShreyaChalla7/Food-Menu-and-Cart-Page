import React, { useState, useEffect, useMemo, useRef } from 'react';
import menuData from './data/menu.json';
import { useCart } from './hooks/useCart';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import DishDetailModal from './components/DishDetailModal';
import PastOrdersModal from './components/PastOrdersModal';
import LoginModal from './components/LoginModal';
import AuthPage from './components/AuthPage';
import DeliveryTrackerModal from './components/DeliveryTrackerModal';
import Toast from './components/Toast';
import './App.css';

const FAVS_KEY = 'tiffin_lane_favs_v5';
const THEME_KEY = 'tiffin_lane_theme_v5';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [fastOnly, setFastOnly] = useState(false);
  const [spiceFilter, setSpiceFilter] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [cardStyle, setCardStyle] = useState('modern');
  const [mobileView, setMobileView] = useState('menu'); // 'menu' | 'favourites' | 'orders' | 'cart'
  const [phonePreview, setPhonePreview] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem('tiffin_lane_session_v12');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [selectedDish, setSelectedDish] = useState(null);
  const [toast, setToast] = useState('');
  const mainScrollRef = useRef(null);

  const [favourites, setFavourites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVS_KEY, JSON.stringify(favourites));
    } catch {
      // ignore storage errors
    }
  }, [favourites]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const {
    cart,
    cartItems,
    totalItems,
    subtotal,
    discount,
    appliedPromo,
    delivery,
    total,
    progressPercent,
    remainingForFreeDelivery,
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
  } = useCart(menuData);

  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [mobileView]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2000);
    return () => clearTimeout(timer);
  }, [toast]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = menuData.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        (selectedCategory === 'Favourites'
          ? favourites.includes(item.id)
          : item.category === selectedCategory);
      const searchableText = [
        item.name,
        item.category,
        item.description || '',
        ...(item.tags || []),
      ]
        .join(' ')
        .toLowerCase();
      const matchesSearch = !query || searchableText.includes(query);
      const matchesVeg = !vegOnly || item.isVeg;
      const prepMinutes = parseInt(item.prepTime, 10) || 99;
      const matchesFast = !fastOnly || prepMinutes <= 15;
      const matchesSpice = spiceFilter === 'All' || item.spiceLevel === spiceFilter;
      return matchesCategory && matchesSearch && matchesVeg && matchesFast && matchesSpice;
    });

    if (sortBy === 'low-to-high') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'high-to-low') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [selectedCategory, searchQuery, vegOnly, fastOnly, spiceFilter, sortBy, favourites]);

  const quickAddItems = useMemo(
    () => menuData.filter((d) => (d.id === 2 || d.id === 8) && d.isAvailable),
    []
  );

  // Combo suggestion: suggest Filter Coffee (8) or Gulab Jamun (7) if not in cart
  const comboSuggestion = useMemo(() => {
    if (cartItems.length === 0) return null;
    const inCartIds = new Set(cartItems.map((e) => e.item.id));
    if (!inCartIds.has(8)) return menuData.find((d) => d.id === 8);
    if (!inCartIds.has(7)) return menuData.find((d) => d.id === 7);
    return null;
  }, [cartItems]);

  const handleToggleFavourite = (item) => {
    setFavourites((prev) => {
      const exists = prev.includes(item.id);
      setToast(exists ? `Removed ${item.name} from favourites` : `Saved ${item.name} to favourites ♥`);
      return exists ? prev.filter((id) => id !== item.id) : [...prev, item.id];
    });
  };

  const handleAdd = (item) => {
    if (addItem(item)) {
      setToast(`${item.name} added to cart!`);
    }
  };

  const handleDecrement = (item) => {
    const removed = decrementItem(item.id);
    if (removed) {
      setToast(`${item.name} removed from cart.`);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setVegOnly(false);
    setFastOnly(false);
    setSpiceFilter('All');
    setSortBy('default');
  };

  const handleClearCart = () => {
    clearCart();
    setToast('Cart cleared.');
  };

  const handleConfirmOrder = (customerDetails) => {
    const created = recordOrder(customerDetails);
    setToast(`Order #${created.id} placed!`);
    return created;
  };

  const handleReorder = (order) => {
    reorderPastOrder(order);
    setToast(`Reordered #${order.id} into tiffin!`);
  };

  if (!currentUser) {
    return (
      <>
        <AuthPage
          onAuthSuccess={(user) => {
            setCurrentUser(user);
            localStorage.setItem('tiffin_lane_session_v12', JSON.stringify(user));
            setToast(`Welcome, ${user.name}!`);
          }}
        />
        <Toast message={toast} />
      </>
    );
  }

  return (
    <div className={`app-wrapper ${phonePreview ? 'phone-preview-mode' : ''}`}>
      <div className="desktop-preview-bar">
        <span className="preview-hint">Tiffin Lane v7 — Responsive Web &amp; Mobile App Shell</span>
        <button
          type="button"
          className={`preview-toggle-btn ${phonePreview ? 'active' : ''}`}
          onClick={() => setPhonePreview((prev) => !prev)}
        >
          {phonePreview ? 'Exit Mobile Frame' : '📱 Mobile Frame Preview'}
        </button>
      </div>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        ordersCount={orders.length}
        onOpenOrders={() => setShowOrders(true)}
        currentUser={currentUser}
        onOpenLogin={() => setShowLogin(true)}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        hiddenMobile={mobileView === 'cart'}
      />

      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        vegOnly={vegOnly}
        onToggleVegOnly={() => setVegOnly((prev) => !prev)}
        fastOnly={fastOnly}
        onToggleFastOnly={() => setFastOnly((prev) => !prev)}
        spiceFilter={spiceFilter}
        onSpiceChange={setSpiceFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        cardStyle={cardStyle}
        onCardStyleChange={setCardStyle}
        menuItems={menuData}
        favourites={favourites}
        hiddenMobile={mobileView === 'cart'}
      />

      <main ref={mainScrollRef} className="main-container">
        <Menu
          items={filteredItems}
          cart={cart}
          favourites={favourites}
          cardStyle={cardStyle}
          onToggleFavourite={handleToggleFavourite}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onClearSearch={handleClearSearch}
          onAdd={handleAdd}
          onDecrement={handleDecrement}
          onQuickView={setSelectedDish}
          hiddenMobile={mobileView === 'cart'}
        />

        <Cart
          cartItems={cartItems}
          subtotal={subtotal}
          discount={discount}
          appliedPromo={appliedPromo}
          delivery={delivery}
          total={total}
          progressPercent={progressPercent}
          remainingForFreeDelivery={remainingForFreeDelivery}
          comboSuggestion={comboSuggestion}
          cookingNote={cookingNote}
          onCookingNoteChange={setCookingNote}
          promoInput={promoInput}
          onPromoInputChange={setPromoInput}
          promoError={promoError}
          onApplyPromo={applyPromoCode}
          onRemovePromo={removePromoCode}
          onClearCart={handleClearCart}
          onAdd={handleAdd}
          onDecrement={handleDecrement}
          onQuickAdd={handleAdd}
          quickAddItems={quickAddItems}
          onCheckout={() => setShowCheckout(true)}
          onBrowseMenu={() => setMobileView('menu')}
          hiddenMobile={mobileView === 'menu'}
        />
      </main>



      {showCheckout && (
        <Checkout
          total={total}
          cookingNote={cookingNote}
          defaultName={currentUser ? currentUser.name : ''}
          onClose={() => setShowCheckout(false)}
          onConfirmOrder={handleConfirmOrder}
          onTrackOrder={(ord) => setTrackingOrder(ord)}
        />
      )}

      {selectedDish && (
        <DishDetailModal
          item={selectedDish}
          quantity={cart[selectedDish.id] || 0}
          onAdd={handleAdd}
          onDecrement={handleDecrement}
          onClose={() => setSelectedDish(null)}
        />
      )}

      {showOrders && (
        <PastOrdersModal
          orders={orders}
          onReorder={handleReorder}
          onTrackOrder={(ord) => setTrackingOrder(ord)}
          onClose={() => { setShowOrders(false); if (mobileView === 'orders') setMobileView('menu'); }}
        />
      )}

      {showLogin && (
        <LoginModal
          currentUser={currentUser}
          onLogin={(user) => {
            setCurrentUser(user);
            localStorage.setItem('tiffin_lane_session_v12', JSON.stringify(user));
            setToast(`Welcome, ${user.name}!`);
          }}
          onLogout={() => {
            setCurrentUser(null);
            localStorage.removeItem('tiffin_lane_session_v12');
            setToast('Signed out.');
          }}
          onClose={() => setShowLogin(false)}
        />
      )}

      {trackingOrder && (
        <DeliveryTrackerModal
          order={trackingOrder}
          onClose={() => setTrackingOrder(null)}
        />
      )}

      {mobileView === 'menu' && (
        <div className="pdf-mobile-cart-bar" role="region" aria-label="Cart summary">
          <div className="pdf-cart-bar-left">
            <span className="pdf-cart-items">{totalItems} {totalItems === 1 ? 'item' : 'items'}</span>
            <strong className="pdf-cart-total">₹{total}</strong>
          </div>
          <button
            type="button"
            className="pdf-view-cart-btn"
            onClick={() => setMobileView('cart')}
          >
            View cart
          </button>
        </div>
      )}

      <Toast message={toast} />
    </div>
  );
}
