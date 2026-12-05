const Status = require('../models/statusModel');

const listar = async (req, res) => {
  try {
    const estados = await Status.getAll();
    res.json(estados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const obtenerPorId = async (req, res) => {
  try {
    const estado = await Status.getById(req.params.id);
    if (!estado) return res.status(404).json({ error: 'Estado no encontrado' });
    res.json(estado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const crear = async (req, res) => {
  try {
    if (!req.body.name) return res.status(400).json({ error: 'name es obligatorio' });
    const nuevo = await Status.create(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const actualizar = async (req, res) => {
  try {
    const actualizado = await Status.update(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ error: 'Estado no encontrado' });
    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const eliminar = async (req, res) => {
  try {
    const eliminado = await Status.remove(req.params.id);
    if (!eliminado) return res.status(404).json({ error: 'Estado no encontrado' });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
