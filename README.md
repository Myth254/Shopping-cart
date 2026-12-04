# Nunua Tu Shopping Cart

Nunua Tu is a small React shopping app for browsing products and managing a shopping cart. The name *Nunua Tu* means “just buy” in Swahili.

#Link to live site: https://nunua-tu-online-shop.vercel.app/

## Screenshots

### Home page

![Nunua Tu home page](src/assets/homepage.png)

### Shop page

![Nunua Tu shop page](src/assets/shoppage.png)

### Cart page

![Nunua Tu cart page](src/assets/cartpage.png)

## Features

- Browse products fetched from the [Fake Store API](https://fakestoreapi.com/products/).
- Choose a quantity and add products to the cart, or use **Buy now** to go straight to the cart.
- Adjust quantities, remove products, or clear the cart.
- See the item count in the navigation and the cart total.
- Product availability is used as a stock limit for quantity controls.

## Getting started

### Requirements

- Node.js and npm
- An internet connection to load products from Fake Store API

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |
| `npm test` | Run the Vitest test suite. |

## Routes

- `/` — Home page
- `/shop-page` — Product catalog
- `/cart-page` — Shopping cart and order total

## Built with

- React
- React Router
- Vite
- Fake Store API
- Lucide React icons
- Vitest and React Testing Library

## Notes

Products are loaded from the Fake Store API when the shop page mounts. The cart is held in React context for the current app session; it is not saved between page reloads. Product data and prices come from the external API.
