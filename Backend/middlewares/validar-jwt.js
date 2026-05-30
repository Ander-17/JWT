const jwt = require('jsonwebtoken');

// Valida el token JWT en las solicitudes entrantes
const validarJWT = (req, res, next) => {
    const token = req.header('x-token');

    if (!token) {
        return res.status(401).json({ msg: 'No hay token en la petición. Acceso denegado.' });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = payload; 
        next(); 
    } catch (error) {
        return res.status(401).json({ msg: 'Token no válido o expirado' });
    }
}

module.exports = { validarJWT };