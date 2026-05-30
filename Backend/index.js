require('dotenv').config(); 
const express = require('express');
const cors = require('cors');

const { getConnection } = require('./db/connection');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors()); 
app.use(express.json()); 

// Rutas 
app.use('/api/usuarios', require('./routes/usuario'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/funcionarios', require('./routes/funcionario'));

getConnection();

app.listen(port, () => {
    console.log(`--- 🟢 Servidor corriendo en el puerto ${port} ---`);
});