require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3001;

const debtorRoutes = require('./routes/debtor');
const loanRoutes = require('./routes/loan');
const paymentRoutes = require('./routes/payment');

app.use(express.json());

app.use('/api/debtors', debtorRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/payments', paymentRoutes);

app.get('/', (req, res) => {
  res.send('FBloanlog API is running');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
