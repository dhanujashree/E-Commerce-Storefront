# ShreeStore — React E-Commerce Storefront

A responsive e-commerce storefront built with **React**, **Vite**, **React Router**, **Context API**, and plain **CSS**, using the free [Fake Store API](https://fakestoreapi.com) as the live data source[cite: 1, 3, 7]. Built by **Dhanuja Shree S** for Milestone Project 2[cite: 1, 8].

## Features
- **Product Listing (`/`)**: Displays live products from Fake Store API in a responsive grid with image, title, category, price, and rating[cite: 1, 3, 14, 16].
- **Search, Filter & Sort**: Search by product title, filter by API-fetched categories, and sort by price (Low to High / High to Low)[cite: 1, 3, 14].
- **Product Details (`/product/:id`)**: Shows full description, image, category, rating, review count, and Add to Cart[cite: 1, 3, 13].
- **Shopping Cart (`/cart`)**: Add items, increase/decrease quantity, remove items, clear cart, view item subtotals and grand total, plus an empty cart screen with **Continue Shopping**[cite: 1, 3, 12].
- **Live Cart Badge**: Navbar shows the real-time total item count across all routes[cite: 1, 3, 19].
- **Cart Persistence**: Saved in `localStorage` so items stay after a page refresh[cite: 1, 3, 15].
- **Loading, Error & 404 States**: Loading spinner, friendly error message with retry option, and a custom `*` 404 page[cite: 1, 3, 11, 14].
- **Responsive Layout**: Media queries for desktop, tablet, and mobile viewports[cite: 1, 3, 10].

## Tech Stack
- **Frontend**: React 18 (functional components and hooks only), Vite[cite: 1, 3, 7]
- **Routing**: React Router DOM v6[cite: 3, 7]
- **State Management**: React Context API + `localStorage`[cite: 3, 15]
- **Styling**: Plain CSS (Grid, Flexbox, custom properties)[cite: 1, 3, 10]
- **API**: Fake Store API (`https://fakestoreapi.com`)[cite: 1, 3, 14]

## Project Structure
```text
shree-store-react/
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/
    │   ├── Navbar.jsx
    │   ├── ProductCard.jsx
    │   ├── Loader.jsx
    │   └── ErrorMessage.jsx
    ├── context/
    │   └── CartContext.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── ProductDetails.jsx
    │   ├── Cart.jsx
    │   └── NotFound.jsx
    └── styles/
        └── global.css
```[cite: 3]

## Setup & Run Locally
```bash
npm install
npm run dev
```[cite: 3]

Production build & preview:
```bash
npm run build
npm run preview
```[cite: 3]

## Deployment
1. Push the project to a public GitHub repository (`.gitignore` excludes `node_modules` and `dist`)[cite: 1, 3].
2. Import into **Vercel** or **Netlify** (`vercel.json` handles SPA route rewrites on refresh)[cite: 1, 3, 4].

## Live Link


## Screenshots
