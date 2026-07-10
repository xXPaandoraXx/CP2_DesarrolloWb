const mongoose = require('mongoose');

const tareaSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'El título es obligatorio'],
      trim: true,
    },
    descripcion: {
      type: String,
      trim: true,
      default: '',
    },
    estado: {
      type: String,
      enum: ['pendiente', 'en progreso', 'completada'],
      default: 'pendiente',
    },
    prioridad: {
      type: String,
      enum: ['baja', 'media', 'alta'],
      default: 'media',
    },
    fechaLimite: {
      type: Date,
    },
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario', // referencia al modelo Usuario
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Tarea', tareaSchema);