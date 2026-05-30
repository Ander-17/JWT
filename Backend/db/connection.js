const mongoose = require('mongoose');
const dns = require('dns');

// Debido a problemas de resolución de DNS en algunos entornos, se configuran servidores DNS públicos de Google
dns.setServers(['8.8.8.8', '8.8.4.4']);

// Establecer la conexión con la BD en la nube
const getConnection = async () => {
    try {
        const url = process.env.MONGO_URI;
        
        await mongoose.connect(url);
        
        console.log('✅ Conexión a MongoDB Atlas exitosa');
    } catch (error) {
        console.log('❌ Error al conectar con MongoDB:', error.message);
    }
}

module.exports = { getConnection };