const express = require('express');
const path = require('path');
const { validateContactForm } = require('./contact-validation');

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

const submissions = [];

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

app.post('/api/contact', (req, res) => {
  const validation = validateContactForm(req.body);
  if (!validation.valid) {
    return res.status(400).json({
      ok: false,
      errors: validation.errors,
    });
  }

  const submission = {
    id: `msg_${Date.now()}`,
    ...validation.sanitized,
    createdAt: new Date().toISOString(),
  };
  submissions.unshift(submission);

  return res.status(201).json({
    ok: true,
    submission,
  });
});

app.get('/api/contact', (req, res) => {
  res.json({ ok: true, submissions });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Static portfolio server listening on http://${HOST}:${PORT}`);
});
