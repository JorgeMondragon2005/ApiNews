const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const { validatorProfileCreate, validatorProfileUpdate, runValidation } = require('../validators/ProfileValidator');
const { authenticateToken, isAdmin } = require('../middlewares/jwt');

// Ruta pública para ver los perfiles
router.get('/', profileController.getAllProfiles);

// Rutas protegidas que solo los administradores pueden usar
router.post('/', authenticateToken, isAdmin, validatorProfileCreate, runValidation, profileController.createProfile);
router.put('/:id', authenticateToken, isAdmin, validatorProfileUpdate, runValidation, profileController.updateProfile);
router.delete('/:id', authenticateToken, isAdmin, profileController.deleteProfile);

module.exports = router;