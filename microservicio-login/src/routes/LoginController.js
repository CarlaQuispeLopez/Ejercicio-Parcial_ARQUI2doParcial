const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const config = require('../config/config');
const logger = require('../config/log');

router.post('/', async (req, res) => {
    try {
        logger.info('Inicio de autenticacion');
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                auth: false,
                message: 'Email y password son requeridos'
            });
        }

        const [users] = await db.query(
            'SELECT * FROM usuarios WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            return res.status(404).json({
                auth: false,
                message: 'Usuario no encontrado'
            });
        }

        const user = users[0];
        const passwordIsValid = bcrypt.compareSync(password, user.password);

        if (!passwordIsValid) {
            return res.status(401).json({
                auth: false,
                token: null,
                message: 'Password incorrecto'
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                tipo_usuario: user.tipo_usuario
            },
            config.secret,
            { expiresIn: config.tokenExpiration }
        );

        logger.info('Autenticacion exitosa para: ' + email);
        res.status(200).json({
            auth: true,
            token: token,
            user: {
                id: user.id,
                nombre: user.nombre,
                email: user.email,
                tipo_usuario: user.tipo_usuario
            }
        });
    } catch (error) {
        logger.error('Error en login: ' + error.message);
        res.status(500).json({
            auth: false,
            message: 'Error en el servidor'
        });
    }
});

module.exports = router;