const Sale = require('../models/Sale');
const Product = require('../models/Product');

// @desc    Get sales statistics
// @route   GET /api/states/sales
// @access  Private/Admin
const getSalesStats = async (req, res) => {
  try {
    // Total sales count
    const totalSales = await Sale.countDocuments();
    // Total sales amount
    const totalRevenue = await Sale.aggregate([
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);
    // Sales by payment method
    const paymentStats = await Sale.aggregate([
      { $group: { _id: '$paymentMethod', count: { $sum: 1 }, total: { $sum: '$totalAmount' } } }
    ]);
    // Sales per day (last 30 days)
    const last30Days = new Date();
    last30Days.setDate(last30Days.getDate() - 30);
    const salesPerDay = await Sale.aggregate([
      { $match: { createdAt: { $gte: last30Days } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    res.json({
      totalSales,
      totalRevenue: totalRevenue[0] ? totalRevenue[0].total : 0,
      paymentStats,
      salesPerDay
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// @desc    Get stock statistics
// @route   GET /api/states/stock
// @access  Private/Admin
const getStockStats = async (req, res) => {
  try {
    // Total products
    const totalProducts = await Product.countDocuments();
    // Total stock quantity
    const totalStock = await Product.aggregate([
      { $group: { _id: null, total: { $sum: '$quantity' } } }
    ]);
    // Products below minimum stock
    const lowStockCount = await Product.countDocuments({ $expr: { $lte: ['$quantity', '$minimumStock'] } });
    // Expired products
    const now = new Date();
    const expiredCount = await Product.countDocuments({ expirationDate: { $lte: now } });
    res.json({
      totalProducts,
      totalStock: totalStock[0] ? totalStock[0].total : 0,
      lowStockCount,
      expiredCount
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

module.exports = {
  getSalesStats,
  getStockStats
};
