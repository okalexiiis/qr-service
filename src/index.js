require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const PUBLIC_DIR = path.join(__dirname, '../public');

app.get('/mobile', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'mobile.html')));
app.get('/tv', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'tv.html')));
app.use(express.static(PUBLIC_DIR));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`qr-auth-service (static) listening on http://localhost:${PORT}`);
});
