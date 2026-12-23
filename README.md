# 🍛 Homemade Food Ordering Platform (Frontend)

A fast, mobile-first website for home food businesses in Pakistan. Customers browse the menu, build a cart, and send a clean, ready-made order to the cook on **WhatsApp**. The cook keeps using WhatsApp as usual. The website does the hard work.

> **Live demo:** _add your Vercel link here_
> **Backend repository (Laravel):** _add the backend repo link here_

---

## ✨ Features

- **Home page** with hero banner, featured dishes, today's deals, "how it works" and customer reviews
- **Menu** with categories, search by name, and filters (vegetarian, price limit, deals only)
- **Dish details popup** with large photo, ingredients, serving size, quantity selector and dish reviews
- **Sold-out dishes** are clearly marked and cannot be added to the cart
- **Cart** with quantity controls, live subtotal, discount, delivery charges and total (saved in the browser, so a refresh does not empty it)
- **Deals and combos**, plus **promo codes** (percentage or fixed discount)
- **Checkout form** with validation (name, phone, address, delivery day and time, optional notes)
- **"Order on WhatsApp"** button that opens WhatsApp with a well-formatted order message
- **Order confirmation** page
- **About the Cook**, **Reviews** and **Contact / FAQ** pages to build customer trust
- **Friendly error handling** (loading states, error messages, error boundary, 404 page)
- **SEO basics**: page titles, meta description and share-friendly previews for WhatsApp links

### What is intentionally not included (version 1)

- Saving orders in a database (the order exists only as a WhatsApp message)
- Online payments (cash on delivery only)
- Customer accounts and login
- Urdu language / RTL layout
- Admin panel / cook dashboard (planned for a later version)

---

## 🧰 Tech Stack

| Area      | Technology                                                                  |
| --------- | --------------------------------------------------------------------------- |
| Framework | React (Vite)                                                                |
| Routing   | React Router                                                                |
| State     | Context API + `useReducer` (cart saved in `localStorage`)                   |
| Styling   | Plain CSS (one CSS file per component, theme in `src/styles/variables.css`) |
| Icons     | react-icons                                                                 |
| Data      | Laravel REST API (separate repository) and a local `cookProfile.json`       |
| Hosting   | Vercel                                                                      |

---

## 🔄 How It Works

```text
Customer phone
   |
   v
[ React website ] --(GET menu data as JSON)--> [ Laravel API ]
   |  cart saved in the browser (localStorage)
   |
   +--(Order on WhatsApp)--> wa.me link --> WhatsApp --> Cook
```

1. React loads dishes, categories, deals and reviews from the Laravel API.
2. The customer builds a cart. Everything stays in the browser.
3. At checkout, the app builds a text message (items, quantities, total, name, address, delivery time) and opens a `wa.me` link.
4. The customer presses **Send** in WhatsApp, and the cook receives a normal WhatsApp message.

> The cook's details (name, story, photo, WhatsApp number, working hours, delivery areas and charges) are read from the local file `src/data/cookProfile.json`, not from the backend.

---

## 🚀 Getting Started

### Requirements

- Node.js 18 or higher (20 or 22 LTS recommended)
- npm
- The Laravel backend running locally (or a live API URL)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/GhaZanfar377/HomeMade-food.git
cd HomeMade-food

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env
# (on Windows PowerShell: copy .env.example .env)

# 4. Start the development server
npm run dev
```

Open the address shown in the terminal (usually `http://localhost:5173`).

### Environment Variables

Create a `.env` file in the project root (see `.env.example`):

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

| Variable            | Meaning                                               |
| ------------------- | ----------------------------------------------------- |
| `VITE_API_BASE_URL` | Base address of the Laravel API (no slash at the end) |

> Restart the dev server after changing `.env`. Variables in Vite must start with `VITE_`, and they are public in the browser, so never put secrets in them.

### Cook profile and WhatsApp number

Open `src/data/cookProfile.json` and set the cook's WhatsApp number in international format, digits only, for example `923001234567` (no `+`, no leading `0`). This number receives every order.

### Available Scripts

| Command           | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Starts the development server           |
| `npm run build`   | Creates the production build in `dist/` |
| `npm run preview` | Previews the production build locally   |
| `npm run lint`    | Checks the code for problems            |

---

## 📁 Project Structure

```text
src/
|-- components/
|   |-- common/      Layout, Navbar, Footer, Loader, ErrorMessage, ErrorBoundary, ...
|   |-- menu/        CategoryTabs, SearchBar, FilterBar, DishCard, DishModal
|   |-- cart/        CartItem, CartSummary, PromoCodeBox
|   |-- deals/       DealCard
|   |-- reviews/     ReviewCard
|   |-- home/        Hero, HowItWorks
|   `-- contact/     FaqItem
|-- pages/           Home, Menu, Deals, Cart, Checkout, Confirmation,
|                    AboutCook, Reviews, Contact, NotFound
|-- context/         CartContext.jsx (cart state, promo code, localStorage)
|-- hooks/           useFetch.js, usePageTitle.js
|-- services/        api.js (all API calls in one place)
|-- utils/           price formatting, discount math, validators,
|                    WhatsApp message builder, date helpers
|-- data/            cookProfile.json (and sample data files)
|-- styles/          variables.css, global.css
|-- App.jsx
`-- main.jsx
```

---

## 🔌 API Endpoints Used

All list responses are wrapped as `{ "data": [...] }`.

| Method | Endpoint              | Purpose                                                                |
| ------ | --------------------- | ---------------------------------------------------------------------- |
| GET    | `/api/categories`     | Menu categories                                                        |
| GET    | `/api/dishes`         | All dishes (filtering is done in the frontend)                         |
| GET    | `/api/deals`          | Active deals and combos                                                |
| GET    | `/api/reviews`        | Customer reviews                                                       |
| GET    | `/api/faqs`           | Frequently asked questions                                             |
| POST   | `/api/promo/validate` | Checks a promo code (always answers HTTP 200 with `valid: true/false`) |

> Please keep this table in sync with the backend's API documentation.

---

## 💬 WhatsApp Order Message

The generated message looks like this:

```text
New Order 🍛
Name: Ayesha
Phone: 0300-1234567
Address: House 12, Street 4, Model Town
Delivery: Tomorrow, 7:00 PM
Items:
1. Chicken Biryani (Family) x 2 = Rs. 3,000
2. Kheer x 1 = Rs. 400
Subtotal: Rs. 3,400
Discount: Rs. 200
Delivery Charges: Rs. 150
Total: Rs. 3,350
Payment: Cash on Delivery
Note: Less spicy please
```

The cart is cleared only after the customer presses **Done** on the confirmation page, so nothing is lost if they close WhatsApp before sending.

---

## 🌍 Deployment (Vercel)

1. Push the project to GitHub.
2. On [vercel.com](https://vercel.com), choose **Add New Project** and import the repository (the Vite framework is detected automatically).
3. Add the environment variable `VITE_API_BASE_URL` with the **HTTPS** address of the live API.
4. Deploy.
5. Ask the backend developer to add your live domain to the allowed CORS origins.

`vercel.json` makes page refreshes work on routes like `/menu`:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## 🛠️ Troubleshooting

| Problem                                       | Fix                                                                                                  |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Blank page                                    | Open the browser console (F12) and read the first red error                                          |
| `.env` changes have no effect                 | Restart `npm run dev`                                                                                |
| CORS error                                    | The backend must allow your origin (`http://localhost:5173` locally, your live domain in production) |
| Images do not load                            | Check that the API returns full image URLs that open in a browser tab                                |
| WhatsApp opens the wrong chat                 | Number must be digits only with country code, like `923001234567`                                    |
| Refreshing `/menu` gives 404 on the live site | Make sure `vercel.json` exists and redeploy                                                          |

---

## 🗺️ Future Enhancements

- Cook dashboard (manage dishes, prices, sold-out items and deals)
- Automatic WhatsApp notifications with the WhatsApp Business Cloud API
- Order history and sales stats
- Online payments (JazzCash, Easypaisa)
- Urdu language support with RTL layout
- Progressive Web App (installable site)
- Multi-cook marketplace

---

## 👤 Author

**Ghazanfar Iqbal**, Frontend Developer
GitHub: [@GhaZanfar377](https://github.com/GhaZanfar377)

Built as a two-person project: React frontend (this repository) and Laravel backend (separate repository).
