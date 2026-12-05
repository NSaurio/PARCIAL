const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const login = async (req, res) => {
  try {
    const { email, username, password } = req.body;
    const dato = email || username;

    if (!dato || !password) {
      return res.status(400).json({ error: 'Debe enviar email y password' });
    }

    const user = await User.findByEmail(dato);
    if (!user) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    if (user.status !== 'active') {
      return res.status(403).json({ error: 'El usuario esta inactivo' });
    }

    const valido = await bcrypt.compare(password, user.password);
    if (!valido) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET || 'clave_secreta_parcial',
      { expiresIn: process.env.JWT_EXPIRES_IN || '60s' }
    );

    res.json({
      mensaje: 'Login correcto',
      token,
      expiraEn: process.env.JWT_EXPIRES_IN || '60s',
      usuario: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        status: user.status
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const register = async (req, res) => {
  try {
    const { username, email, password, role_id, status_id } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'username, email y password son obligatorio' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const nuevo = await User.create({
      username,
      email,
      password: passwordHash,
      role_id: role_id || 2,
      status_id: status_id || 1
    });

    res.status(201).json({ mensaje: 'Usuario registrado', usuario: nuevo });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { login, register };
