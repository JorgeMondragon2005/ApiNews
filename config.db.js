const Sequelize = require('sequelize');
// Importa las variables de configuración desde config.js
const { DB_HOST, DB_NAME, DB_PASSWORD, DB_USER } = require('./config.js');

// Crea la instancia de conexión a la base de datos usando las variables de entorno
const connection = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    dialect: 'mysql',
    logging: false, // Opcional: deshabilita los logs de SQL en la consola
});

// Autentica la conexión para verificar que todo está correcto
connection.authenticate()
    .then(() => {
        console.log('Se ha establecido conexión con la base de datos correctamente.');
    })
    .catch(err => {
        console.error('No se pudo establecer conexión con la base de datos:', err);
    });

// Exportamos el objeto de conexión
module.exports = { connection };