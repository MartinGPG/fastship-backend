const express = require('express');
const router = express.Router();
const envioController = require('../controllers/envio.controller');

// ==========================================
// RUTAS PARA EL MÓDULO DE ENVÍOS (FastShip)
// ==========================================

// 1. Crear un nuevo envío (POST -> http://localhost:3000/api/envios)
router.post('/', envioController.crearEnvio);

// 2. Obtener todos los envíos registrados (GET -> http://localhost:3000/api/envios)
router.get('/', envioController.obtenerEnvios);

// 3. Buscar un envío específico por su Código de Tracking (GET -> http://localhost:3000/api/envios/tracking/:codigo)
router.get('/tracking/:codigo', envioController.obtenerPorTracking);

// 4. Actualizar el estado o datos de un envío (PUT -> http://localhost:3000/api/envios/:id)
router.put('/:id', envioController.actualizarEnvio);

// 5. Eliminar (o cancelar) un envío (DELETE -> http://localhost:3000/api/envios/:id)
router.delete('/:id', envioController.eliminarEnvio);

module.exports = router;