const express = require('express');
const { body } = require('express-validator');
const {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
} = require('../controllers/orderController');
const { protect } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validateRequest');

const router = express.Router();

const orderValidation = [
  body('customer').trim().notEmpty().withMessage('Customer name is required'),
  body('product').trim().notEmpty().withMessage('Product name is required'),
  body('amount').isFloat({ min: 0 }).withMessage('Amount must be a positive number'),
  body('status')
    .optional()
    .isIn(['pending', 'processing', 'completed', 'cancelled'])
    .withMessage('Invalid status'),
];

router.get('/', protect, getOrders);
router.get('/:id', protect, getOrderById);
router.post('/', protect, orderValidation, validateRequest, createOrder);
router.put('/:id', protect, validateRequest, updateOrder);
router.delete('/:id', protect, deleteOrder);

module.exports = router;
