const Transaction = require('../models/Transaction');

exports.list = async (req, res, next) => {
  try {
    const txs = await Transaction.find({ user: req.userId }).sort({ date: -1 });
    res.json(txs);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { title, amount, type, date } = req.body;
    if (!title || amount == null || !['income', 'expense'].includes(type)) {
      return res.status(400).json({ message: 'title, amount, type are required' });
    }
    const tx = await Transaction.create({
      user: req.userId,
      title: String(title).trim().slice(0, 100),
      amount: Number(amount),
      type,
      date: date ? new Date(date) : new Date(),
    });
    res.status(201).json(tx);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const tx = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!tx) return res.status(404).json({ message: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};
