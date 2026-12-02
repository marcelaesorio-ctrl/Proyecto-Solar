const app = require('./app');
const Database = require('./config/database');
const ProductoService = require('./services/ProductoService');
const { port } = require('./config/env');

async function iniciar() {
  try {
    await Database.conectar();
    await new ProductoService().sembrarEjemplos();
    app.listen(port, () => console.log(`Servidor listo en http://localhost:${port}`));
  } catch (err) {
    console.error('No se pudo iniciar el servidor:', err.message);
    console.error('¿MongoDB está en ejecución? Revisa MONGODB_URI en el archivo .env');
    process.exit(1);
  }
}

iniciar();
