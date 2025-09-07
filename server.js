const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, 'db.json');

function readDB() {
  const raw = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(raw);
}
function writeDB(obj) {
  fs.writeFileSync(DB_PATH, JSON.stringify(obj, null, 2), 'utf8');
}

app.get('/api/books', (req, res) => {
  const db = readDB();
  res.json(db.books);
});

app.post('/api/borrow', (req, res) => {
  const { bookId } = req.body;
  const db = readDB();
  const book = db.books.find(b => b.id === bookId);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  if (!book.available) return res.status(400).json({ error: 'Book already borrowed' });

  book.available = false;
  book.borrowedAt = new Date().toISOString();
  writeDB(db);
  res.json(book);
});

app.post('/api/return', (req, res) => {
  const { bookId } = req.body;
  const db = readDB();
  const book = db.books.find(b => b.id === bookId);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  if (book.available) return res.status(400).json({ error: 'Book already available' });

  book.available = true;
  delete book.borrowedAt;
  writeDB(db);
  res.json(book);
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
});