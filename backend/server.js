/**
 * REST API Routes:
 */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

const db = require('/.db');

app.get('/api/projects', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.*, t.Name as ToolName
            FROM Project p
            LEFT JOIN Tool t ON p.ToolUsed = t.ToolID
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});