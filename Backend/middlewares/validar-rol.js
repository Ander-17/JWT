
// Valida el rol del usuario, particularmente para verificar si es el administrador
const validarAdmin = (req, res, next) => {
    if (!req.usuario) {
        return res.status(500).json({ msg: 'Se quiere verificar el rol sin validar el token primero' });
    }

    const { rol } = req.usuario;

    if (rol !== 'administrador') {
        return res.status(401).json({ msg: 'No tienes permisos de administrador para hacer esta acción' });
    }

    next();
}

module.exports = { validarAdmin };