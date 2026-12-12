const mysql = require('mysql2/promise');

async function test() {
  try {
    // Try connecting without SSL first to test basic connectivity
    const pool = mysql.createPool({
      host: 'mysql-547ded4-tusharchaudhary723-9119.a.aivencloud.com',
      port: 16418,
      user: 'avnadmin',
      password: 'NWyT6iFt0BYA5vQO',
      database: 'hostel_management',
      // ssl: { rejectUnauthorized: false }  // Commented out for basic test
    });
    
    const [rows] = await pool.execute('SELECT 1 AS connected');
    console.log('MySQL Connected successfully!');
    console.log('Result:', rows);
    pool.end();
    process.exit(0);
  } catch (error) {
    console.error('MySQL Connection Error:', error.message);
    // Try without SSL
    try {
      const pool = mysql.createPool({
        host: 'mysql-547ded4-tusharchaudhary723-9119.a.aivencloud.com',
        port: 16418,
        user: 'avnadmin',
        password: 'NWyT6iFt0BYA5vQO',
        database: 'hostel_management'
        // No ssl option
      });
      const [rows] = await pool.execute('SELECT 1 AS connected');
      console.log('MySQL Connected without SSL!');
      console.log('Result:', rows);
      pool.end();
      process.exit(0);
    } catch (error2) {
      console.error('MySQL Connection failed even without SSL:', error2.message);
      process.exit(1);
    }
  }
}

test();