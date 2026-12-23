# config/

## database.js

Exports a MySQL2 connection pool using credentials from `.env`.

```js
import pool from '../config/database.js';
const [rows] = await pool.query('SELECT * FROM projects');
```

## Environment Variables

Copy `.env.example` to `.env`:
```
DB_HOST=localhost    # use 'db' when running via Docker Compose
DB_PORT=3306
DB_USER=portfolio_user
DB_PASSWORD=your_password_here
DB_NAME=portfolio_db
PORT=3001
```
