require('dotenv').config();
const mysql = require('mysql2/promise');

async function testConnection() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });
    
    console.log('✅ Database connection successful!');
    console.log('Connected to:', process.env.DB_NAME);
    
    await connection.end();
  } catch (error) {
    console.error('❌ Database connection failed:');
    console.error('Error:', error.message);
  }
}

testConnection();