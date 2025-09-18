require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

const debtorRoutes = require('./routes/debtor');
const loanRoutes = require('./routes/loan');
const paymentRoutes = require('./routes/payment');

app.use(express.json());
const cors = require('cors');
app.use(cors({
  origin: ['http://localhost:8080', 'http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));
app.use('/api/debtors', debtorRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/payments', paymentRoutes);

app.get('/', (req, res) => {
  res.send('FBloanlog API is running');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
