const StockAlert = require('../models/StockAlert');
const { autoOrderProducts } = require('../utils/autoOrder');
const { checkStockLevels } = require('../utils/stockAlert');

// @desc    Get all unresolved stock alerts
// @route   GET /api/stocks/alerts
// @access  Private
const getStockAlerts = async (req, res) => {
  try {
    // Run the check before fetching, to ensure alerts are up-to-date
    await checkStockLevels(); 
    const alerts = await StockAlert.find({ resolved: false }).populate('productId', 'name quantity minimumStock expirationDate');
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// @desc    Trigger automatic restocking
// @route   POST /api/stocks/auto-order
// @access  Private
const triggerAutoOrder = async (req, res) => {
  try {
    const result = await autoOrderProducts();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

module.exports = {
  getStockAlerts,
  triggerAutoOrder
};
