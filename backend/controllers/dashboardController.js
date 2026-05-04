const { transactions } = require('../mockDB');

// @desc    Get dashboard metrics (balance, income, expenses, charts)
// @route   GET /api/dashboard
// @access  Private
const getDashboardData = async (req, res) => {
  try {
    const userTransactions = transactions.filter(t => t.user === req.user._id);

    // Calculate totals
    let totalIncome = 0;
    let totalExpense = 0;

    userTransactions.forEach((t) => {
      if (t.type === 'income') {
        totalIncome += t.amount;
      } else if (t.type === 'expense') {
        totalExpense += t.amount;
      }
    });

    const balance = totalIncome - totalExpense;

    // Generate Pie Chart Data (Expenses by Category)
    const expenseByCategory = {};
    userTransactions.forEach((t) => {
      if (t.type === 'expense') {
        expenseByCategory[t.category] = (expenseByCategory[t.category] || 0) + t.amount;
      }
    });

    const pieChartData = Object.keys(expenseByCategory).map((key) => ({
      name: key,
      value: expenseByCategory[key],
    }));

    // Generate Line Chart Data (Last 6 Months Income vs Expense)
    const lineChartDataMap = {};
    
    // Initialize last 6 months
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const monthStr = d.toLocaleString('default', { month: 'short' });
      lineChartDataMap[monthStr] = { month: monthStr, income: 0, expense: 0 };
    }

    userTransactions.forEach((t) => {
      const tDate = new Date(t.date);
      const monthStr = tDate.toLocaleString('default', { month: 'short' });
      
      if (lineChartDataMap[monthStr]) {
        if (t.type === 'income') {
          lineChartDataMap[monthStr].income += t.amount;
        } else {
          lineChartDataMap[monthStr].expense += t.amount;
        }
      }
    });

    const lineChartData = Object.values(lineChartDataMap);

    // Basic AI Insight Mock
    let insights = "Your spending is on track. Keep it up!";
    if (totalExpense > totalIncome && totalIncome > 0) {
      insights = "Warning: You are spending more than you earn this period.";
    } else if (totalExpense === 0 && totalIncome === 0) {
      insights = "Add some transactions to get personalized insights!";
    }

    res.json({
      balance,
      totalIncome,
      totalExpense,
      pieChartData,
      lineChartData,
      insights
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboardData,
};
