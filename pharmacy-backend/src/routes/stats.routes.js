const express = require('express');
const router = express.Router();
const {
  getSalesStats,
  getStockStats
} = require('../controllers/stats.controller');
const { protect, admin } = require('../middlewares/auth.middleware');

router.get('/sales', protect, admin, getSalesStats);
router.get('/stock', protect, admin, getStockStats);

module.exports = router;
