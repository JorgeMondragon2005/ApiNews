// 1. IMPORTACIONES
require('dotenv').config();
const express = require('express');
const cors = require('cors');
// --- CAMBIO CLAVE ---
// En lugar de llamar a './db', ahora importamos la propiedad 'connection'
// desde './config.db.js' y la renombramos a 'sequelize' para que el resto
// del código siga funcionando sin cambios.
const { connection: sequelize } = require('./config.db');

// Importa todos tus modelos
const User = require('./models/User');
const News = require('./models/News');
const Category = require('./models/Category');
const Profile = require('./models/Profile');
const State = require('./models/State');

const app = express();
const PORT = process.env.PORT || 3000;

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// 2. DEFINICIÓN DE RELACIONES
User.belongsTo(Profile);
Profile.hasMany(User);
User.belongsTo(State);
State.hasMany(User);
News.belongsTo(User);
User.hasMany(News);
News.belongsTo(Category);
Category.hasMany(News);

// 3. RUTAS DE LA API
app.use('/profiles', require('./routes/profiles'));
app.use('/states', require('./routes/states'));
app.use('/categories', require('./routes/categories'));
app.use('/api/news', require('./routes/news'));
app.use('/users', require('./routes/users'));
app.use('/auth', require('./routes/auth'));

app.get('/', (req, res) => {
  res.send('¡API funcionando correctamente con todas las rutas!');
});

// 4. INICIAR EL SERVIDOR
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);

  // Sincroniza los modelos con la base de datos
  sequelize.sync({ force: false }).then(() => {
    console.log('Tablas sincronizadas');
  }).catch(error => {
    console.error('Error al sincronizar las tablas:', error);
  });
});