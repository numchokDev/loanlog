const express = require('express');
const router = express.Router();
const pool = require('../db');

// Add new debtor
router.post('/', async (req, res) => {
  const { name, phone, address } = req.body;
try {
  const [result] = await pool.execute(
    'INSERT INTO debtor (name, phone, address) VALUES ( ?, ?, ?)',
    [name, phone, address ?? null] // ใช้ email ?? null
  );
  res.status(201).json({ id: result.insertId, name, phone, address });
} catch (err) {
  res.status(500).json({ error: err.message });
}
});

module.exports = router;
