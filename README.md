# Inventory Backend (Node.js + Express + MongoDB)

## Quick start

1. Create `.env` in `inv-be/` with:

```
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/inventory
MONGODB_DB=inventory
JWT_SECRET=replace-with-a-long-random-secret
```

2. Install deps

```bash
npm install
```

3. Run dev server

```bash
npm run dev
```

API base: `/api`

## Notable endpoints
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Users: `GET/POST /api/users`, `GET/PUT/DELETE /api/users/:id`
- Products: `GET/POST /api/products`, `GET/PUT/DELETE /api/products/:id`
- Categories: `GET/POST /api/categories`, `GET/PUT/DELETE /api/categories/:id`
- Customers: `GET/POST /api/customers`, `GET/PUT/DELETE /api/customers/:id`
- Vendors: `GET/POST /api/vendors`, `GET/PUT/DELETE /api/vendors/:id`
- Transactions: `GET /api/transactions`, `POST /api/transactions/purchase`, `POST /api/transactions/sale`, `POST /api/transactions/adjustment`
- Invoices: `GET/POST /api/invoices`, `GET/PUT/DELETE /api/invoices/:id`
- Payments: `GET/POST /api/payments`, `DELETE /api/payments/:id`
- Reports: `GET /api/reports/dashboard`, `GET /api/reports/sales?from=YYYY-MM-DD&to=YYYY-MM-DD`
- Settings: `GET /api/settings`, `POST /api/settings`, `DELETE /api/settings/:key`

Auth required for all except `auth/*` and `/health`.
