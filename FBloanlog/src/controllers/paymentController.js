const pool = require('../db');

exports.createPayment = async (req, res) => {
  const { loan_id, pay_date, amount, note } = req.body;
  try {
    const [result] = await pool.execute(
      'INSERT INTO payment (loan_id, pay_date, amount, note) VALUES (?, ?, ?, ?)',
      [loan_id, pay_date, amount, note]
    );
    res.status(201).json({ id: result.insertId, loan_id, pay_date, amount, note });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
