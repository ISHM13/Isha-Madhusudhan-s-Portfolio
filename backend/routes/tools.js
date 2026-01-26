const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all tools
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Tool ORDER BY Name');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single tool by ID
router.get('/:tool_id', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM Tool WHERE ToolID = ?',
      [req.params.tool_id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Tool not found' });
    }
    
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new tool
router.post('/', async (req, res) => {
  try {
    const { name } = req.body;
    
    const [result] = await db.query(
      'INSERT INTO Tool (Name) VALUES (?)',
      [name]
    );
    
    res.status(201).json({ 
      toolId: result.insertId,
      message: 'Tool created successfully' 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;