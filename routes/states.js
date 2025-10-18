const express = require('express');
const router = express.Router();
const stateController = require('../controllers/stateController');
const { validatorStateCreate, validatorStateUpdate, runValidation } = require('../validators/StateValidator');
const { authenticateToken, isAdmin } = require('../middlewares/jwt');

// Rutas públicas
router.get('/', stateController.getAllStates);

// Rutas protegidas (Solo Admin)
router.post('/', authenticateToken, isAdmin, validatorStateCreate, runValidation, stateController.createState);
router.put('/:id', authenticateToken, isAdmin, validatorStateUpdate, runValidation, stateController.updateState);
router.delete('/:id', authenticateToken, isAdmin, stateController.deleteState);

module.exports = router;