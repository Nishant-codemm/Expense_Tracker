const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');
const { CATEGORIES } = require('../models/Transaction');

/**
 * GET /api/transactions
 * Returns all transactions for the authenticated user, newest first.
 * Supports optional query params: type, category, search (title).
 */
exports.list = async (req, res, next) => {
  try {
    const query = { user: req.userId };

    // Optional filters
    if (req.query.type && ['income', 'expense'].includes(req.query.type)) {
      query.type = req.query.type;
    }
    if (req.query.category && CATEGORIES.includes(req.query.category)) {
      query.category = req.query.category;
    }
    if (req.query.search) {
      // Case-insensitive title search
      query.title = { $regex: req.query.search.trim(), $options: 'i' };
    }

    const transactions = await Transaction.find(query).sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/transactions
 * Creates a new transaction for the authenticated user.
 */
exports.create = async (req, res, next) => {
  try {
    const { title, amount, type, category, date, notes } = req.body;

    // Validate required fields
    if (!title || amount == null || !['income', 'expense'].includes(type)) {
      return res.status(400).json({ message: 'title, amount, and type are required.' });
    }

    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ message: 'amount must be a positive number.' });
    }

    const transaction = await Transaction.create({
      user: req.userId,
      title: String(title).trim().slice(0, 100),
      amount: parsedAmount,
      type,
      category: category && CATEGORIES.includes(category) ? category : 'Other',
      date: date ? new Date(date) : new Date(),
      notes: notes ? String(notes).trim().slice(0, 300) : undefined,
    });

    res.status(201).json(transaction);
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/transactions/:id
 * Deletes a transaction that belongs to the authenticated user.
 */
exports.remove = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found.' });
    }

    res.json({ success: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/transactions/summary
 * Returns aggregated totals (income, expense, balance) for the dashboard.
 * Uses MongoDB aggregation for efficiency instead of loading all records.
 */
exports.summary = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.userId);

    const result = await Transaction.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
        },
      },
    ]);

    const totals = { income: 0, expense: 0 };
    result.forEach((r) => {
      totals[r._id] = r.total;
    });
    totals.balance = totals.income - totals.expense;

    res.json(totals);
  } catch (err) {
    next(err);
  }
};
