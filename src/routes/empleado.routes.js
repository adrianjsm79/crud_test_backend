const express = require('express');
const router = express.Router();
const { createEmpleado, getByEmpresa, deleteEmpleado } = require('../controllers/empleado.controller');

router.post('/', createEmpleado);
router.get('/empresa/:empresaId', getByEmpresa);
router.delete('/:id', deleteEmpleado);

module.exports = router;
