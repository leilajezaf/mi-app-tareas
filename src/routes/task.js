// Aca le digo a Express qué función del controlador ejecutar según la URL que ponga el cliente
const express = require('express');
const router = express.Router(); // Soporte Express 5
const { createTask, getTasks } = require('../controllers/task');

// Defino los endpoints para la raíz de este enrutador
router.post('/', createTask); // POST para crear
router.get('/', getTasks);   // GET para leer todas

module.exports = router;