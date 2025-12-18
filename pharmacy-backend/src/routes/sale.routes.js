const express = require('express');
const router = express.Router();
const {
  createSale,
  getSales,
  getSaleById
} = require('../controllers/sale.controller');
const { protect, admin } = require('../middlewares/auth.middleware');

router.route('/')
  .post(protect, admin, createSale)
  .get(protect, admin, getSales);

router.route('/:id')
  .get(protect, admin, getSaleById);

module.exports = router;
