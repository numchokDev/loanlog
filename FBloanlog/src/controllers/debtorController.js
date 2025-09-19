const pool = require('../db');

exports.createDebtor = async (req, res) => {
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
};

exports.getAllDebtors = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM debtor');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDebtorById = async (req, res) => {
  const { id } = req.params;
  console.log(id);
  try {
    const [rows] = await pool.execute('SELECT * FROM debtor WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Debtor not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
