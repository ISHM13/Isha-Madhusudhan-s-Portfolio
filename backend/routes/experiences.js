const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all experiences with optional filter
// Supports: ?status=current or ?status=past
router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    let query = 'SELECT * FROM Experience';
    
    // Filter by current or past experiences
    if (status === 'current') {
      query += ' WHERE EndDate IS NULL OR EndDate > CURDATE()';
    } else if (status === 'past') {
      query += ' WHERE EndDate IS NOT NULL AND EndDate <= CURDATE()';
    }
    
    query += ' ORDER BY StartDate DESC';
    
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single experience by ID
router.get('/:experience_id', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM Experience WHERE ExperienceID = ?',
      [req.params.experience_id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Experience not found' });
    }
    
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new experience
router.post('/', async (req, res) => {
  try {
    const { companyName, myRole, location, startDate, endDate } = req.body;
    
    const [result] = await db.query(
      `INSERT INTO Experience (CompanyName, MyRole, Location, StartDate, EndDate) 
       VALUES (?, ?, ?, ?, ?)`,
      [companyName, myRole, location, startDate, endDate]
    );
    
    res.status(201).json({ 
      experienceId: result.insertId,
      message: 'Experience created successfully' 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update entire experience (all fields)
router.put('/:experience_id', async (req, res) => {
  try {
    const { companyName, myRole, location, startDate, endDate } = req.body;
    
    const [result] = await db.query(
      `UPDATE Experience 
       SET CompanyName = ?, MyRole = ?, Location = ?, StartDate = ?, EndDate = ?
       WHERE ExperienceID = ?`,
      [companyName, myRole, location, startDate, endDate, req.params.experience_id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Experience not found' });
    }
    
    res.json({ message: 'Experience updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH update experience dates (or other specific fields)
router.patch('/:experience_id', async (req, res) => {
  try {
    const updates = req.body;
    const fields = Object.keys(updates);
    
    if (fields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }
    
    const setClause = fields.map(field => `${field} = ?`).join(', ');
    const values = [...Object.values(updates), req.params.experience_id];
    
    const [result] = await db.query(
      `UPDATE Experience SET ${setClause} WHERE ExperienceID = ?`,
      values
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Experience not found' });
    }
    
    res.json({ message: 'Experience updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE experience
router.delete('/:experience_id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM Experience WHERE ExperienceID = ?',
      [req.params.experience_id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Experience not found' });
    }
    
    res.json({ 
      message: 'Experience deleted successfully',
      experienceId: req.params.experience_id 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;