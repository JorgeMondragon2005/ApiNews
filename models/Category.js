const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Category = sequelize.define('Category', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    field: 'nombre' // <-- ¡AQUÍ ESTÁ LA MAGIA!
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'descripcion' // <-- Y AQUÍ TAMBIÉN
  }
}, {
  tableName: 'categories',
  timestamps: true,
  underscored: true
});

module.exports = Category;