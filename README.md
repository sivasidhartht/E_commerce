# Forma ecommerce demo

A responsive React storefront built with React Hooks and Bootstrap. It includes searchable product listings, category filters, sorting, a wishlist, a shopping bag with quantity controls, and a contact form interface.

## Run locally

1. Install Node.js 20.19+ or 22.12+.
2. From this folder run `npm install`.
3. Run `npm run dev` and open the local URL shown in the terminal.
4. Run `npm run build` to create the production site in `dist/`.

## Deploy to Vercel

Import this folder as a project in Vercel. The default Vite settings work: build command `npm run build`, output directory `dist`.

## Demo notes

- Products and cart state are demo data and reset when the page reloads.
- The contact form validates input and shows a success state in the browser, but needs a form service or backend to receive messages.
- Checkout is a demo action only; no payment provider is connected.
- Product photography loads from Unsplash URLs.
