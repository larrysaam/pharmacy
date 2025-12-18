const express = require('express');
const router = express.Router();
const {
  createClient,
  getClients,
  getClientHistory,
  updateClient,
  deleteClient
} = require('../controllers/client.controller');
const { protect, admin } = require('../middlewares/auth.middleware');

router.route('/')
  .post(protect, admin, createClient)
  .get(protect, admin, getClients);

router.route('/:id')
  .get(protect, admin, getClientHistory)
  .put(protect, admin, updateClient)
  .delete(protect, admin, deleteClient);

module.exports = router;
