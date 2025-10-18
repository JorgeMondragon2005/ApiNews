const { check, validationResult } = require('express-validator');
const { Op } = require('sequelize');
const User = require('../models/User');
const Profile = require('../models/Profile');

// Middleware para ejecutar y responder a las validaciones
const runValidation = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ 
            message: 'Error de validación',
            errors: errors.array() 
        });
    }
    next();
};

// --- Definimos las reglas de validación una sola vez ---
const userValidationRules = [
    check('name')
        .isLength({ min: 2, max: 100 }).withMessage('El nombre debe tener entre 2 y 100 caracteres'),

    check('lastName') // Cambiado de 'apellidos' a camelCase
        .isLength({ min: 2, max: 100 }).withMessage('El apellido debe tener entre 2 y 100 caracteres'),
    
    check('nick')
        .isLength({ min: 2, max: 20 }).withMessage('El nick debe tener entre 2 y 20 caracteres'),

    check('password') // Cambiado de 'contraseña' a camelCase
        .isLength({ min: 8 }).withMessage('La contraseña debe tener mínimo 8 caracteres'),
    
    check('profileId') // Cambiado de 'perfil_id' a camelCase
        .isInt().withMessage('El profileId debe ser un número entero')
        .custom(async (value) => {
            const profile = await Profile.findByPk(value);
            if (!profile) {
                throw new Error('No existe un perfil con ese ID');
            }
        }),
];

// --- Usamos las reglas para CREAR (haciéndolas obligatorias y añadiendo el check de email único) ---
const validatorUserCreate = [
    check('name').notEmpty().withMessage('El nombre es obligatorio'),
    check('lastName').notEmpty().withMessage('El apellido es obligatorio'),
    check('nick').notEmpty().withMessage('El nick es obligatorio'),
    check('password').notEmpty().withMessage('La contraseña es obligatoria'),
    check('profileId').notEmpty().withMessage('El profileId es obligatorio'),
    check('email')
        .notEmpty().withMessage('El correo es obligatorio')
        .isEmail().withMessage('Debe ser un correo válido')
        .custom(async (value) => {
            const user = await User.findOne({ where: { email: value } });
            if (user) {
                throw new Error('Ya existe un usuario con este correo electrónico');
            }
        }),
    ...userValidationRules // Reutilizamos el resto de las reglas
];

// --- Usamos las reglas para ACTUALIZAR (haciéndolas opcionales y con el check de email corregido) ---
const validatorUserUpdate = [
    ...userValidationRules.map(rule => rule.optional()), // Hacemos opcionales las reglas base
    check('email')
        .optional()
        .isEmail().withMessage('Debe ser un correo válido')
        .custom(async (value, { req }) => {
            // Buscamos si existe OTRO usuario con este correo, excluyendo el actual
            const user = await User.findOne({
                where: {
                    email: value,
                    id: { [Op.ne]: req.params.id } // Op.ne = "Not Equal"
                }
            });
            if (user) {
                throw new Error('Este correo electrónico ya está en uso por otro usuario');
            }
        })
];

module.exports = {
    runValidation,
    validatorUserCreate,
    validatorUserUpdate
};