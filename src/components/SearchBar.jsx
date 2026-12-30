import React, { useState } from 'react';

const TRENDING_SEARCHES = ['Dosa', 'Biryani', 'Paneer', 'Coffee', 'Lassi'];

export default function SearchBar({ searchQuery, onSearchChange }) {
  const [focused, setFocused] = useState(false);

  return (
    <div
      className="search-bar"
      onFocus={() => setFocused(true)}
      onBlur={() => setTimeout(() => setFocused(false), 150)}
    >
      <label htmlFor="dish-search" className="sr-only">
        Search dishes
      </label>
      <span className="search-icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </span>
      <input
        id="dish-search"
        type="text"
        className="search-input"
        placeholder="Search dishes (e.g., dosa, biryani)"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      {searchQuery && (
        <button
          type="button"
          className="search-clear-btn"
          aria-label="Clear search"
          onClick={() => onSearchChange('')}
        >
          ×
        </button>
      )}
      {focused && !searchQuery && (
        <div className="search-trending" role="region" aria-label="Trending searches">
          <span className="trending-label">Trending:</span>
          {TRENDING_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              className="trending-chip"
              onMouseDown={(e) => {
                e.preventDefault();
                onSearchChange(term);
              }}
            >
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
