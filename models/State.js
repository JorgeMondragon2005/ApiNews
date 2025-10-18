const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const State = sequelize.define('State', {
  name: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
    field: 'nombre'
  },
  abbreviation: {
    type: DataTypes.STRING(5),
    allowNull: false,
    unique: true,
    field: 'abreviacion'
  },
  active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'activo'
  }
}, {
  tableName: 'states',
  timestamps: true,
  underscored: true // <-- ESTE ES EL CAMBIO
});

module.exports = State;