const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'mysql-service',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'bloguser',
  password: process.env.DB_PASSWORD || 'changeme',
  database: process.env.DB_NAME || 'blogdb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  namedPlaceholders: true,
  // Allow MySQL RSA public key retrieval
  ssl: false,
  allowPublicKeyRetrieval: true
});

async function checkDbConnection() {
  const conn = await pool.getConnection();
  console.log('Checking database connection...');
  try {
    await conn.ping();
    console.log('Database connection is healthy.');
    return true;
  } catch (err) {
    console.error('Database connection error:', err);
    throw err;
  } finally {
    conn.release();
  }
}

module.exports = { pool, checkDbConnection };
