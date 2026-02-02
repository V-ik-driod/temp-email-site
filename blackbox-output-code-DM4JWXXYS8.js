const express = require('express');
const app = express();
const emails = {}; // In-memory storage (not persistent)

app.get('/generate', (req, res) => {
  const randomEmail = Math.random().toString(36).substring(7) + '@yourdomain.com';
  emails[randomEmail] = [];
  res.json({ email: randomEmail });
});

app.get('/inbox/:email', (req, res) => {
  res.json(emails[req.params.email] || []);
});

app.listen(3000, () => console.log('Temp email server running'));