# ShreeStore — React E-Commerce Storefront

A responsive e-commerce storefront built with **React**, **Vite**, **React Router**, **Context API**, and plain **CSS**, using the free [Fake Store API](https://fakestoreapi.com) as the live data source. Built by **Dhanuja Shree S** for Milestone Project 2.

## Features
- **Product Listing (`/`)**: Displays live products from Fake Store API in a responsive grid with image, title, category, price, and rating.
- **Search, Filter & Sort**: Search by product title, filter by API-fetched categories, and sort by price (Low to High / High to Low).
- **Product Details (`/product/:id`)**: Shows full description, image, category, rating, review count, and Add to Cart.
- **Shopping Cart (`/cart`)**: Add items, increase/decrease quantity, remove items, clear cart, view item subtotals and grand total, plus an empty cart screen with **Continue Shopping**.
- **Live Cart Badge**: Navbar shows the real-time total item count across all routes.
- **Cart Persistence**: Saved in `localStorage` so items stay after a page refresh.
- **Loading, Error & 404 States**: Loading spinner, friendly error message with retry option, and a custom `*` 404 page.
- **Responsive Layout**: Media queries for desktop, tablet, and mobile viewports.

## Tech Stack
- **Frontend**: React 18 (functional components and hooks only), Vite
- **Routing**: React Router DOM v6
- **State Management**: React Context API + `localStorage`
- **Styling**: Plain CSS (Grid, Flexbox, custom properties)
- **API**: Fake Store API (`[https://fakestoreapi.com](https://fakestoreapi.com)`)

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
```

## Setup & Run Locally
```bash
npm install
npm run dev
```

Production build & preview:
```bash
npm run build
npm run preview
```

## Deployment
1. Push the project to a public GitHub repository (`.gitignore` excludes `node_modules` and `dist`).
2. Import into **Vercel** or **Netlify** (`vercel.json` handles SPA route rewrites on refresh).

## Live Link
https://e-commerce-storefront-weld-three.vercel.app/

## Screenshots
PRODUCTS PAGE
<img width="1910" height="964" alt="image" src="https://github.com/user-attachments/assets/54e23133-0e7c-4db0-9987-898b450d28bf" />
 SEARCH AND FILTER PRODUCTS
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/20dd7bcc-3dcf-476e-8ceb-90d8a9c6dbcd" />
PRODUCT DETAILS PAGE
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/e88cc0c0-bb64-4e8e-b085-6ba616911647" />
CART PAGE
<img width="1910" height="960" alt="image" src="https://github.com/user-attachments/assets/201ad04b-a865-4c74-8806-222fdff1f170" />




