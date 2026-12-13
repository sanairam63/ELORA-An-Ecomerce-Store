# ELORA - Full Stack (HTML/CSS/Bootstrap front-end + NestJS + PostgreSQL)

## React store (Lab: components + state)
The store is also built as a React app in `client/` (Vite). It uses the same CSS/design as `public/`.
- Run:  `cd client` -> `npm install` -> `npm run dev` -> open http://localhost:5173
- Test: `npm test` (10 automated UI flow tests: cart, filters, coupon, checkout, signup/login, reviews)
- All state lives in `client/src/App.jsx` with `useState` (page, cart, coupon, user, reviews, toast).
  Components also keep their own local state (filters, forms, quantity, menu open/close).
- Data comes from `client/src/data/products.js` for now. The next step is fetching it from the NestJS API (`/v1/products`);
  `vite.config.js` already proxies `/v1` to http://localhost:5000.

## How the HTML version + backend fit together (ONE project)
- `public/`  -> the store pages (index.html, products.html, cart.html, ... + css/). Served by NestJS at http://localhost:5000/
- `src/`     -> the NestJS backend. REST API at http://localhost:5000/v1
- PostgreSQL -> the database (tables created automatically)
Do NOT use VS Code "Live Server" for this project - just run the NestJS server and open http://localhost:5000
(Live Server on port 5500 only lists the folder because the project root has no index.html.)

## One-time setup
1. Install Node.js LTS and PostgreSQL (the installer also offers pgAdmin - tick it).
   Remember the password you set for the `postgres` user.
2. Open pgAdmin -> Servers -> PostgreSQL -> right-click "Databases" -> Create -> Database... -> name: `elora` -> Save
3. `npm install`
4. Copy `.env.example` to `.env` and put your postgres password in `DB_PASSWORD`

## Run
- `npm run start:dev`   -> Store: http://localhost:5000   |   API: http://localhost:5000/v1  (tables are created automatically on first start)
- `npm run seed`        -> loads the 12 products (run after the first start, or before - both work)
- `npm run seed -- --force`  -> wipes products (and carts/reviews pointing to them) and re-seeds

## Structure (one folder per feature)
*.module.ts | *.controller.ts | *.service.ts | dto/ | entities/
- Module     : groups the feature (imports, controllers, providers)
- Controller : routes (@Get, @Post ...), calls the service
- Service    : business logic + database work via TypeORM repositories
- DTO        : request validation (class-validator)
- Entity     : database table definition (TypeORM)
Shared: common/guards/jwt-auth.guard.ts, common/decorators/current-user.decorator.ts,
        common/pricing.ts, common/filters/query-failed.filter.ts

## Tables
users, products, reviews, carts, cart_items, orders, order_items, subscribers, contact_messages, blacklisted_tokens

## Endpoints (Base: /v1)
Auth: POST /auth/signup | POST /auth/login | POST /auth/logout (auth)
Users: GET/PUT /users/profile (auth)
Products: GET /products?category=&skinConcern=&minPrice=&maxPrice=&sort=&page=&limit= | GET /products/:id | GET /products/:id/reviews | POST /products/:id/reviews (auth)
Cart (auth): GET /cart | POST /cart | PUT /cart/:itemId | DELETE /cart/:itemId | POST /cart/applycoupon
Orders (auth): POST /orders/checkout | GET /orders | GET /orders/:orderId
Utilities: POST /newsletter/subscribe | POST /contact | GET /shipping/rates?total= | POST /payments/createintent (auth, simulated)

Protected routes need header:  Authorization: Bearer <token>
Note: ids are UUIDs. `synchronize: true` (app.module.ts) is for the lab only; real projects use migrations.
