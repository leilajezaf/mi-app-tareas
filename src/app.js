// Cargo las variables de entorno del archivo .env
require('dotenv').config();

// Import librerías 
const express = require('express');
const conectarDB = require('./config/db');
const rutasTareas = require('./routes/task'); // Importar las rutas

// Inicializo la aplicación de Express
const app = express();

//Conecto a la base de datos de MongoDB
conectarDB();

// Middlewares:
// Esto permite que Express entienda los datos en formato JSON que viajen en las peticiones (req.body)
app.use(express.json());
// Vincular las rutas con (/api/tasks)
app.use('/api/tasks', rutasTareas);

//Ruta de prueba (Saber si el servidor responde)
app.get('/api/prueba', (req, res) => {
  res.json({ mensaje: "¡El servidor de Express funciona correctamente!" });
});

// servidor escucha el puerto configurado
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto http://localhost:${PORT}`);
});