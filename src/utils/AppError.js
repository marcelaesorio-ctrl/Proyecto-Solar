// Error controlado de la aplicación: lleva el código HTTP que se debe responder
class AppError extends Error {
  constructor(mensaje, status = 500) {
    super(mensaje);
    this.name = 'AppError';
    this.status = status;
  }
}

module.exports = AppError;
