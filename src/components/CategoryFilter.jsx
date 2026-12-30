import React from 'react';

const CATEGORIES = ['All', 'Breakfast', 'Mains', 'Desserts', 'Drinks', 'Favourites'];

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  vegOnly,
  onToggleVegOnly,
  fastOnly,
  onToggleFastOnly,
  spiceFilter,
  onSpiceChange,
  sortBy,
  onSortChange,
  cardStyle,
  onCardStyleChange,
  menuItems,
  favourites,
  hiddenMobile,
}) {
  const getCount = (cat) => {
    if (cat === 'All') return menuItems.length;
    if (cat === 'Favourites') return favourites.length;
    return menuItems.filter((item) => item.category === cat).length;
  };

  return (
    <section
      className={`controls-bar ${hiddenMobile ? 'hidden-mobile' : ''}`}
      aria-label="Menu filters and sorting"
    >
      <div className="controls-row">
        <div className="pdf-tabs-strip">
          <div className="category-pills" role="tablist" aria-label="Food categories">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`category-pill ${isActive ? 'active' : ''}`}
                  onClick={() => onSelectCategory(category)}
                >
                  <span>{category === 'Favourites' ? '♥ Saved' : category}</span>
                  <span className="pill-count">{getCount(category)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="controls-inner">
          <div className="extra-filters">
            <div className="view-switcher desktop-only-control" role="group" aria-label="Dish display style">
              <button
                type="button"
                className={`view-btn ${cardStyle === 'modern' ? 'active' : ''}`}
                onClick={() => onCardStyleChange('modern')}
              >
                Cards
              </button>
              <button
                type="button"
                className={`view-btn ${cardStyle === 'compact' ? 'active' : ''}`}
                onClick={() => onCardStyleChange('compact')}
              >
                List
              </button>
              <button
                type="button"
                className={`view-btn ${cardStyle === 'plate' ? 'active' : ''}`}
                onClick={() => onCardStyleChange('plate')}
              >
                Classic
              </button>
            </div>

            <button
              type="button"
              className={`veg-toggle ${vegOnly ? 'active' : ''}`}
              aria-pressed={vegOnly}
              onClick={onToggleVegOnly}
            >
              <span className="diet-mark veg" aria-hidden="true">
                <span className="diet-dot" />
              </span>
              <span>Veg Only</span>
            </button>

            <button
              type="button"
              className={`chip-toggle ${fastOnly ? 'active' : ''}`}
              aria-pressed={fastOnly}
              onClick={onToggleFastOnly}
            >
              ⚡ Under 15m
            </button>

            <select
              aria-label="Filter by spice level"
              className="sort-select"
              value={spiceFilter}
              onChange={(e) => onSpiceChange(e.target.value)}
            >
              <option value="All">Spice: All</option>
              <option value="Mild">Mild</option>
              <option value="Medium">Medium</option>
              <option value="Spicy">Spicy</option>
              <option value="Sweet">Sweet</option>
            </select>

            <select
              aria-label="Sort dishes by price"
              className="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <option value="default">Sort: Default</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}
