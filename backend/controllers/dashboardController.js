const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Analytics = require('../models/Analytics');

// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
// @access  Private
const getStats = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();
  const activeUsers = await User.countDocuments({ status: 'active' });
  const totalProducts = await Product.countDocuments();
  const totalOrders = await Order.countDocuments();

  const revenueAgg = await Order.aggregate([
    { $match: { status: { $ne: 'cancelled' } } },
    { $group: { _id: null, total: { $sum: '$amount' } } },
  ]);
  const revenue = revenueAgg[0]?.total || 0;

  const latestAnalytics = await Analytics.findOne().sort({ year: -1, _id: -1 });
  const visitors = latestAnalytics?.visitors || 0;

  const completedOrders = await Order.countDocuments({ status: 'completed' });
  const conversionRate =
    totalOrders > 0 ? ((completedOrders / totalOrders) * 100).toFixed(2) : 0;

  res.json({
    success: true,
    stats: {
      totalUsers,
      activeUsers,
      revenue,
      orders: totalOrders,
      products: totalProducts,
      visitors,
      conversionRate: Number(conversionRate),
    },
  });
});

module.exports = { getStats };
