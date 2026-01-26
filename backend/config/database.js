const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root', 
    password: 'password',
    database: 'Portfolio'
});

export default pool.promise(); 