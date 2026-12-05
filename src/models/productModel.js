const db = require('../config/sqliteDb');

const getAll = () => {
  return db.prepare('SELECT * FROM products').all();
};

const getById = (id) => {
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
  return product || null;
};

const create = (producto) => {
  const name = producto.name || producto.nombre;
  const price = producto.price ?? producto.precio;
  const stock = producto.stock ?? 0;

  if (!name || price === undefined) {
    throw new Error('name y price son obligatorios');
  }

  const info = db
    .prepare('INSERT INTO products (name, price, stock) VALUES (?, ?, ?)')
    .run(name, Number(price), Number(stock));

  return { id: info.lastInsertRowid, name, price: Number(price), stock: Number(stock) };
};

const update = (id, datos) => {
  const actual = getById(id);
  if (!actual) return null;

  const name = datos.name || datos.nombre || actual.name;
  const price = datos.price ?? datos.precio ?? actual.price;
  const stock = datos.stock ?? actual.stock;

  db.prepare('UPDATE products SET name = ?, price = ?, stock = ? WHERE id = ?').run(
    name,
    Number(price),
    Number(stock),
    id
  );

  return { id: Number(id), name, price: Number(price), stock: Number(stock) };
};

const remove = (id) => {
  const info = db.prepare('DELETE FROM products WHERE id = ?').run(id);
  return info.changes > 0;
};

module.exports = { getAll, getById, create, update, remove };
