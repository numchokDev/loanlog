const pool = require('../db');

exports.createLoan = async (req, res) => {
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
};

exports.getAllLoans = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM loan');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
