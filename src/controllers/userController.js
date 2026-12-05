const bcrypt = require('bcryptjs');
const User = require('../models/userModel');

const listar = async (req, res) => {
  try {
    const users = await User.getAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const obtenerPorId = async (req, res) => {
  try {
    const user = await User.getById(req.params.id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const crear = async (req, res) => {
  try {
    const { username, email, password, role_id, status_id } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Faltan datos obligatorios' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const nuevo = await User.create({
      username,
      email,
      password: passwordHash,
      role_id: role_id || 2,
      status_id: status_id || 1
    });
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const actualizar = async (req, res) => {
  try {
    const actualizado = await User.update(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const eliminar = async (req, res) => {
  try {
    const eliminado = await User.remove(req.params.id);
    if (!eliminado) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
