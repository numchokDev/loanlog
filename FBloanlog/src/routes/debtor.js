const express = require('express');
const router = express.Router();
const pool = require('../db');

// Add new debtor
router.post('/', async (req, res) => {
  const { name, phone, address, email } = req.body;
  try {
    const [result] = await pool.execute(
      'INSERT INTO debtor (name, phone, address, email) VALUES (?, ?, ?, ?)',
      [name, phone, address, email]
    );
    res.status(201).json({ id: result.insertId, name, phone, address, email });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
