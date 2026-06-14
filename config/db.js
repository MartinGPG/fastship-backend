const mongoose = require('mongoose');

const conectarBaseDatos = async () => {
    try {
        console.log('Conectando a MongoDB Atlas con bypass de DNS interno...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('=========================================');
        console.log('¡CONEXIÓN EXITOSA A MONGODB ATLAS!');
        console.log('=========================================');
    } catch (error) {
        console.error('Error de conexion:', error.message);
        process.exit(1);
    }
};

module.exports = conectarBaseDatos;