const { transactions } = require('../mockDB');

// @desc    Get all transactions for user
// @route   GET /api/transactions
// @access  Private
const getTransactions = async (req, res) => {
  try {
    const userTransactions = transactions.filter(t => t.user === req.user._id).sort((a, b) => new Date(b.date) - new Date(a.date));
    res.json(userTransactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a transaction
// @route   POST /api/transactions
// @access  Private
const addTransaction = async (req, res) => {
  try {
    const { type, amount, category, date, notes } = req.body;

    if (!type || !amount || !category) {
      return res.status(400).json({ message: 'Please add type, amount, and category' });
    }

    const transaction = {
      _id: Date.now().toString(),
      user: req.user._id,
      type,
      amount: Number(amount),
      category,
      date: date || new Date().toISOString(),
      notes: notes || '',
    };

    transactions.push(transaction);

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete transaction
// @route   DELETE /api/transactions/:id
// @access  Private
const deleteTransaction = async (req, res) => {
  try {
    const index = transactions.findIndex(t => t._id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Make sure user owns transaction
    if (transactions[index].user !== req.user._id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    transactions.splice(index, 1);

    res.json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTransactions,
  addTransaction,
  deleteTransaction,
};
