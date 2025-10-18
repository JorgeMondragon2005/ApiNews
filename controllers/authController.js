// controllers/AuthController.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { name, lastName, nick, email, password, stateId } = req.body;

    try {
        // Encriptamos la contraseña
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Creamos el usuario con el perfil de "Contribuidor" (ID 2)
        const newUser = await User.create({
            name,
            lastName,
            nick,
            email,
            password: hashedPassword,
            profileId: 2, // Perfil 2 = Contribuidor
            stateId
        });

        // Excluimos la contraseña de la respuesta
        const { password: _, ...userWithoutPassword } = newUser.get({ plain: true });
        res.status(201).json(userWithoutPassword);
    } catch (error) {
        res.status(500).json({ message: 'Error al registrar el usuario', error });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // 1. Buscar al usuario por su email
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ message: 'Credenciales inválidas' }); // Usuario no encontrado
        }

        // 2. Comparar la contraseña enviada con la guardada (hasheada)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Credenciales inválidas' }); // Contraseña incorrecta
        }

        // 3. Si todo es correcto, crear el payload para el token
        const payload = {
            user: {
                id: user.id,
                name: user.name,
                profileId: user.profileId
            }
        };

        // 4. Firmar el token con el secreto del .env
        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(200).json({ message: "Login exitoso", token }); // Código 200 OK para login

    } catch (error) {
        res.status(500).json({ message: 'Error en el servidor', error });
    }
};