const pool = require('../db');

function toDateString(date) {
  if (!date) return null;
  const d = new Date(date);
  if (isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

exports.createLoan = async (req, res) => {
  // Map ค่าจาก camelCase เป็น snake_case
  const debtor_id = req.body.debtor_id ?? req.body.debtorId ?? null;
  const amount = req.body.amount ?? null;
  const interest_rate = req.body.interest_rate ?? req.body.interestRate ?? null;
  const start_date = toDateString(req.body.start_date ?? req.body.loanDate);
  const due_date = toDateString(req.body.due_date ?? req.body.dueDate);
  const status = req.body.status ?? 'pending';
  console.log(req.body);
  try {
    const [result] = await pool.execute(
      'INSERT INTO loan (debtor_id, amount, interest_rate, start_date, due_date, status) VALUES (?, ?, ?, ?, ?, ?)',
      [debtor_id, amount, interest_rate, start_date, due_date, status]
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

exports.getLoansById = async (req, res) => {
  const { id } = req.params;
  console.log(id);
  
  try {
    const [rows] = await pool.execute('SELECT * FROM loan WHERE id = ?', [id]);
    console.log(rows)
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Debtor not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getLoansByDebtorId = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.execute('SELECT l.*, SUM(amount) OVER (PARTITION BY debtor_id) AS Total FROM loan l WHERE debtor_id = ?', [id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};