# Sri Lakshmi Sai Home Foods - Ecommerce Frontend

Production-ready React (Vite) ecommerce frontend for Sri Lakshmi Sai Home Foods.

## Stack

- React 19 + Vite
- React Router
- Context API (`CartContext`, `FavoritesContext`)
- CSS Modules + global theme tokens

## Implemented Features

- Navbar with:
  - Home
  - Products
  - About Us
  - Live Search bar
  - Favorites
  - Checkout
- Products page:
  - Category filters: `All`, `Sweets`, `Savouries`, `Pickles`, `Snacks`
  - Real-time search
  - Product cards with image, name, price
  - Add to Cart
  - Add to Favorites
- Favorites (wishlist):
  - Persistence using `localStorage`
- Cart:
  - Persistence using `localStorage`
  - Quantity-based totals shown in checkout summary
- Checkout:
  - Customer details form
  - Cart summary
  - `Place Order via WhatsApp`
- No backend, no cash on delivery flow

## Project Structure

```text
src/
  components/
    Footer/
    Navbar/
    ProductCard/
    QuantitySelector/
  context/
    CartContext.jsx
    FavoritesContext.jsx
  data/
    products.json
  pages/
    About/
    Checkout/
    Favorites/
    Home/
    ProductDetail/
    Products/
  services/
    orderRequest.js
  App.jsx
  index.css
  main.jsx
public/
  sai_food.jpeg
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` in project root with:

```bash
# No required environment variables
```

3. Start dev server:

```bash
npm run dev
```

4. Build production:

```bash
npm run build
```

## Notes

- Place your logo at `public/sai_food.jpeg`.
- WhatsApp order request uses `https://wa.me/916360572840` with URL-encoded order message.
- Cart is cleared after WhatsApp order confirmation.
