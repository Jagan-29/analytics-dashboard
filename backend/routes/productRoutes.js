const express = require('express');
const { body } = require('express-validator');
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');
const { admin } = require('../middleware/admin');
const { validateRequest } = require('../middleware/validateRequest');

const router = express.Router();

const productValidation = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('quantity').isInt({ min: 0 }).withMessage('Quantity must be a positive integer'),
  body('status')
    .optional()
    .isIn(['in-stock', 'low-stock', 'out-of-stock'])
    .withMessage('Invalid status'),
];

router.get('/', protect, getProducts);
router.get('/:id', protect, getProductById);
router.post('/', protect, admin, productValidation, validateRequest, createProduct);
router.put('/:id', protect, admin, validateRequest, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;
