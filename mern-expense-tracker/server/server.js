require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const transactionRoutes = require('./routes/transactionRoutes');

const app = express();

// Middleware
app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Handles standard form data

// Connect to MongoDB
connectDB();

// Routes
app.get('/', (_req, res) => res.send('Expense Tracker API running'));
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);

// Global error handler
app.use((err, _req, res, _next) => {
  console.error(err.stack); // Logs the full error trace in your terminal
  
  res.status(err.status || 500).json({ 
    message: err.message || 'Server error',
    // Hides the stack trace from users in production, but shows it to you locally
    stack: process.env.NODE_ENV === 'development' ? err.stack : null 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));