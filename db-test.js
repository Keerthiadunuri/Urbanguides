const mysql = require('mysql2/promise');

async function test() {
  const conn = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Keerthi@123',
    database: 'urban'
  });
  
  const [rows] = await conn.query('SELECT 1+1 AS result');
  console.log('Direct connection result:', rows[0].result);
  await conn.end();
}

test().catch(console.error);