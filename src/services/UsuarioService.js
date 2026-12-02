const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');
const AppError = require('../utils/AppError');

class UsuarioService {
  static validarPassword(password) {
    if (typeof password !== 'string' || password.length < 6)
      throw new AppError('La contraseña debe tener mínimo 6 caracteres', 400);
  }

  async crear({ nombre, email, password }) {
    UsuarioService.validarPassword(password);
    const hash = await bcrypt.hash(password, 10);
    return Usuario.create({ nombre, email, password: hash, rol: 'cliente' });
  }

  async listar() {
    return Usuario.find().sort({ createdAt: 1 });
  }

  async obtener(id) {
    const usuario = await Usuario.findById(id);
    if (!usuario) throw new AppError('Usuario no encontrado', 404);
    return usuario;
  }

  async actualizar(id, { nombre, email, password }) {
    const usuario = await this.obtener(id);
    if (nombre !== undefined) usuario.nombre = nombre;
    if (email !== undefined) usuario.email = email;
    if (password) {
      UsuarioService.validarPassword(password);
      usuario.password = await bcrypt.hash(password, 10);
    }
    return usuario.save();            // save() ejecuta las validaciones del modelo
  }

  async eliminar(id) {
    const usuario = await this.obtener(id);   // lanza 404 si no existe
    await usuario.deleteOne();
  }
}

module.exports = UsuarioService;
