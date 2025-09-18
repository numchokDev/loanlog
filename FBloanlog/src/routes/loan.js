const express = require('express');
const router = express.Router();
const pool = require('../db');

// Add new loan
router.post('/', async (req, res) => {
  const { debtor_id, amount, interest_rate, start_date, due_date, status } = req.body;
  try {
    const [result] = await pool.execute(
      'INSERT INTO loan (debtor_id, amount, interest_rate, start_date, due_date, status) VALUES (?, ?, ?, ?, ?, ?)',
      [debtor_id, amount, interest_rate, start_date, due_date, status || 'pending']
    );
    res.status(201).json({ id: result.insertId, debtor_id, amount, interest_rate, start_date, due_date, status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
