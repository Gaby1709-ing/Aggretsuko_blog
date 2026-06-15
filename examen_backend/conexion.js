const mysql = require('mysql2/promise'); // Conector en versión de Promesas

const pool = mysql.createPool({
  host: 'localhost',              
  user: 'root',                   
  password: '1234', // La contraseña de tu MySQL Workbench
  database: 'AGGRETSUKO',       // Tu base de datos de Workbench
  port: 3306,                     
  waitForConnections: true,
  connectionLimit: 5              
});

module.exports = pool;
