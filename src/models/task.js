const mongoose = require('mongoose');

// Defino la estructura que tendrá cada documento en MongoDB Atlas
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'El título es obligatorio.'], // Validación del lado de la base de datos
    trim: true // Elimina espacios en blanco de más al principio y al final
  },
  description: {
    type: String,
    required: [true, 'La descripción es obligatoria.'],
    trim: true
  },
  completed: {
    type: Boolean,
    default: false // Por defecto, toda tarea nueva arranca sin completar
  }
}, {
  // Crea automáticamente los campos "createdAt" y "updatedAt"
  timestamps: true 
});

// Exporto el modelo. Mongoose creará automáticamente la colección "tasks" en minúscula y plural
module.exports = mongoose.model('Task', taskSchema);