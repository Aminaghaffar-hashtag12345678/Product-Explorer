# Product Explorer

A mini e-commerce product explorer built with React. It fetches products from the DummyJSON API.

## Features

- Product list with loading and error states
- Debounced search (500ms) using a custom `useDebounce` hook
- Category filter
- Product detail page with a dynamic route (`/product/:id`)
- Cart with Context API and `useReducer` (add, remove, update quantity)
- Navbar showing the total item count
- Cart saved in localStorage, so it survives a page refresh

## Tech Stack

- React (Vite)
- React Router
- Bootstrap
- DummyJSON API

## Project Structure

```
src/
  components/   Navbar, ProductCard, Loader, ErrorMessage
  context/      CartContext
  hooks/        useDebounce, useCart
  pages/        Home, ProductDetail, Cart
  App.jsx
  main.jsx
```

## Setup

1. Clone the repo: `git clone YOUR-REPO-LINK`
2. Go into the folder: `cd product-explorer`
3. Install packages: `npm install`
4. Start the app: `npm run dev`
5. Open http://localhost:5173 in your browser

## Screenshots

### Home

![Home](screenshots/home.png)

### Search

![Search](screenshots/search.png)

### Filter

![Filter](screenshots/filter.png)

### Product Detail

![Product Detail](screenshots/detail.png)

### Cart

![Cart](screenshots/card.png)

## Live Demo

Add the link here after deployment.

## Author

Amina Abdul Ghaffar
