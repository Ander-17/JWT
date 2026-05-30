const jwt = require('jsonwebtoken');

// Función para generar un JWT con el ID y rol del usuario
const generarJWT = (id, rol) => {
    return new Promise((resolve, reject) => {
        const payload = { id, rol };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '2h' },
            (error, token) => {
                if (error) {
                    console.log(error);
                    reject('No se pudo generar el token de seguridad');
                } else {
                    resolve(token); 
                }
            }
        );
    });
};

module.exports = { generarJWT };