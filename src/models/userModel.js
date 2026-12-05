const { pool } = require('../config/mysqlDb');

const getAll = async () => {
  const [rows] = await pool.query(`
    SELECT u.id, u.username, u.email, u.role_id, r.name AS role, u.status_id, s.name AS status, u.created_at
    FROM users u
    INNER JOIN roles r ON u.role_id = r.id
    INNER JOIN status s ON u.status_id = s.id
  `);
  return rows;
};

const getById = async (id) => {
  const [rows] = await pool.query(
    `SELECT u.id, u.username, u.email, u.role_id, r.name AS role, u.status_id, s.name AS status, u.created_at
     FROM users u
     INNER JOIN roles r ON u.role_id = r.id
     INNER JOIN status s ON u.status_id = s.id
     WHERE u.id = ?`,
    [id]
  );
  return rows[0] || null;
};

const findByEmail = async (email) => {
  const [rows] = await pool.query(
    `SELECT u.*, r.name AS role, s.name AS status
     FROM users u
     INNER JOIN roles r ON u.role_id = r.id
     INNER JOIN status s ON u.status_id = s.id
     WHERE u.email = ? OR u.username = ?`,
    [email, email]
  );
  return rows[0] || null;
};

const create = async ({ username, email, password, role_id = 2, status_id = 1 }) => {
  const [result] = await pool.execute(
    'INSERT INTO users (username, email, password, role_id, status_id) VALUES (?, ?, ?, ?, ?)',
    [username, email, password, role_id, status_id]
  );
  return getById(result.insertId);
};

const update = async (id, datos) => {
  const actual = await getById(id);
  if (!actual) return null;

  const username = datos.username || actual.username;
  const email = datos.email || actual.email;
  const role_id = datos.role_id || actual.role_id;
  const status_id = datos.status_id || actual.status_id;

  await pool.execute(
    'UPDATE users SET username = ?, email = ?, role_id = ?, status_id = ? WHERE id = ?',
    [username, email, role_id, status_id, id]
  );
  return getById(id);
};

const remove = async (id) => {
  const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

module.exports = { getAll, getById, findByEmail, create, update, remove };
