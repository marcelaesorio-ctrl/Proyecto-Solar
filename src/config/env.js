require('dotenv').config();

// Centraliza la configuración: el resto del código nunca lee process.env directamente
module.exports = {
  port: process.env.PORT || 3000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/proyecto_solar',
  jwtSecret: process.env.JWT_SECRET || 'secreto-solo-para-desarrollo',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '2h'
};
