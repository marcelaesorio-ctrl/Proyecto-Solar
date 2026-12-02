const { Schema, model } = require('mongoose');

const productoSchema = new Schema(
  {
    nombre: { type: String, required: [true, 'El nombre es obligatorio'], trim: true, minlength: 2, maxlength: 120 },
    descripcion: { type: String, trim: true, default: '', maxlength: 500 },
    tipo: { type: String, enum: { values: ['producto', 'servicio'], message: 'El tipo debe ser "producto" o "servicio"' }, default: 'producto' },
    precio: { type: Number, required: [true, 'El precio es obligatorio'], min: [0, 'El precio no puede ser negativo'] },
    stock: {
      type: Number,
      default: 0,
      min: [0, 'El stock no puede ser negativo'],
      validate: { validator: Number.isInteger, message: 'El stock debe ser un número entero' }
    }
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      }
    }
  }
);

module.exports = model('Producto', productoSchema);
