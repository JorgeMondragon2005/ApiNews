const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { validatorUserCreate, validatorUserUpdate, runValidation } = require('../validators/UserValidator');
const { authenticateToken, isAdmin } = require('../middlewares/jwt');

// Rutas protegidas (Solo Admin)
router.get('/', authenticateToken, isAdmin, userController.getAllUsers);
router.post('/', authenticateToken, isAdmin, validatorUserCreate, runValidation, userController.createUser);
router.put('/:id', authenticateToken, isAdmin, validatorUserUpdate, runValidation, userController.updateUser);
router.delete('/:id', authenticateToken, isAdmin, userController.deleteUser);

module.exports = router;