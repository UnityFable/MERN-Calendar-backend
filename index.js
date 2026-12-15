const express = require('express');
const { dbConnection } = require('./db/config');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const PORT = process.env.PORT;
const app = express();

dbConnection();

app.use(cors());

app.use(express.static('public'));

app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/events', require('./routes/event'));

app.use('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running in port ${PORT}`);
});