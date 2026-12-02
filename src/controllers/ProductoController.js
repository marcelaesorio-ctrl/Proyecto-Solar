const ProductoService = require('../services/ProductoService');

class ProductoController {
  constructor(productoService = new ProductoService()) {
    this.productoService = productoService;
  }

  // POST /api/productos
  crear = async (req, res) => {
    const producto = await this.productoService.crear(req.body);
    res.status(201).json(producto);
  };

  // GET /api/productos
  listar = async (req, res) => {
    res.json(await this.productoService.listar());
  };

  // GET /api/productos/:id
  obtener = async (req, res) => {
    res.json(await this.productoService.obtener(req.params.id));
  };

  // PUT /api/productos/:id
  actualizar = async (req, res) => {
    res.json(await this.productoService.actualizar(req.params.id, req.body));
  };

  // DELETE /api/productos/:id
  eliminar = async (req, res) => {
    await this.productoService.eliminar(req.params.id);
    res.json({ mensaje: 'Producto eliminado' });
  };
}

module.exports = ProductoController;
