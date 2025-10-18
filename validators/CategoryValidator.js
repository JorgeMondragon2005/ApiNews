const { check, validationResult } = require('express-validator');
const { Op } = require('sequelize');
const Category = require('../models/Category');

// Middleware para ejecutar y responder a las validaciones
const runValidation = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ message: 'Error de validación', errors: errors.array() });
    }
    next();
};

const validatorCategoryCreate = [
    // Corregido para buscar 'name'
    check('name')
        .notEmpty().withMessage('El nombre es obligatorio')
        .isLength({ min: 3, max: 50 }).withMessage('El nombre debe tener entre 3 y 50 caracteres')
        .custom(async (value) => {
            const category = await Category.findOne({ where: { name: value } });
            if (category) {
                throw new Error('Ya existe una categoría con este nombre');
            }
        }),

    // Corregido para buscar 'description'
    check('description')
        .notEmpty().withMessage('La descripción es obligatoria')
        .isLength({ min: 5, max: 255 }).withMessage('La descripción debe tener entre 5 y 255 caracteres'),
];

const validatorCategoryUpdate = [
    check('name').optional().isLength({ min: 3, max: 50 }).withMessage('El nombre debe tener entre 3 y 50 caracteres')
        .custom(async (value, { req }) => {
            const category = await Category.findOne({
                where: { name: value, id: { [Op.ne]: req.params.id } }
            });
            if (category) {
                throw new Error('Ya existe otra categoría con este nombre');
            }
        }),
    check('description').optional().isLength({ min: 5, max: 255 }).withMessage('La descripción debe tener entre 5 y 255 caracteres'),
];

module.exports = {
    runValidation,
    validatorCategoryCreate,
    validatorCategoryUpdate
};