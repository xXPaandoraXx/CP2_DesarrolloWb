
const rutaNoEncontrada = (req, res, next) => {
  const error = new Error(`Ruta no encontrada: ${req.originalUrl}`);
  res.status(404);
  next(error);
};

const manejadorErrores = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    mensaje: err.message,
    stack: process.env.NODE_ENV === 'produccion' ? null : err.stack,
  });
};

module.exports = { rutaNoEncontrada, manejadorErrores };