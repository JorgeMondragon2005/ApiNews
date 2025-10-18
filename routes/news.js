// routes/news.js
const express = require('express');
const router = express.Router();
const newsController = require('../controllers/newsController');
const { validatorNewCreate, validatorNewUpdate, runValidation } = require('../validators/NewValidator');
const { authenticateToken } = require('../middlewares/jwt'); // <-- Solo necesitamos verificar el token

// Rutas públicas
router.get('/', newsController.getAllNews);

// Rutas protegidas (CUALQUIER usuario logueado puede crear, etc.)
router.post('/', authenticateToken, validatorNewCreate, runValidation, newsController.createNews);
router.put('/:id', authenticateToken, validatorNewUpdate, runValidation, newsController.updateNews);
router.delete('/:id', authenticateToken, newsController.deleteNews);

module.exports = router;