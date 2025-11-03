// server/app.js
const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'tmusic'
});

connection.connect(err => {
  if (err) {
    console.error('DB connect error:', err);
    process.exit(1);
  }
  console.log('Connected to Database!');
});

// GET all genres
app.get('/genres', (req, res) => {
  const sql = 'SELECT * FROM genres';
  connection.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: 'Database query error' });
    res.json(results);
  });
});

// GET all authors
app.get('/authors', (req, res) => {
  const sql = 'SELECT * FROM authors';
  connection.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: 'Database query error' });
    res.json(results);
  });
});

// GET all songs (with joined author and genre)
app.get('/songs', (req, res) => {
  const sql = `
    SELECT s.ID, s.title, s.ID_author, a.name AS author_name, a.surname AS author_surname,
           s.ID_genre, g.name AS genre_name, s.Score, s.Popularity
    FROM songs s
    LEFT JOIN authors a ON s.ID_author = a.ID
    LEFT JOIN genres g ON s.ID_genre = g.ID
  `;
  connection.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: 'Database query error' });
    res.json(results);
  });
});

// POST create song (Score and Popularity default to 1 if not provided)
app.post('/songs', (req, res) => {
  const { title, ID_author, ID_genre, Score, Popularity } = req.body;
  const scoreVal = (typeof Score === 'number') ? Score : 1;
  const popVal = (typeof Popularity === 'number') ? Popularity : 1;

  const sql = 'INSERT INTO songs (title, ID_author, ID_genre, Score, Popularity) VALUES (?, ?, ?, ?, ?)';
  connection.query(sql, [title, ID_author, ID_genre, scoreVal, popVal], (err, results) => {
    if (err) {
      console.error('Insert error:', err);
      return res.status(500).json({ error: 'Database insert error' });
    }
    res.json({ message: 'Song added', songId: results.insertId });
  });
});

// PUT update title by id
app.put('/songs/:id', (req, res) => {
  const { id } = req.params;
  const { title } = req.body;
  const sql = `UPDATE songs SET title = ? WHERE ID = ?`;
  connection.query(sql, [title, id], (err, results) => {
    if (err) {
      console.error('Update error:', err);
      return res.status(500).json({ error: 'Database update error' });
    }
    if (results.affectedRows === 0) return res.status(404).json({ error: 'Song not found' });
    res.json({ message: 'Song updated' });
  });
});

// ZAD 4: single endpoint returning songs sorted by popularity or score
// Usage: /songs/top?by=popularity|score&limit=10
app.get('/songs/top', (req, res) => {
  const by = req.query.by === 'score' ? 'Score' : 'Popularity';
  const limit = parseInt(req.query.limit, 10) || 10;

  const sql = `
    SELECT s.ID, s.title, s.ID_author, a.name AS author_name, a.surname AS author_surname,
           s.Score, s.Popularity
    FROM songs s
    LEFT JOIN authors a ON s.ID_author = a.ID
    ORDER BY s.${by} DESC
    LIMIT ?
  `;
  connection.query(sql, [limit], (err, results) => {
    if (err) {
      console.error('Top query error:', err);
      return res.status(500).json({ error: 'Database query error' });
    }
    res.json(results);
  });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server port: ${PORT}`);
});
