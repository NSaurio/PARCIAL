require('dotenv').config();
const app = require('./src/app');
const { initDB } = require('./src/config/mysqlDb');
require('./src/config/sqliteDb');

const PORT = process.env.PORT || 3000;

const start = async () => {
  try {
    await initDB();
    console.log('MySQL y SQLite conectados');
    app.listen(PORT, () => {
      console.log('Servidor corriendo en http://localhost:' + PORT);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error.message);
    process.exit(1);
  }
};

start();
