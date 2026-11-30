/**
 * Configuração da conexão com o MySQL.
 * Usa um "pool" de conexões (mysql2/promise) para reaproveitar conexões
 * e suportar várias requisições simultâneas com melhor desempenho.
 */
require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'db_filmes',
  waitForConnections: true,
  connectionLimit: 10,
  charset: 'utf8mb4',
  dateStrings: true // devolve DATE/TIME como string ("2014-11-06") e evita problemas de fuso horário
});

module.exports = pool;
