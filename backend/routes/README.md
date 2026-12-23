# routes/

One file per API resource. Each file creates an Express Router and exports it.

## Files

| File             | Mounted at          |
|------------------|---------------------|
| `projects.js`    | `/api/projects`     |
| `experiences.js` | `/api/experiences`  |
| `tools.js`       | `/api/tools`        |
| `resume.js`      | `/api/resume`       |

## Adding a New Route

```js
// routes/myResource.js
import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM my_resource');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
```

Then in `server.js`:
```js
import myRoutes from './routes/myResource.js';
app.use('/api/myResource', myRoutes);
```
