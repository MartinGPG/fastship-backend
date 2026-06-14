// 1. Parche de DNS (Obligatorio arriba de todo)
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); 

// 2. Importaciones del Servidor (Una sola vez cada una)
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conectarBaseDatos = require('./config/db');

const app = express();
const port = process.env.PORT || 3000;

// 3. Conectar a la Base de Datos
conectarBaseDatos();

// 4. Middlewares
app.use(cors());
app.use(express.json());

// 5. Rutas
app.get('/', (req, res) => {
    res.json({ mensaje: 'Servidor FastShip conectado a MongoDB Atlas' });
});

// >>> CONEXIÓN DE LAS RUTAS DEL MÓDULO DE ENVÍOS <<<
app.use('/api/envios', require('./routes/envio.route'));

// 6. Encender Servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto ${port}`);
});