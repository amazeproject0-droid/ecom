# Grocery Delivery App

Tech: React + Vite + Tailwind (frontend) and Node.js + Express + MongoDB (backend)

## Local setup

1) Backend
- Copy `server/.env.example` to `server/.env` and fill:
  - MONGODB_URI=mongodb+srv://...
  - FRONTEND_ORIGIN=http://localhost:5173
  - ADMIN_USERNAME=admin
  - ADMIN_PASSWORD=password
  - JWT_SECRET=your-secret
- Run:
```
powershell path=null start=null
npm --prefix ./server run dev
```

2) Frontend
- Copy `client/.env.example` to `client/.env` and set:
  - VITE_API_BASE_URL=http://localhost:8080/api
- Run:
```
powershell path=null start=null
npm --prefix ./client run dev
```

## API
- GET /api/products
- POST /api/orders
- POST /api/admin/login
- GET /api/admin/products (protected)
- POST /api/admin/products (protected)
- PUT /api/admin/products/:id (protected)
- DELETE /api/admin/products/:id (protected)
- GET /api/admin/orders (protected)

## Deployment

Backend (Render):
- New Web Service -> Connect repo or use "Deploy from GitHub".
- Build command: `npm install` with root `server/` (or set root directory to `server`)
- Start command: `npm start`
- Environment: Node 18+, add env vars from `server/.env.example`.

Frontend (Vercel):
- New Project -> set root directory to `client`.
- Build command: `npm run build`
- Output dir: `dist`
- Environment variable `VITE_API_BASE_URL` -> set to your Render URL + `/api`.

