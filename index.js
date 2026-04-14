const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const port = 3000;

// Set up SQLite database
const db = new sqlite3.Database('./data.db');

// Create a sample table if it doesn't exist
db.serialize(() => {
  db.run('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT)');
});

// Middleware for JSON body
app.use(express.json());

// Endpoint example: get all users
app.get('/users', (req, res) => {
  db.all('SELECT * FROM users', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ users: rows });
  });
});

// Add a user
app.post('/users', (req, res) => {
  const { name } = req.body;
  db.run('INSERT INTO users (name) VALUES (?)', [name], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, name });
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});