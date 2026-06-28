const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');

// @desc    Get all orders (search, sort, pagination)
// @route   GET /api/orders
// @access  Private
const getOrders = asyncHandler(async (req, res) => {
  const {
    search = '',
    page = 1,
    limit = 10,
    status,
    sortBy = 'createdAt',
    sortOrder = 'desc',
  } = req.query;

  const query = {};
  if (search) {
    query.$or = [
      { customer: { $regex: search, $options: 'i' } },
      { product: { $regex: search, $options: 'i' } },
    ];
  }
  if (status) query.status = status;

  const pageNum = Math.max(Number(page), 1);
  const limitNum = Math.max(Number(limit), 1);
  const skip = (pageNum - 1) * limitNum;

  const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

  const total = await Order.countDocuments(query);
  const orders = await Order.find(query).sort(sort).skip(skip).limit(limitNum);

  res.json({
    success: true,
    data: orders,
    pagination: {
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
      limit: limitNum,
    },
  });
});

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  res.json({ success: true, data: order });
});

// @desc    Create order
// @route   POST /api/orders
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const { customer, product, amount, status } = req.body;

  const order = await Order.create({ customer, product, amount, status });

  res.status(201).json({ success: true, data: order });
});

// @desc    Update order
// @route   PUT /api/orders/:id
// @access  Private
const updateOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  const { customer, product, amount, status } = req.body;

  order.customer = customer ?? order.customer;
  order.product = product ?? order.product;
  order.amount = amount ?? order.amount;
  order.status = status ?? order.status;

  const updated = await order.save();
  res.json({ success: true, data: updated });
});

// @desc    Delete order
// @route   DELETE /api/orders/:id
// @access  Private
const deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  await order.deleteOne();
  res.json({ success: true, message: 'Order deleted successfully' });
});

module.exports = {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
};
