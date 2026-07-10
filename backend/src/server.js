const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const conectarDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const tareaRoutes = require('./routes/tareaRoutes');
const { rutaNoEncontrada, manejadorErrores } = require('./middleware/errorHandler');

dotenv.config();
conectarDB();

const app = express();

app.use(cors());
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
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});