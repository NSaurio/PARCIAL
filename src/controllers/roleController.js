const Role = require('../models/roleModel');

const listar = async (req, res) => {
  try {
    const roles = await Role.getAll();
    res.json(roles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const obtenerPorId = async (req, res) => {
  try {
    const role = await Role.getById(req.params.id);
    if (!role) return res.status(404).json({ error: 'Rol no encontrado' });
    res.json(role);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const crear = async (req, res) => {
  try {
    if (!req.body.name) return res.status(400).json({ error: 'name es obligatorio' });
    const nuevo = await Role.create(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const actualizar = async (req, res) => {
  try {
    const actualizado = await Role.update(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ error: 'Rol no encontrado' });
    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const eliminar = async (req, res) => {
  try {
    const eliminado = await Role.remove(req.params.id);
    if (!eliminado) return res.status(404).json({ error: 'Rol no encontrado' });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
