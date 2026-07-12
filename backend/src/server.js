const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const conectarDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const tareaRoutes = require('./routes/tareaRoutes');
const { rutaNoEncontrada, manejadorErrores } = require('./middleware/errorHandler');

dotenv.config();

if (!process.env.JWT_SECRET) {
  console.warn('Advertencia: no se definió JWT_SECRET en el archivo .env');
}

conectarDB();

const app = express();

const origenesPermitidos = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',')
  : true; // sin restricción en desarrollo si no se define

app.use(cors({ origin: origenesPermitidos }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'API funcionando correctamente' });
});

app.use('/api/auth', authRoutes);
app.use('/api/tareas', tareaRoutes);
app.use(rutaNoEncontrada);
app.use(manejadorErrores);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});