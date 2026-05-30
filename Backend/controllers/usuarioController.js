const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');

const crearUsuario = async (req, res) => {
    try {
        const { email, password, rol, nombre, estado } = req.body;

        const existeUsuario = await Usuario.findOne({ email });
        if (existeUsuario) {
            return res.status(400).json({ msg: 'El email ya está registrado' });
        }

        const usuario = new Usuario({ email, password, rol, nombre, estado });

        const salt = bcrypt.genSaltSync(10);
        usuario.password = bcrypt.hashSync(password, salt);
        await usuario.save();

        res.status(201).json({
            msg: 'Usuario creado exitosamente',
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error interno del servidor' });
    }
};

module.exports = {
    crearUsuario
};