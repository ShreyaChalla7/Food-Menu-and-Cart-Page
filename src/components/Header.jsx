import React from 'react';
import SearchBar from './SearchBar';

export default function Header({
  searchQuery,
  onSearchChange,
  ordersCount,
  onOpenOrders,
  currentUser,
  onOpenLogin,
  theme,
  onToggleTheme,
  hiddenMobile,
}) {
  return (
    <header className={`site-header ${hiddenMobile ? 'hidden-mobile' : ''}`}>
      <div className="header-inner">
        <div className="brand-block">
          <div className="logo-row">
            <h1 className="logo">Tiffin Lane</h1>
          </div>
          <p className="tagline">Homemade Happiness, Delivered Fresh.</p>
        </div>

        <div className="header-right">
          <SearchBar searchQuery={searchQuery} onSearchChange={onSearchChange} />
          <button
            type="button"
            className="theme-btn desktop-only-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button
            type="button"
            className="orders-btn desktop-only-btn"
            onClick={onOpenOrders}
          >
            Past Orders{ordersCount > 0 ? ` (${ordersCount})` : ''}
          </button>
          <button
            type="button"
            className="orders-btn desktop-only-btn"
            onClick={onOpenLogin}
          >
            {currentUser ? currentUser.name.split(' ')[0] : 'Sign In'}
          </button>
        </div>
      </div>
    </header>
  );
}
