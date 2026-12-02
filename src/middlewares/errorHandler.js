const AppError = require('../utils/AppError');

// Ruta inexistente
const noEncontrado = (req, res, next) =>
  next(new AppError(`Ruta no encontrada: ${req.method} ${req.originalUrl}`, 404));

// Traduce cualquier error a una respuesta JSON con el código HTTP correcto
const manejarErrores = (err, req, res, next) => {
  let status = err.status || 500;
  let mensaje = err.message;

  if (err.name === 'ValidationError') {                 // validaciones de Mongoose
    status = 400;
    mensaje = Object.values(err.errors).map(e => e.message).join('. ');
  } else if (err.name === 'CastError') {                // id o valor con formato inválido
    status = 400;
    mensaje = 'El identificador o un valor enviado no es válido';
  } else if (err.code === 11000) {                      // índice único duplicado (email)
    status = 409;
    mensaje = 'Ese email ya está registrado';
  } else if (err.type === 'entity.parse.failed') {      // JSON mal formado en el body
    status = 400;
    mensaje = 'El cuerpo de la petición no es un JSON válido';
  }

  if (status >= 500) { console.error(err); mensaje = 'Error interno del servidor'; }
  res.status(status).json({ error: mensaje });
};

module.exports = { noEncontrado, manejarErrores };
