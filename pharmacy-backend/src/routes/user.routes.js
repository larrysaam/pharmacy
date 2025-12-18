const express = require('express');
const router = express.Router();
const {
  createUser,
  getUsers,
  changeUserRole,
  deleteUser
} = require('../controllers/user.controller');
const { protect, admin } = require('../middlewares/auth.middleware');

router.route('/')
  .post(protect, admin, createUser)
  .get(protect, admin, getUsers);

router.route('/:id/role')
  .put(protect, admin, changeUserRole);

router.route('/:id')
  .delete(protect, admin, deleteUser);

module.exports = router;
