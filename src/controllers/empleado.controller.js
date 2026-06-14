const { Empleado, Empresa } = require('../models');

const createEmpleado = async (req, res) => {
  try {
    const { nombre, apellidos, cargo, empresaId } = req.body;
    
    // Validar que la empresa exista
    const empresa = await Empresa.findByPk(empresaId);
    if (!empresa) {
      return res.status(404).json({ error: 'Empresa no encontrada' });
    }

    const empleado = await Empleado.create({ nombre, apellidos, cargo, empresaId });
    res.status(201).json(empleado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getByEmpresa = async (req, res) => {
  try {
    const { empresaId } = req.params;
    const empleados = await Empleado.findAll({
      where: { empresaId }
    });
    res.json(empleados);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteEmpleado = async (req, res) => {
  try {
    const empleado = await Empleado.findByPk(req.params.id);
    if (!empleado) return res.status(404).json({ error: 'No existe el empleado' });
    await empleado.destroy();
    res.json({ message: 'Empleado eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createEmpleado, getByEmpresa, deleteEmpleado };
