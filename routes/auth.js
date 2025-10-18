// routes/AuthRoute.js
const express = require('express');
const router = express.Router();
const { login, register } = require('../controllers/authController');
const { validatorLogin, validatorRegister, runValidation } = require('../validators/AuthValidator');

router.post('/login', validatorLogin, runValidation, login);
router.post('/register', validatorRegister, runValidation, register);

module.exports = router;