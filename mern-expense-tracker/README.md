# 💰 MERN Expense Tracker

A full-stack expense tracker built with **MongoDB, Express, React, and Node.js**.

## Features
- 🔐 JWT authentication (signup / login)
- ➕ Add income & expense transactions
- 🗑️ Delete transactions
- 🔍 Filter by income / expense
- 📊 Pie + bar charts (Recharts)
- 🌙 Dark mode toggle
- 💾 Local-storage caching of token
- 📱 Responsive design with Tailwind CSS

## Folder Structure
```
mern-expense-tracker/
├── server/                 # Node + Express + MongoDB API
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/auth.js
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── client/                 # React frontend (Vite)
    ├── src/
    │   ├── api/axios.js
    │   ├── components/
    │   ├── context/AuthContext.jsx
    │   ├── pages/
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── tailwind.config.js
```

## Getting Started

### 1. Backend
```bash
cd server
cp .env.example .env       # then edit MONGO_URI and JWT_SECRET
npm install
npm run dev                # starts on http://localhost:5000
```

### 2. Frontend
```bash
cd client
npm install
npm run dev                # starts on http://localhost:5173
```

## API Endpoints

| Method | Endpoint                  | Auth | Description              |
|--------|---------------------------|------|--------------------------|
| POST   | `/api/auth/signup`        | ❌   | Create account           |
| POST   | `/api/auth/login`         | ❌   | Login, returns JWT       |
| GET    | `/api/transactions`       | ✅   | List user's transactions |
| POST   | `/api/transactions`       | ✅   | Add transaction          |
| DELETE | `/api/transactions/:id`   | ✅   | Delete transaction       |

## Deployment
- **Frontend**: Vercel / Netlify
- **Backend**: Render / Railway
- **DB**: MongoDB Atlas
