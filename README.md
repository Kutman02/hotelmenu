# HotelMenu

**English** · [Русский](README.ru.md)

A multilingual digital menu for hotel restaurants. Guests scan a QR code at the table, browse the dishes on their phone in their own language and order with the waiter. There is no cart, no sign-up and no app to install.

**[Live demo](https://kimeramenu.vercel.app)**

<p>
  <img src="docs/images/menu-en.png" alt="Menu list on a phone" width="240" />
  <img src="docs/images/details-en.png" alt="Dish details with price, calories and allergens" width="240" />
  <img src="docs/images/languages.png" alt="Language switcher" width="240" />
</p>

## Features

- **Five languages:** English, Russian, Turkish, German and Kyrgyz. The guest's choice is remembered on the device.
- **Full menu:** 44 dishes and drinks in 9 categories, each with a photo, price and portion size.
- **Dish details:** calories, allergens, spiciness and vegetarian or vegan labels.
- **Made for phones:** compact cards, sticky category tabs and sheets that close with a swipe. Tablets and desktops get a multi-column grid.
- **Light on weak devices:** blur, shadows and animations switch off on low-end hardware, slow connections and when the user prefers reduced motion.
- **Admin panel:** edit categories, dishes, prices, translations and photos in the browser during development.

<img src="docs/images/desktop.png" alt="Menu on a desktop screen" width="740" />

## Tech stack

React 19 · TypeScript 6 · Vite 8 · Tailwind CSS 4 · deployed on Vercel

The app is a static site. It has no backend: the menu is stored in JSON files in this repository.

## Getting started

You need Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/Kutman02/hotelmenu.git
cd hotelmenu
npm install
npm run dev
```

- Menu: http://localhost:5173
- Admin panel: http://localhost:5173/admin

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Checks types and builds to `dist` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

## Documentation

- [Architecture](docs/ARCHITECTURE.md): code structure, data flow, how to add a language
- [Deployment and QR code](docs/DEPLOYMENT.md): publishing on Vercel and printing the QR code
- [Menu guide](docs/MENU_GUIDE.ru.md) (in Russian): changing dishes, prices and photos

## Demo data and photo credits

The hotel, contacts, prices, calories and allergens are sample data. Check all of them before using the project in a real restaurant.

Photos come from Wikimedia Commons under free licenses. Authors and licenses are listed on the [photo credits page](https://kimeramenu.vercel.app/photo-credits.html).

## License

The code is available under the [MIT License](LICENSE). It does not cover the dish photos in `public/images/menu`, which keep their own licenses.
