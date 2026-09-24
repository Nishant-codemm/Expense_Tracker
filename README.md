# 💰 MERN Expense Tracker

A full-stack personal finance tracker built with **MongoDB, Express, React, and Node.js**.

Track income and expenses, visualise spending with charts, filter by category, search transactions, and export data to CSV.

**Live demo:** https://expensenis.vercel.app/

---

## Features

| Feature | Details |
|---|---|
| 🔐 Authentication | JWT-based login/signup with bcrypt password hashing |
| ➕ Transactions | Add income/expense with title, amount, category, date, and notes |
| 🗑️ Delete | Remove transactions with per-row loading feedback |
| 🔍 Search & Filter | Filter by type, category, or search by title (client-side) |
| 📊 Charts | Donut chart (income vs expense) + bar chart (last 6 months) |
| 📥 Export CSV | Download all transactions as a `.csv` file |
| 🌙 Dark mode | Persistent theme toggle |
| 🔔 Toasts | Feedback notifications for all actions |
| 📱 Responsive | Works on all screen sizes |

---

## Architecture

```
mern-expense-tracker/
├── server/                     # Express REST API
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # signup, login, /me
│   │   └── transactionController.js  # list, create, remove, summary
│   ├── middleware/
│   │   └── auth.js             # JWT verification middleware
│   ├── models/
│   │   ├── User.js             # name, email, password (select:false)
│   │   └── Transaction.js      # title, amount, type, category, date, notes
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── transactionRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js               # Entry point – security, middleware, routes
│
└── client/                     # Vite + React frontend
    ├── src/
    │   ├── api/
    │   │   └── axios.js        # Axios instance + 401 interceptor
    │   ├── components/
    │   │   ├── Charts.jsx      # Recharts donut + bar charts
    │   │   ├── Navbar.jsx      # Header with dark mode + logout
    │   │   ├── SummaryCards.jsx   # Income/expense/balance cards
    │   │   ├── TransactionForm.jsx   # Add transaction form
    │   │   └── TransactionList.jsx   # Filterable, searchable list
    │   ├── context/
    │   │   └── AuthContext.jsx  # Auth state, login/signup/logout
    │   ├── pages/
    │   │   ├── Auth.jsx         # Login/signup page
    │   │   └── Dashboard.jsx    # Main dashboard page
    │   ├── App.jsx              # Routes + PrivateRoute + PublicRoute
    │   ├── utils.js             # Shared formatters, CATEGORIES constant
    │   ├── index.css            # Design system (Tailwind + component classes)
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

---

## Local Setup

### Prerequisites
- Node.js 18+
- A MongoDB Atlas cluster (free tier is fine) or local MongoDB

### 1. Clone the repository
```bash
git clone https://github.com/Nishant-codemm/Expense_Tracker
cd Expense_Tracker/mern-expense-tracker
```

### 2. Backend setup
```bash
cd server
cp .env.example .env   # fill in MONGO_URI, JWT_SECRET, CLIENT_ORIGIN
npm install
npm run dev            # starts on http://localhost:5000
```

### 3. Frontend setup (new terminal)
```bash
cd client
npm install
npm run dev            # starts on http://localhost:5173
```

---

## Environment Variables

### `server/.env`
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/expense_tracker
JWT_SECRET=replace-with-a-random-string-at-least-32-characters
CLIENT_ORIGIN=http://localhost:5173
NODE_ENV=development
```

### `client/.env` (not committed – set in Vercel dashboard)
```env
VITE_API_URL=http://localhost:5000
```

---

## API Reference

All transaction endpoints require an `Authorization: Bearer <token>` header.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/signup` | ❌ | Create account (name, email, password) |
| `POST` | `/api/auth/login` | ❌ | Login, returns JWT |
| `GET` | `/api/auth/me` | ✅ | Verify token, return current user |
| `GET` | `/api/transactions` | ✅ | List transactions (supports `?type=`, `?category=`, `?search=`) |
| `POST` | `/api/transactions` | ✅ | Create transaction |
| `DELETE` | `/api/transactions/:id` | ✅ | Delete transaction |
| `GET` | `/api/transactions/summary` | ✅ | Aggregated totals (income, expense, balance) |

---

## Security

- **Helmet** – sets secure HTTP response headers
- **CORS** – restricted to `CLIENT_ORIGIN` env var
- **Rate limiting** – 100 req/15 min globally, 20 req/15 min on `/api/auth`
- **express-mongo-sanitize** – strips MongoDB operators from user input
- **bcrypt** (rounds: 12) – password hashing
- **JWT** – 7-day tokens, verified on every protected request
- **Body size limit** – 10 KB max to prevent large payload attacks
- **password `select: false`** – hash never returned by default queries

---

## Deployment

### Backend → Render (or Railway)
1. Create a new Web Service pointing to `server/`
2. Build command: `npm install`
3. Start command: `npm start`
4. Set env vars: `MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`, `NODE_ENV=production`

### Frontend → Vercel
1. Import the repo into Vercel
2. Set **Root Directory** to `client`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Set env var: `VITE_API_URL=https://your-render-backend-url`
6. The `vercel.json` rewrites handle client-side routing automatically.

---

## Common Issues

| Symptom | Fix |
|---|---|
| `401 Unauthorized` on login | Check `MONGO_URI` is correct and the user exists in the DB |
| `404` on page refresh | Ensure the frontend host rewrites all routes to `index.html` |
| Charts not showing | Add at least one transaction |
| CORS error | Set `CLIENT_ORIGIN` on the server to match your frontend URL |

---

## Tech Stack

**Backend:** Node.js · Express · MongoDB · Mongoose · JWT · bcrypt  
**Frontend:** React 18 · Vite · Tailwind CSS · Recharts · React Router · Axios · react-hot-toast
