# Parcial API REST (Node.js + MySQL + SQLite + JWT)

Proyecto de API REST usando Node.js, Express, MySQL para usuarios/roles/estados y SQLite para productos, con autenticacion JWT de 60 segundos.

## Estructura

- `src/config`: conexion a MySQL y SQLite
- `src/models`: consultas a las tablas
- `src/controllers`: logica de cada endpoint
- `src/routes`: rutas publicas y protegidas
- `src/middlewares`: validacion del token JWT

## Instalacion y ejecucion

1. Instalar paquetes:
```bash
npm install
```
2. Prender MySQL (XAMPP) e importar `database.sql` en phpMyAdmin (o dejar que el servidor cree la base `parcial_db` al iniciar).
3. Revisar los datos de conexion en `.env`.
4. Ejecutar el servidor:
```bash
npm run dev
```

## Pruebas en Postman

1. Importar `parcial.postman_collection.json`.
2. Ejecutar `Login` (`POST /api/auth/login`) con `admin@correo.com` y `admin123`.
3. Probar las rutas de `Products` antes de 60 segundos.
4. Esperar mas de 60 segundos y volver a probar para ver el mensaje `Token expirado` (401).
