const { budgets } = require('../mockDB');

// @desc    Get all budgets for user
// @route   GET /api/budgets
// @access  Private
const getBudgets = async (req, res) => {
  try {
    const { month } = req.query; // YYYY-MM
    
    let query = budgets.filter(b => b.user === req.user._id);

    if (month) {
      query = query.filter(b => b.month === month);
    }

    res.json(query);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Set a budget limit
// @route   POST /api/budgets
// @access  Private
const setBudget = async (req, res) => {
  try {
    const { category, limit, month } = req.body;

    if (!category || !limit || !month) {
      return res.status(400).json({ message: 'Please add category, limit, and month' });
    }

    // Check if budget already exists for this category and month
    const existingIndex = budgets.findIndex(
      b => b.user === req.user._id && b.category === category && b.month === month
    );

    if (existingIndex !== -1) {
      budgets[existingIndex].limit = Number(limit);
      return res.json(budgets[existingIndex]);
    } else {
      const budget = {
        _id: Date.now().toString(),
        user: req.user._id,
        category,
        limit: Number(limit),
        month
      };
      budgets.push(budget);
      return res.status(201).json(budget);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBudgets,
  setBudget,
};
