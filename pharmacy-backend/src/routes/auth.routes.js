const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getProfile,
  logout
} = require('../controllers/auth.controller');
const { protect } = require('../middlewares/auth.middleware');

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getProfile);
router.post('/logout', protect, logout);

module.exports = router;
