const Tarea = require('../models/Tarea');

const crearTarea = async (req, res) => {
  try {
    const { titulo, descripcion, estado, prioridad, fechaLimite } = req.body;

    if (!titulo) {
      return res.status(400).json({ mensaje: 'El título es obligatorio' });
    }

    const nuevaTarea = await Tarea.create({
      titulo,
      descripcion,
      estado,
      prioridad,
      fechaLimite,
      usuario: req.usuario._id,
    });

    res.status(201).json(nuevaTarea);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
  }
};

const obtenerTareas = async (req, res) => {
  try {
    const tareas = await Tarea.find({ usuario: req.usuario._id }).sort({ createdAt: -1 });
    res.status(200).json(tareas);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
  }
};


const obtenerTareaPorId = async (req, res) => {
  try {
    const tarea = await Tarea.findById(req.params.id);

    if (!tarea) {
      return res.status(404).json({ mensaje: 'Tarea no encontrada' });
    }

    if (tarea.usuario.toString() !== req.usuario._id.toString()) {
      return res.status(403).json({ mensaje: 'No tienes permiso para ver esta tarea' });
    }

    res.status(200).json(tarea);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
  }
};


const actualizarTarea = async (req, res) => {
  try {
    const tarea = await Tarea.findById(req.params.id);

    if (!tarea) {
      return res.status(404).json({ mensaje: 'Tarea no encontrada' });
    }

    if (tarea.usuario.toString() !== req.usuario._id.toString()) {
      return res.status(403).json({ mensaje: 'No tienes permiso para editar esta tarea' });
    }

    const tareaActualizada = await Tarea.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json(tareaActualizada);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
  }
};

const eliminarTarea = async (req, res) => {
  try {
    const tarea = await Tarea.findById(req.params.id);

    if (!tarea) {
      return res.status(404).json({ mensaje: 'Tarea no encontrada' });
    }

    if (tarea.usuario.toString() !== req.usuario._id.toString()) {
      return res.status(403).json({ mensaje: 'No tienes permiso para eliminar esta tarea' });
    }

    await tarea.deleteOne();

    res.status(200).json({ mensaje: 'Tarea eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
  }
};

module.exports = {
  crearTarea,
  obtenerTareas,
  obtenerTareaPorId,
  actualizarTarea,
  eliminarTarea,
};