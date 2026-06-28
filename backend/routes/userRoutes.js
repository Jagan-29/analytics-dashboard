const express = require('express');
const { body } = require('express-validator');
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { admin } = require('../middleware/admin');
const { validateRequest } = require('../middleware/validateRequest');

const router = express.Router();

const createValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  body('role').optional().isIn(['admin', 'user']).withMessage('Invalid role'),
];

router.get('/', protect, admin, getUsers);
router.get('/:id', protect, admin, getUserById);
router.post('/', protect, admin, createValidation, validateRequest, createUser);
router.put('/:id', protect, admin, validateRequest, updateUser);
router.delete('/:id', protect, admin, deleteUser);

module.exports = router;
