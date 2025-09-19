require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

const apiRoutes = require('./routes/api');

app.use(express.json());
const cors = require('cors');
app.use(cors({
  origin: ['http://localhost:8080', 'http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));
app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.send('FBloanlog API is running');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
