const AuthService = require('../services/AuthService');
const AppError = require('../utils/AppError');

const authService = new AuthService();

// Protege rutas: exige el header  Authorization: Bearer <token>
module.exports = (req, res, next) => {
  const cabecera = req.headers.authorization || '';
  const token = cabecera.startsWith('Bearer ') ? cabecera.slice(7) : null;
  if (!token) return next(new AppError('Token requerido', 401));
  try {
    req.usuario = authService.verificarToken(token);
    next();
  } catch {
    next(new AppError('Token inválido o expirado', 401));
  }
};
