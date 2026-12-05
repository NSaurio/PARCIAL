const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const DB_NAME = process.env.DB_NAME || 'parcial_db';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const initDB = async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || ''
  });
  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` DEFAULT CHARACTER SET utf8mb4`);
  await conn.end();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS roles (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(50) NOT NULL UNIQUE,
      description VARCHAR(255) DEFAULT NULL
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS status (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(50) NOT NULL UNIQUE,
      description VARCHAR(255) DEFAULT NULL
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(50) NOT NULL UNIQUE,
      email VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      role_id INT NOT NULL,
      status_id INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (role_id) REFERENCES roles(id),
      FOREIGN KEY (status_id) REFERENCES status(id)
    )
  `);

  const [roles] = await pool.query('SELECT COUNT(*) AS total FROM roles');
  if (roles[0].total === 0) {
    await pool.query(
      "INSERT INTO roles (id, name, description) VALUES (1, 'admin', 'Administrador'), (2, 'user', 'Usuario normal')"
    );
  }

  const [statuses] = await pool.query('SELECT COUNT(*) AS total FROM status');
  if (statuses[0].total === 0) {
    await pool.query(
      "INSERT INTO status (id, name, description) VALUES (1, 'active', 'Usuario activo'), (2, 'inactive', 'Usuario inactivo')"
    );
  }

  const [users] = await pool.query('SELECT COUNT(*) AS total FROM users');
  if (users[0].total === 0) {
    const adminPass = await bcrypt.hash('admin123', 10);
    const userPass = await bcrypt.hash('user123', 10);
    await pool.query(
      'INSERT INTO users (username, email, password, role_id, status_id) VALUES (?, ?, ?, ?, ?), (?, ?, ?, ?, ?)',
      ['admin', 'admin@correo.com', adminPass, 1, 1, 'usuario', 'user@correo.com', userPass, 2, 1]
    );
  }
};

module.exports = { pool, initDB };
