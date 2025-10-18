// validators/AuthValidator.js
const { check, validationResult } = require('express-validator');
const User = require('../models/User');

const runValidation = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ errors: errors.array() });
    }
    next();
};

const validatorRegister = [
    check('name').notEmpty().withMessage('El nombre es obligatorio'),
    check('lastName').notEmpty().withMessage('El apellido es obligatorio'),
    check('email').isEmail().withMessage('Debe ser un email válido').custom(async (value) => {
        const user = await User.findOne({ where: { email: value } });
        if (user) {
            throw new Error('Este correo electrónico ya está en uso');
        }
    }),
    check('password').isLength({ min: 8 }).withMessage('La contraseña debe tener mínimo 8 caracteres'),
];

const validatorLogin = [
    check('email').isEmail().withMessage('Debe ser un email válido'),
    check('password').notEmpty().withMessage('La contraseña es obligatoria')
];

module.exports = {
    runValidation,
    validatorRegister,
    validatorLogin
};