const express = require('express');
const router = express.Router();
const {
  addPrescription,
  getClientPrescriptions
} = require('../controllers/prescription.controller');
const { protect, admin } = require('../middlewares/auth.middleware');

router.route('/')
  .post(protect, admin, addPrescription);

router.route('/client/:id')
  .get(protect, admin, getClientPrescriptions);

module.exports = router;
