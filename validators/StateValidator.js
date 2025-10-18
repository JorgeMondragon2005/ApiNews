const { check, validationResult } = require('express-validator');
const { Op } = require('sequelize');
const State = require('../models/State');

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
const stateValidationRules = [
    check('abbreviation') // Cambiado a camelCase
        .isLength({ min: 2, max: 5 }).withMessage('La abreviación debe tener entre 2 y 5 caracteres')
];

// --- Usamos las reglas para CREAR (haciéndolas obligatorias y añadiendo el check de nombre único) ---
const validatorStateCreate = [
    check('name') // Cambiado a camelCase
        .notEmpty().withMessage('El nombre es obligatorio')
        .isLength({ min: 2, max: 50 }).withMessage('El nombre debe tener entre 2 y 50 caracteres')
        .custom(async (value) => {
            const state = await State.findOne({ where: { name: value } });
            if (state) {
                throw new Error('Ya existe un estado con este nombre');
            }
        }),
    check('abbreviation').notEmpty().withMessage('La abreviación es obligatoria'),
    ...stateValidationRules
];

// --- Usamos las reglas para ACTUALIZAR (haciéndolas opcionales y con el check de nombre corregido) ---
const validatorStateUpdate = [
    ...stateValidationRules.map(rule => rule.optional()),
    check('name')
        .optional()
        .isLength({ min: 2, max: 50 }).withMessage('El nombre debe tener entre 2 y 50 caracteres')
        .custom(async (value, { req }) => {
            const state = await State.findOne({
                where: {
                    name: value,
                    id: { [Op.ne]: req.params.id }
                }
            });
            if (state) {
                throw new Error('Este nombre ya está en uso por otro estado');
            }
        })
];

module.exports = {
    runValidation,
    validatorStateCreate,
    validatorStateUpdate
};