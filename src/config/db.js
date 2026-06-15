// src/config/db.js
const mongoose = require('mongoose');

const conectarDB = async () => {
  try {
    // Intentamos la conexión usando la variable de entorno
    // process.env.MONGO_URI se leerá gracias a la dependencia dotenv que instale
    const connect = await mongoose.connect(process.env.MONGO_URI);
    
    console.log(`¡Conexión exitosa a MongoDB!: ${connect.connection.host}`);
  } catch (error) {
    console.error(`Error al conectar a la base de datos: ${error.message}`);
    // Si la base de datos no conecta, forzamos el cierre de la aplicación
    process.exit(1); 
  }
};

module.exports = conectarDB;