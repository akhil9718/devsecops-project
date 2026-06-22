const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('DevOps Project Backend Running');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});