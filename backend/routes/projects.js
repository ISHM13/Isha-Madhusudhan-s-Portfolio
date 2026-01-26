const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all projects with optional filters
// Supports: ?type=programming, ?type=design, ?tool={tool_id}
router.get('/', async (req, res) => {
  try {
    const { type, tool } = req.query;
    let query = 'SELECT * FROM Project WHERE 1=1';
    const params = [];

    // Filter by type (programming or design)
    if (type === 'programming') {
      query += ' AND ProgrammingProject = TRUE';
    } else if (type === 'design') {
      query += ' AND DesignProject = TRUE';
    }

    // Filter by tool
    if (tool) {
      query += ' AND ToolUsed = ?';
      params.push(parseInt(tool));
    }

    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all design projects
router.get('/design', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM Project WHERE DesignProject = TRUE'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all programming projects
router.get('/programming', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM Project WHERE ProgrammingProject = TRUE'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single project by ID (for case study pages)
router.get('/:project_id', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM Project WHERE ProjectID = ?',
      [req.params.project_id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new project
router.post('/', async (req, res) => {
  try {
    const { 
      designProject, 
      programmingProject, 
      title, 
      myRole, 
      completed, 
      tag, 
      description, 
      link, 
      toolUsed 
    } = req.body;
    
    const [result] = await db.query(
      `INSERT INTO Project (DesignProject, ProgrammingProject, Title, 
       MyRole, Completed, Tag, Description, Link, ToolUsed) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [designProject, programmingProject, title, myRole, 
       completed, tag, description, link, toolUsed]
    );
    
    res.status(201).json({ 
      projectId: result.insertId,
      message: 'Project created successfully' 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH update project completion status (or other fields)
router.patch('/:project_id', async (req, res) => {
  try {
    const updates = req.body;
    const fields = Object.keys(updates);
    
    if (fields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }
    
    const setClause = fields.map(field => `${field} = ?`).join(', ');
    const values = [...Object.values(updates), req.params.project_id];
    
    const [result] = await db.query(
      `UPDATE Project SET ${setClause} WHERE ProjectID = ?`,
      values
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    res.json({ message: 'Project updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE project
router.delete('/:project_id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM Project WHERE ProjectID = ?',
      [req.params.project_id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    res.json({ 
      message: 'Project deleted successfully',
      projectId: req.params.project_id 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;