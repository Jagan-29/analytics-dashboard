const express = require('express');
const {
  getRevenueAnalytics,
  getUsersAnalytics,
  getOrdersAnalytics,
} = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/revenue', protect, getRevenueAnalytics);
router.get('/users', protect, getUsersAnalytics);
router.get('/orders', protect, getOrdersAnalytics);

module.exports = router;
