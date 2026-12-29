# Atlas Web — Portfolio Projects

Three fully interactive demo websites built by **Atlas Web** to showcase booking, business, and e-commerce web experiences. Each project is a working front-end demo — not a screenshot — and can be adapted to a real brand, business, or WordPress/WooCommerce build.

> **Demo notice:** All brands, products, prices, and bookings in these projects are fictional demo content. No real orders, reservations, or payments are processed.

## Projects

### 1. Football Pitch Booking — `football-pitch-booking/`
A booking flow for a football pitch business:
- Choose a pitch (5-a-side, 7-a-side, indoor arena)
- Pick a date and an available time slot (some slots shown as booked)
- Live price calculation by pitch and duration
- Demo confirmation with a booking reference, saved in `localStorage`
- Ready-to-copy WhatsApp message text for the reservation

### 2. Café Business Website — `cafe-business-website/`
A complete café website:
- Welcoming hero, about, opening hours, and contact sections
- Menu with category filtering (coffee, breakfast, desserts, cold drinks)
- Order basket with quantities and a running total
- Fully responsive layout for mobile visitors

### 3. Online Store Demo — `online-store-demo/`
A small e-commerce experience:
- Product catalogue with categories, search, and price sorting
- Cart drawer with quantity controls and totals
- Clearly marked demo checkout (no real payment)
- Responsive product grid

## Tech stack
- Semantic **HTML5**
- Modern **CSS3** (custom properties, grid/flexbox, responsive breakpoints)
- Vanilla **JavaScript** (state, filtering, cart/booking logic, `localStorage`)
- No external images, fonts, or trackers — everything is self-contained

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Each project also runs on its own, e.g. `football-pitch-booking/index.html`.

## Structure
```
atlas-web-projects/
├── index.html                  # Atlas Web portfolio home
├── football-pitch-booking/     # index.html + styles.css + script.js
├── cafe-business-website/      # index.html + styles.css + script.js
└── online-store-demo/          # index.html + styles.css + script.js
```

## About
Atlas Web builds business websites, landing pages, booking sites, and online stores. These demos show the kind of interactive experience delivered to clients: clear flows, mobile-first design, and honest, working functionality.
