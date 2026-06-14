const mongoose = require('mongoose');

const EnvioSchema = new mongoose.Schema({
    // 1. Información del Seguimiento (Tracking)
    codigoTracking: {
        type: String,
        required: true,
        unique: true, // Evita que se repitan códigos en el sistema
        trim: true
    },

    // 2. Datos del Remitente
    remitente: {
        nombre: { type: String, required: true, trim: true },
        documento: { type: String, required: true, trim: true }, // DNI / RUC
        telefono: { type: String, required: true, trim: true }
    },

    // 3. Datos del Destinatario
    destinatario: {
        nombre: { type: String, required: true, trim: true },
        documento: { type: String, required: true, trim: true },
        telefono: { type: String, required: true, trim: true }
    },

    // 4. Ubicación de Origen y Destino
    origen: {
        departamento: { type: String, required: true, trim: true },
        provincia: { type: String, required: true, trim: true },
        distrito: { type: String, required: true, trim: true },
        direccionExacta: { type: String, required: true, trim: true }
    },
    destino: {
        departamento: { type: String, required: true, trim: true },
        provincia: { type: String, required: true, trim: true },
        distrito: { type: String, required: true, trim: true },
        direccionExacta: { type: String, required: true, trim: true }
    },

    // 5. Características del Paquete
    paquete: {
        descripcion: { type: String, required: true, trim: true }, // Ej: "Repuestos electrónicos"
        pesoKg: { type: Number, required: true, min: 0 },
        dimensiones: {
            altoCm: { type: Number, min: 0 },
            anchoCm: { type: Number, min: 0 },
            largoCm: { type: Number, min: 0 }
        },
        esFragil: { type: Boolean, default: false }
    },

    // 6. Estado y Flujo del Envío
    estado: {
        type: String,
        required: true,
        enum: ['Pendiente', 'En Almacén', 'En Tránsito', 'En Ruta de Entrega', 'Entregado', 'Cancelado'],
        default: 'Pendiente'
    },

    // 7. Información Financiera
    costoEnvio: {
        type: Number,
        required: true,
        min: 0
    }
}, {
    timestamps: true // Crea automáticamente los campos 'createdAt' y 'updatedAt'
});

// Exportamos el modelo para que el controlador lo pueda usar
module.exports = mongoose.model('Envio', EnvioSchema);