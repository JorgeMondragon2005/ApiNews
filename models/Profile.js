const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Profile = sequelize.define('Profile', {
  name: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true, // Los nombres de perfil deben ser únicos
    field: 'nombre'
  }
}, {
  tableName: 'profiles',
  timestamps: true,
  underscored: true
});

module.exports = Profile;