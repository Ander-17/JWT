const { Router } = require('express');
const { listarFuncionarios, crearFuncionario } = require('../controllers/funcionario');
const { validarJWT } = require('../middlewares/validar-jwt');
const { validarAdmin } = require('../middlewares/validar-rol');

const router = Router();

router.get('/', validarJWT, listarFuncionarios);

router.post('/', [validarJWT, validarAdmin], crearFuncionario);

module.exports = router;