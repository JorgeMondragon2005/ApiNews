const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const News = sequelize.define('News', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'titulo'
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
    field: 'contenido'
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'imagen_url'
  },
  active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'activo'
  },

  // --- CLAVES FORÁNEAS (FOREIGN KEYS) AÑADIDAS ---
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'usuario_id',
    references: {
      model: 'users',
      key: 'id'
    }
  },
  categoryId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'categoria_id',
    references: {
      model: 'categories',
      key: 'id'
    }
  },
  stateId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'estado_id',
    references: {
      model: 'states',
      key: 'id'
    }
  }

}, {
  tableName: 'news',
  timestamps: true,
  underscored: true // Aseguramos que se creen como created_at y updated_at
});

module.exports = News;