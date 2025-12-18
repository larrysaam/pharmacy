const Sale = require('../models/Sale');
const Client = require('../models/Client');
const Product = require('../models/Product');

// @desc    Create a new sale
// @route   POST /api/sales
// @access  Private
const createSale = async (req, res) => {
  try {
    const { clientId, items, totalAmount, paymentMethod } = req.body;
    // Optionally, update product quantities here
    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.productId}` });
      }
      if (product.quantity < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for product: ${product.name}` });
      }
      product.quantity -= item.quantity;
      await product.save();
    }
    const sale = new Sale({ clientId, items, totalAmount, paymentMethod });
    const createdSale = await sale.save();
    res.status(201).json(createdSale);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// @desc    Get all sales
// @route   GET /api/sales
// @access  Private
const getSales = async (req, res) => {
  try {
    const sales = await Sale.find({})
      .populate('clientId', 'fullName')
      .populate('items.productId', 'name');
    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// @desc    Get sale details
// @route   GET /api/sales/:id
// @access  Private
const getSaleById = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id)
      .populate('clientId', 'fullName')
      .populate('items.productId', 'name');
    if (!sale) {
      return res.status(404).json({ message: 'Sale not found' });
    }
    res.json(sale);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

module.exports = {
  createSale,
  getSales,
  getSaleById
};
