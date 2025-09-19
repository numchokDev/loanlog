// Get all loans for a specific debtor
router.get('/debtor/:debtorId', async (req, res) => {
	const { debtorId } = req.params;
	try {
		const [rows] = await pool.execute('SELECT * FROM loan WHERE debtor_id = ?', [debtorId]);
		res.json(rows);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
});
module.exports = router;
