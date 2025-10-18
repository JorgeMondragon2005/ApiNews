// middlewares/jwt.js
const jwt = require('jsonwebtoken');

// 1. Middleware principal que verifica el token y adjunta el usuario
const authenticateToken = (req, res, next) => {
    // Buscamos el token en el header 'Authorization'
    const authHeader = req.headers['authorization'];
    // El formato del header es "Bearer TOKEN". Extraemos solo el TOKEN.
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Acceso denegado. No se proporcionó un token.' });
    }

    // Verificamos el token usando la llave secreta de nuestro .env
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            // Si el token es inválido o ha expirado
            return res.status(403).json({ message: 'Token inválido o expirado.' });
        }

        // ¡IMPORTANTE! Adjuntamos el payload del usuario al objeto request
        // Ahora todas las rutas que usen este middleware tendrán acceso a req.user
        req.user = decoded.user; 
        next(); // El token es válido, continuamos
    });
};

// 2. Middleware secundario que solo verifica si el usuario es Administrador
const isAdmin = (req, res, next) => {
    // Este middleware DEBE ejecutarse DESPUÉS de authenticateToken
    if (req.user && req.user.profileId === 1) {
        next(); // El usuario es Admin, continuamos
    } else {
        res.status(403).json({ message: 'Acceso denegado. Se requiere rol de Administrador.' });
    }
};

module.exports = {
    authenticateToken,
    isAdmin
};