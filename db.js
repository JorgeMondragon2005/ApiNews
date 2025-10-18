const { Sequelize } = require('sequelize');

// Configuración para conectar a tu base de datos 'db_news' con XAMPP
// Por defecto, el usuario de XAMPP es 'root' y no tiene contraseña.
const sequelize = new Sequelize('db_news', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

// Verificamos si la conexión fue exitosa
async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida correctamente.');
  } catch (error) {
    console.error('No se pudo conectar a la base de datos:', error);
  }
}

testConnection();

module.exports = sequelize;