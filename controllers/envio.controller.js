const Envio = require('../models/envio.model');

// ==========================================
// CONTROLADOR REAL DE ENVÍOS (FastShip)
// ==========================================

// 1. Crear un nuevo envío en la Base de Datos
exports.crearEnvio = async (req, res) => {
    try {
        // Generamos un código de tracking único en el backend (Formato: FS-XXXXXX)
        const numeroAleatorio = Math.floor(100000 + Math.random() * 900000);
        const codigoTracking = `FS-${numeroAleatorio}`;

        // Juntamos los datos del cuerpo de la petición con el tracking generado
        const nuevoEnvio = new Envio({
            ...req.body,
            codigoTracking
        });

        // Guardamos físicamente en MongoDB Atlas
        const envioGuardado = await nuevoEnvio.save();

        res.status(201).json({
            ok: true,
            mensaje: 'Envío registrado con éxito en la base de datos',
            data: envioGuardado
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            mensaje: 'Error al registrar el envío en la base de datos',
            error: error.message
        });
    }
};

// 2. Obtener todos los envíos de la Base de Datos
exports.obtenerEnvios = async (req, res) => {
    try {
        // Buscamos todos los registros y los ordenamos del más reciente al más antiguo
        const envios = await Envio.find().sort({ createdAt: -1 });

        res.status(200).json({
            ok: true,
            cantidad: envios.length,
            data: envios
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            mensaje: 'Error al obtener la lista de envíos',
            error: error.message
        });
    }
};

// 3. Buscar un envío por su código de Tracking único
exports.obtenerPorTracking = async (req, res) => {
    try {
        const { codigo } = req.params;

        // Buscamos un documento que coincida exactamente con el código de tracking
        const envio = await Envio.findOne({ codigoTracking: codigo.toUpperCase() });

        if (!envio) {
            return res.status(404).json({
                ok: false,
                mensaje: `No se encontró ningún envío con el código de tracking: ${codigo}`
            });
        }

        res.status(200).json({
            ok: true,
            data: envio
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            mensaje: 'Error al buscar el código de tracking',
            error: error.message
        });
    }
};

// 4. Actualizar los datos o el estado de un envío por su ID de Mongo
exports.actualizarEnvio = async (req, res) => {
    try {
        const { id } = req.params;
        const datosAActualizar = req.body;

        // Buscamos por ID, aplicamos los cambios y le pedimos que nos devuelva el objeto ya actualizado ({ new: true })
        const envioActualizado = await Envio.findByIdAndUpdate(id, datosAActualizar, { 
            new: true, 
            runValidators: true // Obliga a Mongoose a validar que el nuevo estado sea válido
        });

        if (!envioActualizado) {
            return res.status(404).json({
                ok: false,
                mensaje: 'No se encontró el envío que deseas actualizar'
            });
        }

        res.status(200).json({
            ok: true,
            mensaje: 'Envío actualizado correctamente',
            data: envioActualizado
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            mensaje: 'Error al actualizar el envío',
            error: error.message
        });
    }
};

// 5. Eliminar permanentemente un envío por su ID
exports.eliminarEnvio = async (req, res) => {
    try {
        const { id } = req.params;

        const envioEliminado = await Envio.findByIdAndDelete(id);

        if (!envioEliminado) {
            return res.status(404).json({
                ok: false,
                mensaje: 'No se encontró el envío que deseas eliminar'
            });
        }

        res.status(200).json({
            ok: true,
            mensaje: 'El envío ha sido removido del sistema correctamente',
            data: { id }
        });
    } catch (error) {
        res.status(500).json({
            // Cambiado a false para consistencia con el manejo de errores
            ok: false,
            mensaje: 'Error al eliminar el envío',
            error: error.message
        });
    }
};