import React from 'react';
import DishPlate from './DishPlate';

const BADGES = {
  2: 'Popular',
  4: 'Bestseller',
  8: 'Recommended',
  13: "Chef's Special",
  14: 'Festive',
};

export default function FoodCard({
  item,
  quantity,
  isFavourite,
  cardStyle = 'modern',
  onToggleFavourite,
  onAdd,
  onDecrement,
  onQuickView,
}) {
  const inCart = quantity > 0;
  const soldOut = !item.isAvailable;
  const badge = BADGES[item.id];

  return (
    <article className={`food-card style-${cardStyle} ${inCart ? 'is-in-cart' : ''} ${soldOut ? 'sold-out' : ''}`}>
      <div className="plate-stage">
        {badge && !soldOut && <span className="dish-badge">{badge}</span>}
        <button
          type="button"
          className={`fav-btn ${isFavourite ? 'active' : ''}`}
          aria-label={isFavourite ? `Remove ${item.name} from favourites` : `Add ${item.name} to favourites`}
          aria-pressed={isFavourite}
          onClick={() => onToggleFavourite(item)}
        >
          {isFavourite ? '♥' : '♡'}
        </button>
        <button
          type="button"
          className="plate-trigger"
          onClick={() => onQuickView(item)}
          aria-label={`View details for ${item.name}`}
        >
          <div className={`plate-ring ${inCart ? 'in-cart' : ''}`}>
            <div className="plate-outer">
              <DishPlate id={item.id} name={item.name} />
            </div>
          </div>
        </button>
      </div>

      <div className="food-info">
        <div className="food-title-row">
          <h3 className="food-name">{item.name}</h3>
          <span
            className={`diet-mark ${item.isVeg ? 'veg' : 'non-veg'}`}
            title={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
            aria-label={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
          >
            {item.isVeg ? <span className="diet-dot" /> : <span className="diet-triangle" />}
          </span>
        </div>

        {cardStyle === 'modern' && (
          <p className="food-desc-preview">{item.description}</p>
        )}

        <div className="food-meta-line">
          <span>{item.prepTime}</span>
          <span>•</span>
          <span>{item.spiceLevel}</span>
          <span>•</span>
          <span>{item.serving}</span>
        </div>

        <div className="food-action-row">
          <span className="food-price">₹{item.price}</span>

          {soldOut ? (
            <span className="sold-out-text">Sold out</span>
          ) : inCart ? (
            <div className="qty-control" role="group" aria-label={`Quantity for ${item.name}`}>
              <button
                type="button"
                className="qty-btn"
                aria-label={`Decrease quantity of ${item.name}`}
                onClick={() => onDecrement(item)}
              >
                −
              </button>
              <span className="qty-value" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                className="qty-btn"
                aria-label={`Increase quantity of ${item.name}`}
                onClick={() => onAdd(item)}
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-add"
              onClick={() => onAdd(item)}
            >
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
