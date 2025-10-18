const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const User = sequelize.define('User', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'nombre'
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { // Validación para el formato del email
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'contrasena' // Mapeado a español por consistencia
  },

  // --- CLAVES FORÁNEAS (FOREIGN KEYS) AÑADIDAS ---
  profileId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'perfil_id', // Mapeo a la columna en la base de datos
    references: {
      model: 'profiles', // Nombre de la tabla de perfiles
      key: 'id'
    }
  },
  stateId: {
    type: DataTypes.INTEGER,
    allowNull: true, // Un usuario podría no tener un estado asignado
    field: 'estado_id', // Mapeo a la columna en la base de datos
    references: {
      model: 'states', // Nombre de la tabla de estados
      key: 'id'
    }
  }

}, {
  tableName: 'users',
  timestamps: true,      // Habilitamos los timestamps
  underscored: true      // Aseguramos que se creen como created_at y updated_at
});

module.exports = User;