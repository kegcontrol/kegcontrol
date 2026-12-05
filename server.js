import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/sw.js', (_req, res) => {
  res.sendFile(path.join(__dirname, 'sw.js'));
});

app.get('/vendor/qrcode.js', (_req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules/qrcode-generator/dist/qrcode.js'));
});

app.get('/vendor/jsQR.js', (_req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules/jsqr/dist/jsQR.js'));
});

app.use((_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`KegControl server running on http://0.0.0.0:${PORT}`);
});
