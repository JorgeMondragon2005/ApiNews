const { check, validationResult } = require('express-validator');
const { Op } = require('sequelize');
const News = require('../models/News');
const Category = require('../models/Category');
const User = require('../models/User');
const State = require('../models/State');

const runValidation = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ message: 'Error de validación', errors: errors.array() });
    }
    next();
};

const newsValidationRules = [
    check('categoryId').isInt().withMessage('El categoryId debe ser un número entero').custom(async (value) => {
        if (value) { const item = await Category.findByPk(value); if (!item) throw new Error('La categoría no existe'); }
    }),
    check('userId').isInt().withMessage('El userId debe ser un número entero').custom(async (value) => {
        if (value) { const item = await User.findByPk(value); if (!item) throw new Error('El usuario no existe'); }
    }),
    check('stateId').isInt().withMessage('El stateId debe ser un número entero').custom(async (value) => {
        if (value) { const item = await State.findByPk(value); if (!item) throw new Error('El estado no existe'); }
    }),
    check('title').isLength({ min: 2 }).withMessage('El título debe tener al menos 2 caracteres'),
    check('content').isLength({ min: 2 }).withMessage('El contenido debe tener al menos 2 caracteres'),
    check('imageUrl').isURL().withMessage('La imagen debe ser una URL válida'),
    check('active').isBoolean().withMessage('El campo activo debe ser un booleano'),
];

const validatorNewCreate = [
    check('title').notEmpty().withMessage('El título es obligatorio').custom(async (value) => {
        const newsItem = await News.findOne({ where: { title: value } });
        if (newsItem) throw new Error('Ya existe una noticia con este título');
    }),
    check('content').notEmpty().withMessage('El contenido es obligatorio'),
    check('imageUrl').notEmpty().withMessage('La imagen es obligatoria'),
    check('userId').notEmpty().withMessage('El userId es obligatorio'),
    check('categoryId').notEmpty().withMessage('El categoryId es obligatorio'),
    check('stateId').notEmpty().withMessage('El stateId es obligatorio'),
    ...newsValidationRules
];

const validatorNewUpdate = [
    ...newsValidationRules.map(rule => rule.optional()),
    check('title').optional().custom(async (value, { req }) => {
        const newsItem = await News.findOne({ where: { title: value, id: { [Op.ne]: req.params.id } } });
        if (newsItem) throw new Error('Este título ya está en uso por otra noticia');
    })
];

module.exports = {
    runValidation,
    validatorNewCreate,
    validatorNewUpdate
};