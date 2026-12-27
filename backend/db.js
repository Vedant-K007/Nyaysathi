const mysql = require('mysql2');
require('dotenv').config();

// Create the connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'nyay_saathi_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

if (process.env.LOCAL_DEMO_MODE !== 'true' && process.env.DB_PASSWORD) {
  pool.getConnection((err, connection) => {
    if (err) {
      console.error('Database connection failed:', err.message);
    } else {
      console.log('Connected to MySQL database');
      connection.release();
    }
  });
}

// Export promise-based pool for async/await use
module.exports = pool.promise();