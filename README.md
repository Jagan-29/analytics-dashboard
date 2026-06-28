# Analytics Dashboard

A complete, production-ready full-stack admin analytics dashboard built with React (Vite), Node.js/Express, and MongoDB.

![Tech](https://img.shields.io/badge/stack-MERN-blue)

## ✨ Features

- **Authentication** — Register/Login with JWT, bcrypt password hashing, protected routes, auto-login via stored token, role-based access (Admin/User)
- **Dashboard** — Stat cards (Total Users, Active Users, Revenue, Orders, Products, Visitors, Conversion Rate), Recent Orders table, Revenue & Visitors charts
- **Analytics** — Revenue line chart, Monthly sales bar chart, Users pie chart, Visitors area chart, Orders trend chart (Recharts)
- **Products** — Full CRUD with search & pagination (Admin write access)
- **Orders** — Full CRUD with search, column sorting & pagination
- **Users** — Full CRUD, admin-only access
- **Profile** — Update name, update password, profile picture placeholder
- **Settings** — Dark/Light mode toggle, change password
- **Security** — Helmet, CORS, rate limiting, bcrypt hashing, JWT expiry, express-validator on every route
- **Seed data** — 20 users, 40 products, 100 orders, 12 months of analytics generated automatically

## 🧱 Tech Stack

| Layer       | Technology                                  |
|-------------|----------------------------------------------|
| Frontend    | React (Vite), Tailwind CSS, Recharts, Lucide React, React Hot Toast, Axios, React Router |
| Backend     | Node.js, Express                            |
| Database    | MongoDB Atlas + Mongoose                    |
| Auth        | JWT + bcrypt                                |
| Validation  | express-validator                           |
| Security    | Helmet, CORS, express-rate-limit            |

## 📁 Project Structure

```
analytics-dashboard/
├── backend/
│   ├── config/          # DB connection
│   ├── controllers/     # Route logic
│   ├── middleware/      # Auth, error handling, validation
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routers
│   ├── utils/           # Token helper, seed script
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Route pages
│   │   ├── context/     # Auth & Theme context
│   │   ├── hooks/       # useAuth, useTheme
│   │   ├── services/    # Axios API client
│   │   ├── layouts/     # Dashboard layout (sidebar + navbar)
│   │   └── App.jsx
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A MongoDB Atlas account (free tier works fine) — or a local MongoDB instance

### 1. Set up MongoDB Atlas

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a free account/cluster.
2. Under **Database Access**, create a database user with a username/password.
3. Under **Network Access**, add your IP address (or `0.0.0.0/0` for development).
4. Click **Connect** on your cluster → **Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
   ```
5. Replace `<username>`, `<password>`, and add a database name (e.g. `analytics-dashboard`).

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and fill in your values:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/analytics-dashboard?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret_string
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Seed the database with sample data (20 users, 40 products, 100 orders, 12 months of analytics):

```bash
npm run seed
```

This creates a default admin login:
```
Email: admin@example.com
Password: Admin@123
```

Start the backend dev server:

```bash
npm run dev
```

The API will run at `http://localhost:5000`.

### 3. Frontend Setup

In a new terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

`frontend/.env` should contain:

```
VITE_API_URL=http://localhost:5000/api
```

Start the frontend dev server:

```bash
npm run dev
```

The app will run at `http://localhost:5173`.

### 4. Log in

Visit `http://localhost:5173`, and log in with the seeded admin account (or register a new user):

```
Email: admin@example.com
Password: Admin@123
```

## 🔐 Environment Variables

### backend/.env.example
```
PORT=5000
MONGO_URI=
JWT_SECRET=
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### frontend/.env.example
```
VITE_API_URL=http://localhost:5000/api
```

## 📡 API Reference

### Auth
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Private |
| PUT | `/api/auth/profile` | Private |
| PUT | `/api/auth/password` | Private |

### Dashboard
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/dashboard/stats` | Private |

### Analytics
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/analytics/revenue` | Private |
| GET | `/api/analytics/users` | Private |
| GET | `/api/analytics/orders` | Private |

### Products
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/products` | Private |
| GET | `/api/products/:id` | Private |
| POST | `/api/products` | Admin |
| PUT | `/api/products/:id` | Admin |
| DELETE | `/api/products/:id` | Admin |

### Users
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/users` | Admin |
| GET | `/api/users/:id` | Admin |
| POST | `/api/users` | Admin |
| PUT | `/api/users/:id` | Admin |
| DELETE | `/api/users/:id` | Admin |

### Orders
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/orders` | Private |
| GET | `/api/orders/:id` | Private |
| POST | `/api/orders` | Private |
| PUT | `/api/orders/:id` | Private |
| DELETE | `/api/orders/:id` | Private |

## 🛡️ Security Notes

- Passwords are hashed with bcrypt (10 salt rounds) before being stored.
- JWTs expire after 7 days by default (`JWT_EXPIRE`).
- All write endpoints are protected with `express-validator` request validation.
- `helmet` sets secure HTTP headers; `cors` restricts cross-origin requests to `CLIENT_URL`; `express-rate-limit` throttles repeated requests.

## 🏗️ Building for Production

**Backend**
```bash
cd backend
npm install --omit=dev
npm start
```

**Frontend**
```bash
cd frontend
npm run build
npm run preview   # or serve the dist/ folder with any static host
```

Deploy the backend to any Node host (Render, Railway, Fly.io, EC2, etc.) and the frontend `dist/` folder to any static host (Vercel, Netlify, S3+CloudFront). Remember to set `CLIENT_URL` on the backend and `VITE_API_URL` on the frontend to your production URLs.

## 📄 License

MIT — free to use for personal portfolios and commercial projects.
