# Tiffin Lane v5 — Complete Frontend Food Ordering SPA

Built strictly with the internship PDF stack: **React + Vite, JavaScript, plain CSS, local JSON, and `localStorage`** (no backend, no UI kits).

## All Features Implemented
### Mandatory (M1–M8)
- Menu grid from `src/data/menu.json`, Category filters, Case-insensitive Search, Add/Qty controls, Correct Totals (`₹30` delivery, free at `₹600+`), Sold-out **Egg Curry**, Empty states, and Responsive layout (`360px`, `768px`, `1280px`).

### Good-to-Have & Standout Frontend Features
- **Favourites / Wishlist (`localStorage`)**: Heart icon on every dish + `♥ Favourites` tab.
- **Spice Level & Fast Prep Filters**: Filter by Mild/Medium/Spicy/Sweet and `⚡ Under 15 mins`.
- **Trending Search Chips**: Quick search suggestions (*Dosa*, *Biryani*, *Paneer*, *Coffee*, *Lassi*).
- **Combo Suggestion Banner**: Smart one-click pairing (*Filter Coffee* / *Gulab Jamun*) inside the cart.
- **Bill Split Calculator**: Split total between Solo, 2, 3, or 4 friends.
- **Delivery Slot Picker & Saved Addresses (`localStorage`)**: Schedule delivery and reuse *Home/Office* addresses.
- **Dark / Light Theme Toggle**: Persistent theme switcher keeping Tiffin Lane brand colors.
- **Print Receipt**: Clean printable order confirmation receipt (`@media print`).
- **Vitest Unit Tests (`src/tests/pricing.test.js`)**: Verified at `₹0`, `₹590`, `₹600`, and promo codes (`TIFFIN50`, `WELCOME10`).
- **Cooking Notes & Quick Chips**, **Dish Quick-View Modal**, **Past Orders & One-Click Reorder**, **Clear Cart**, and **Keyboard Accessibility (`Esc` closes modals)**.

## How to Run
```bash
npm install
npm test
npm run dev
```
