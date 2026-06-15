//las funciones asíncronas que usan el modelo de Mongoose para interactuar con Atlas
const Task = require('../models/task');

// Crear una tarea (POST)
const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    // Validación manual extra por si no envían los campos
    if (!title || !description) {
      return res.status(400).json({ message: 'El título y la descripción son obligatorios.' });
    }

    // Creo la tarea en la base de datos
    const newTask = new Task({ title, description });
    await newTask.save();

    // Responde con estatus 201 (Creado) y los datos de la tarea nueva
    res.status(201).json(newTask);
  } catch (error) {
    // Manejo de errores del servidor
    res.status(500).json({ message: 'Error al crear la tarea', error: error.message });
  }
};

// b. Leer todas las tareas (GET)
const getTasks = async (req, res) => {
  try {
    // Busca todos los documentos en la colección
    const tasks = await Task.find();
    
    // Devuelve la lista (si está vacía, devuelve [] con estatus 200)
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las tareas', error: error.message });
  }
};

// Exporto las funciones para que las usen las rutas
module.exports = {
  createTask,
  getTasks
};