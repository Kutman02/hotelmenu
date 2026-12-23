# HotelMenu

A multilingual digital menu for hotel restaurants. Guests scan a QR code, browse the dishes on their phone and order with the waiter. There is no cart and no sign-up.

<img src="docs/menu-mobile.png" alt="HotelMenu on a phone" width="300" />

## Features

- Five languages: English, Russian, Turkish, German and Kyrgyz. The choice is remembered on the device.
- 44 dishes and drinks in 9 categories, each with a photo, price and portion size.
- Dish details with calories, allergens, spiciness and vegetarian or vegan labels.
- Compact, mobile-first layout with sticky category tabs and swipe-to-close sheets.
- Lighter visual effects on low-end devices.
- Admin panel at `/admin` for editing categories, dishes, translations and photos. It saves to the project's JSON files and is editable only in development mode.

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS 4

## Getting started

```bash
npm install
npm run dev
```

The menu is at `http://localhost:5173`, the admin panel at `http://localhost:5173/admin`.

## Menu data

The menu lives in `src/data/restaurants/main`:

- `info.json`: name, contacts, currency
- `categories.json`: categories, dishes, prices, translations
- `allergens.json`: allergen names

Dish photos are in `public/images/menu`, with small versions for the list in `thumbs`.

## Photo credits

The hotel, contacts and prices are demo data. Photos come from Wikimedia Commons under free licenses; authors are listed in [photo-credits.html](public/photo-credits.html).
