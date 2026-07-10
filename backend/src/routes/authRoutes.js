const express = require('express');
const router = express.Router();
const {
  registrarUsuario,
  iniciarSesion,
  obtenerPerfil,
} = require('../controllers/authController');
const protegerRuta = require('../middleware/authMiddleware');

router.post('/register', registrarUsuario);
router.post('/login', iniciarSesion);

router.get('/perfil', protegerRuta, obtenerPerfil);

module.exports = router;