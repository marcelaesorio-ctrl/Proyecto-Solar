const mongoose = require('mongoose');
const { mongoUri } = require('./env');

class Database {
  static async conectar() {
    mongoose.set('strictQuery', true);
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });   // falla rápido si MongoDB no está encendido
    console.log('MongoDB conectado:', mongoose.connection.name);
  }

  static async desconectar() {
    await mongoose.disconnect();
  }
}

module.exports = Database;
