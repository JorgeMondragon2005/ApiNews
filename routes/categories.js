// routes/categories.js
const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { validatorCategoryCreate, validatorCategoryUpdate, runValidation } = require('../validators/CategoryValidator');
const { authenticateToken, isAdmin } = require('../middlewares/jwt'); // <-- Importamos los middlewares

// Rutas públicas (cualquiera puede verlas)
router.get('/', categoryController.getAllCategories);

// Rutas protegidas (SOLO ADMINS pueden crear, actualizar, borrar)
// El orden es: 1. Verifica token, 2. Verifica rol, 3. Valida datos, 4. Ejecuta controlador
router.post('/', authenticateToken, isAdmin, validatorCategoryCreate, runValidation, categoryController.createCategory);
router.put('/:id', authenticateToken, isAdmin, validatorCategoryUpdate, runValidation, categoryController.updateCategory);
router.delete('/:id', authenticateToken, isAdmin, categoryController.deleteCategory);

module.exports = router;