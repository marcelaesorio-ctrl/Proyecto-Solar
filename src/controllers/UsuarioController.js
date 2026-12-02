const UsuarioService = require('../services/UsuarioService');

class UsuarioController {
  constructor(usuarioService = new UsuarioService()) {
    this.usuarioService = usuarioService;
  }

  // POST /api/usuarios
  crear = async (req, res) => {
    const usuario = await this.usuarioService.crear(req.body);
    res.status(201).json(usuario);
  };

  // GET /api/usuarios
  listar = async (req, res) => {
    res.json(await this.usuarioService.listar());
  };

  // GET /api/usuarios/:id
  obtener = async (req, res) => {
    res.json(await this.usuarioService.obtener(req.params.id));
  };

  // PUT /api/usuarios/:id
  actualizar = async (req, res) => {
    res.json(await this.usuarioService.actualizar(req.params.id, req.body));
  };

  // DELETE /api/usuarios/:id
  eliminar = async (req, res) => {
    await this.usuarioService.eliminar(req.params.id);
    res.json({ mensaje: 'Usuario eliminado' });
  };
}

module.exports = UsuarioController;
