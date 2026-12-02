const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');
const AppError = require('../utils/AppError');
const { jwtSecret, jwtExpiresIn } = require('../config/env');

class AuthService {
  async login(email, password) {
    if (!email || !password) throw new AppError('email y password son obligatorios', 400);

    const usuario = await Usuario.findOne({ email: String(email).toLowerCase() }).select('+password');
    const valido = usuario && (await bcrypt.compare(String(password), usuario.password));
    // Mismo mensaje en ambos casos para no revelar si el correo existe
    if (!valido) throw new AppError('Credenciales incorrectas', 401);

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, nombre: usuario.nombre, rol: usuario.rol },
      jwtSecret,
      { expiresIn: jwtExpiresIn }
    );
    return { token, usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol } };
  }

  verificarToken(token) {
    return jwt.verify(token, jwtSecret);
  }
}

module.exports = AuthService;
