const express = require('express');
const router = express.Router();
const {
  getStockAlerts,
  triggerAutoOrder
} = require('../controllers/stock.controller');
const { protect, admin } = require('../middlewares/auth.middleware');

router.route('/alerts').get(protect, admin, getStockAlerts);
router.route('/auto-order').post(protect, admin, triggerAutoOrder);

module.exports = router;
