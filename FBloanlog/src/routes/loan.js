const express = require('express');
const router = express.Router();
const pool = require('../db');

// Add new loan
router.post('/', async (req, res) => {
  // ลบบรรทัดนี้ออก เพราะใช้ destructuring ใหม่ด้านล่าง
  console.log(req.body)
    // Map frontend fields to backend fields
    const {
      debtorId,
      amount,
      interestRate,
      loanDate,
      dueDate,
      status
    } = req.body;
    // แปลงวันที่จาก ISO string เป็น YYYY-MM-DD
    const formatDate = (d) => {
      if (!d) return null;
      const date = new Date(d);
      if (isNaN(date.getTime())) return null;
      return date.toISOString().slice(0, 10);
    };
    try {
      const [result] = await pool.execute(
        'INSERT INTO loan (debtor_id, amount, interest_rate, start_date, due_date, status) VALUES (?, ?, ?, ?, ?, ?)',
        [
          debtorId ?? null,
          amount ?? null,
          interestRate ?? null,
          formatDate(loanDate),
          formatDate(dueDate),
          status || 'pending'
        ]
      );
      res.status(201).json({ id: result.insertId, debtorId, amount, interestRate, loanDate, dueDate, status });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
});

module.exports = router;
