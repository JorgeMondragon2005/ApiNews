const { check, validationResult } = require('express-validator');
const { Op } = require('sequelize');
const Profile = require('../models/Profile');

const runValidation = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ message: 'Error de validación', errors: errors.array() });
    }
    next();
};

const validatorProfileCreate = [
    check('name')
        .notEmpty().withMessage('El nombre es obligatorio')
        .custom(async (value) => {
            const profile = await Profile.findOne({ where: { name: value } });
            if (profile) {
                throw new Error('Ya existe un perfil con este nombre');
            }
        })
];

const validatorProfileUpdate = [
    check('name')
        .optional()
        .custom(async (value, { req }) => {
            const profile = await Profile.findOne({
                where: { name: value, id: { [Op.ne]: req.params.id } }
            });
            if (profile) {
                throw new Error('Este nombre ya está en uso por otro perfil');
            }
        })
];

module.exports = {
    runValidation,
    validatorProfileCreate,
    validatorProfileUpdate
};