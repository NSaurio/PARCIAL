const { pool } = require('../config/mysqlDb');

const getAll = async () => {
  const [rows] = await pool.query('SELECT * FROM status');
  return rows;
};

const getById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM status WHERE id = ?', [id]);
  return rows[0] || null;
};

const create = async ({ name, description }) => {
  const [result] = await pool.execute(
    'INSERT INTO status (name, description) VALUES (?, ?)',
    [name, description || null]
  );
  return { id: result.insertId, name, description: description || null };
};

const update = async (id, { name, description }) => {
  const actual = await getById(id);
  if (!actual) return null;

  const nuevoNombre = name || actual.name;
  const nuevaDesc = description !== undefined ? description : actual.description;

  await pool.execute('UPDATE status SET name = ?, description = ? WHERE id = ?', [
    nuevoNombre,
    nuevaDesc,
    id
  ]);
  return { id: Number(id), name: nuevoNombre, description: nuevaDesc };
};

const remove = async (id) => {
  const [result] = await pool.execute('DELETE FROM status WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

module.exports = { getAll, getById, create, update, remove };
