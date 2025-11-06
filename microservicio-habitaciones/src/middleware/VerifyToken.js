const jwt = require('jsonwebtoken');
const config = require('../config/config');

function verifyToken(req, res, next) {
    const token = req.headers['authorization'];
    
    if (!token) {
        return res.status(403).json({
            auth: false,
            message: 'No se proporciono token'
        });
    }

    const tokenValue = token.startsWith('Bearer ') ? token.substring(7) : token;

    jwt.verify(tokenValue, config.secret, (err, decoded) => {
        if (err) {
            return res.status(500).json({
                auth: false,
                message: 'Fallo al autenticar token'
            });
        }

        req.userId = decoded.id;
        req.userEmail = decoded.email;
        req.tipoUsuario = decoded.tipo_usuario;
        next();
    });
}

module.exports = verifyToken;