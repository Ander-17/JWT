const Funcionario = require('../models/Funcionario');

const listarFuncionarios = async (req, res) => {
    try {
        const funcionarios = await Funcionario.find().populate('usuarioRegistro', 'nombre email');
        res.json(funcionarios);
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error interno del servidor' });
    }
};

const crearFuncionario = async (req, res) => {
    try {
        const { documento, nombres, apellidos, cargo, usuarioRegistro } = req.body;

        const existeFuncionario = await Funcionario.findOne({ documento });
        if (existeFuncionario) {
            return res.status(400).json({ msg: 'El documento ya está registrado' });
        }

        const funcionario = new Funcionario({ documento, nombres, apellidos, cargo, usuarioRegistro });
        await funcionario.save();

        res.status(201).json({
            msg: 'Funcionario registrado con éxito',
            funcionario
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error interno del servidor' });
    }
};

module.exports = {
    listarFuncionarios,
    crearFuncionario
};