const AppError = require('../utils/AppError');

// Solo permite continuar a usuarios con el rol indicado.
module.exports = (...rolesPermitidos) => (req, res, next) => {
  if (!req.usuario || !rolesPermitidos.includes(req.usuario.rol)) {
    return next(new AppError('No tienes permisos para realizar esta acción', 403));
  }
  next();
};
