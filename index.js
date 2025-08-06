// index.js
require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from Express!');
});
app.get('/deepak',(req, res) => {
    res.send('Hello Deepak this side');
});

app.listen(process.env.port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
