const express = require('express');
const router = express.Router();
const {
  crearTarea,
  obtenerTareas,
  obtenerTareaPorId,
  actualizarTarea,
  eliminarTarea,
} = require('../controllers/tareaController');
const protegerRuta = require('../middleware/authMiddleware');


router.route('/')
  .post(protegerRuta, crearTarea)
  .get(protegerRuta, obtenerTareas);

router.route('/:id')
  .get(protegerRuta, obtenerTareaPorId)
  .put(protegerRuta, actualizarTarea)
  .delete(protegerRuta, eliminarTarea);

module.exports = router;