const { Schema, model } = require('mongoose');

// Esquema para el modelo funcionario en la BD
const FuncionarioSchema = Schema({
    documento: {
        type: String,
        required: true,
        unique: true
    },
    nombres: {
        type: String,
        required: true
    },
    apellidos: {
        type: String,
        required: true
    },
    cargo: {
        type: String,
        required: true
    },
    usuarioRegistro: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    }
});

module.exports = model('Funcionario', FuncionarioSchema);