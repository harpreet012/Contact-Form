# Enclave Portal — Secure Contact Form + Admin Portal

A full-stack, production-ready contact form and admin portal built with the MERN stack (MongoDB, Express, React, Node.js) and deployed on Render (backend) + Cloudflare Pages (frontend).

## Features

### Contact Form (Public)
- Submit contact messages with full validation (Zod)
- Rate limiting (express-rate-limit) — max 5 submissions / minute per IP
- Helmet security headers
- Morgan + Winston request/error logging

### Admin Portal (Protected)
- JWT authentication (login / logout)
- Dashboard statistics: Total, Today, Unread
- Search by Name, Email, or Subject
- Paginated contacts table (10 per page)
- Mark as Read / Unread
- Delete contact submissions
- Default admin auto-seeded on first server startup

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Vanilla CSS |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas (Mongoose) |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Validation | Zod |
| Security | Helmet, CORS whitelist, Rate Limiting |
| Logging | Winston, Morgan |
| Deployment | Render (backend), Cloudflare Pages (frontend) |

---

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account

### Backend Setup

```bash
cd server
cp .env.example .env
# Fill in your values in .env
npm install
npm run dev
```

### Frontend Setup

```bash
cd client
cp .env.example .env
# Fill in your values in .env
npm install
npm run dev
```

---

## Environment Variables

### Server (`server/.env`)

| Variable | Description |
|---|---|
| `PORT` | Port to run the Express server on (default: 8888) |
| `MONGO_URI` | MongoDB Atlas connection string |
| `NODE_ENV` | `development` or `production` |
| `JWT_SECRET` | Long random secret string for JWT signing |
| `ADMIN_EMAIL` | Default admin email (seeded on first run) |
| `ADMIN_PASSWORD` | Default admin password (seeded on first run) |
| `ALLOWED_ORIGINS` | Comma-separated allowed frontend origins (production only) |

### Client (`client/.env`)

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Full URL to the backend API (e.g. `https://your-api.onrender.com/api`) |

---

## API Endpoints

| Method | Route | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Server health check |
| `POST` | `/api/contact` | Public | Submit contact form |
| `POST` | `/api/auth/login` | Public | Admin login |
| `GET` | `/api/contact/stats` | 🔒 JWT | Dashboard statistics |
| `GET` | `/api/contact` | 🔒 JWT | List contacts (paginated + searchable) |
| `PATCH` | `/api/contact/:id/read` | 🔒 JWT | Toggle read/unread |
| `DELETE` | `/api/contact/:id` | 🔒 JWT | Delete contact |

---

## Deployment

### Backend — Render

1. Connect the repo to [Render](https://render.com)
2. Set **Root Directory** to `server`
3. **Build Command**: `npm install`
4. **Start Command**: `npm start`
5. Add all environment variables from `server/.env.example`
6. Set `ALLOWED_ORIGINS` to your Cloudflare Pages URL

### Frontend — Cloudflare Pages

1. Connect the repo to [Cloudflare Pages](https://pages.cloudflare.com)
2. Set **Root Directory** to `client`
3. **Build Command**: `npm run build`
4. **Build Output**: `dist`
5. Add `VITE_API_BASE_URL` environment variable pointing to your Render backend

---

## License

ISC
