const Producto = require('../models/Producto');
const AppError = require('../utils/AppError');

class ProductoService {
  async crear(datos) {
    const { nombre, descripcion, tipo, precio, stock } = datos;
    return Producto.create({ nombre, descripcion, tipo, precio, stock });
  }

  async listar() {
    return Producto.find().sort({ createdAt: 1 });
  }

  async obtener(id) {
    const producto = await Producto.findById(id);
    if (!producto) throw new AppError('Producto no encontrado', 404);
    return producto;
  }

  async actualizar(id, datos) {
    const producto = await this.obtener(id);
    for (const campo of ['nombre', 'descripcion', 'tipo', 'precio', 'stock']) {
      if (datos[campo] !== undefined) producto[campo] = datos[campo];
    }
    return producto.save();
  }

  async eliminar(id) {
    const producto = await this.obtener(id);   // lanza 404 si no existe
    await producto.deleteOne();
  }

  // Datos de ejemplo la primera vez que se ejecuta con la colección vacía
  async sembrarEjemplos() {
    if (await Producto.countDocuments() > 0) return;
    await Producto.insertMany([
      { nombre: 'Panel solar monocristalino 450 W', descripcion: 'Alta eficiencia, garantía de 25 años.', tipo: 'producto', precio: 620000, stock: 25 },
      { nombre: 'Inversor híbrido 5 kW', descripcion: 'Convierte la corriente continua en alterna para tu hogar.', tipo: 'producto', precio: 2800000, stock: 8 },
      { nombre: 'Batería de litio 5 kWh', descripcion: 'Almacena la energía para usarla de noche o en días nublados.', tipo: 'producto', precio: 4500000, stock: 5 },
      { nombre: 'Kit solar residencial 3 kW', descripcion: 'Paneles, inversor y estructura para una vivienda.', tipo: 'producto', precio: 9800000, stock: 4 },
      { nombre: 'Servicio de instalación', descripcion: 'Instalación profesional de sistemas fotovoltaicos.', tipo: 'servicio', precio: 1200000, stock: 99 },
      { nombre: 'Mantenimiento y limpieza de paneles', descripcion: 'Revisión y limpieza periódica para mantener el rendimiento.', tipo: 'servicio', precio: 150000, stock: 99 }
    ]);
    console.log('Se cargaron productos de ejemplo');
  }
}

module.exports = ProductoService;
