import React from 'react';
import FoodCard from './FoodCard';

export default function Menu({
  items,
  cart,
  favourites,
  cardStyle,
  onToggleFavourite,
  selectedCategory,
  searchQuery,
  onClearSearch,
  onAdd,
  onDecrement,
  onQuickView,
  hiddenMobile,
}) {
  if (items.length === 0) {
    return (
      <section className={`menu-section ${hiddenMobile ? 'hidden-mobile' : ''}`}>
        <div className="no-results-box">
          <h2 className="no-results-title">
            {selectedCategory === 'Favourites'
              ? 'No favourites saved yet'
              : searchQuery.trim()
              ? `No dish matches “${searchQuery.trim()}”`
              : 'No dish matches your filters'}
          </h2>
          <p className="no-results-text">
            {selectedCategory === 'Favourites'
              ? 'Tap the heart icon on any dish to save it here.'
              : 'Check the spelling, or clear the search to see all dishes.'}
          </p>
          <button type="button" className="btn-primary" onClick={onClearSearch}>
            {selectedCategory === 'Favourites' ? 'Browse the menu' : 'Clear search'}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`menu-section ${hiddenMobile ? 'hidden-mobile' : ''}`}
      aria-label="Food menu"
    >
      <div className={`menu-grid layout-${cardStyle}`}>
        {items.map((item) => (
          <FoodCard
            key={item.id}
            item={item}
            quantity={cart[item.id] || 0}
            isFavourite={favourites.includes(item.id)}
            cardStyle={cardStyle}
            onToggleFavourite={onToggleFavourite}
            onAdd={onAdd}
            onDecrement={onDecrement}
            onQuickView={onQuickView}
          />
        ))}
      </div>
    </section>
  );
}
