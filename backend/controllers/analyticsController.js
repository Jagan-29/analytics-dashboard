const asyncHandler = require('express-async-handler');
const Analytics = require('../models/Analytics');
const User = require('../models/User');
const Order = require('../models/Order');

// @desc    Get revenue analytics (line chart)
// @route   GET /api/analytics/revenue
// @access  Private
const getRevenueAnalytics = asyncHandler(async (req, res) => {
  const data = await Analytics.find().sort({ year: 1, createdAt: 1 });

  const formatted = data.map((d) => ({
    month: d.month,
    revenue: d.revenue,
    sales: d.sales,
  }));

  res.json({ success: true, data: formatted });
});

// @desc    Get users analytics (pie chart)
// @route   GET /api/analytics/users
// @access  Private
const getUsersAnalytics = asyncHandler(async (req, res) => {
  const adminCount = await User.countDocuments({ role: 'admin' });
  const userCount = await User.countDocuments({ role: 'user' });
  const activeCount = await User.countDocuments({ status: 'active' });
  const inactiveCount = await User.countDocuments({ status: 'inactive' });

  const analyticsData = await Analytics.find().sort({ year: 1, createdAt: 1 });
  const growth = analyticsData.map((d) => ({
    month: d.month,
    newUsers: d.newUsers,
    returningUsers: d.returningUsers,
  }));

  res.json({
    success: true,
    data: {
      roleDistribution: [
        { name: 'Admin', value: adminCount },
        { name: 'User', value: userCount },
      ],
      statusDistribution: [
        { name: 'Active', value: activeCount },
        { name: 'Inactive', value: inactiveCount },
      ],
      growth,
    },
  });
});

// @desc    Get orders analytics (trend/visitors chart)
// @route   GET /api/analytics/orders
// @access  Private
const getOrdersAnalytics = asyncHandler(async (req, res) => {
  const analyticsData = await Analytics.find().sort({ year: 1, createdAt: 1 });

  const visitors = analyticsData.map((d) => ({
    month: d.month,
    visitors: d.visitors,
  }));

  const orderTrend = analyticsData.map((d) => ({
    month: d.month,
    orders: d.orders,
  }));

  const statusAgg = await Order.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  const statusBreakdown = statusAgg.map((s) => ({
    name: s._id,
    value: s.count,
  }));

  res.json({
    success: true,
    data: { visitors, orderTrend, statusBreakdown },
  });
});

module.exports = {
  getRevenueAnalytics,
  getUsersAnalytics,
  getOrdersAnalytics,
};
