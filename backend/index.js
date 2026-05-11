const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// =====================
// ENDPOINT API
// =====================

// GET all catatan okh
app.get('/api/catatan', (req, res) => {
  const sql = 'SELECT * FROM catatan ORDER BY terakhir_update DESC';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET catatan by id yh
app.get('/api/catatan/:id', (req, res) => {
  const sql = 'SELECT * FROM catatan WHERE id = ?';
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Catatan tidak ditemukan' });
    res.json(results[0]);
  });
});

// POST add new catatan
app.post('/api/catatan', (req, res) => {
  const { judul, isi } = req.body;
  if (!judul || !isi) return res.status(400).json({ message: 'Judul dan isi wajib diisi' });

  const sql = 'INSERT INTO catatan (judul, isi) VALUES (?, ?)';
  db.query(sql, [judul, isi], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Catatan berhasil ditambahkan', id: result.insertId });
  });
});

// PUT edit catatan
app.put('/api/catatan/:id', (req, res) => {
  const { judul, isi } = req.body;
  if (!judul || !isi) return res.status(400).json({ message: 'Judul dan isi wajib diisi' });

  const sql = 'UPDATE catatan SET judul = ?, isi = ? WHERE id = ?';
  db.query(sql, [judul, isi, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Catatan tidak ditemukan' });
    res.json({ message: 'Catatan berhasil diperbarui' });
  });
});

// DELETE
app.delete('/api/catatan/:id', (req, res) => {
  const sql = 'DELETE FROM catatan WHERE id = ?';
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Catatan tidak ditemukan' });
    res.json({ message: 'Catatan berhasil dihapus' });
  });
});

app.get('/', (req, res) => {
  res.json({ message: 'Server Notes API berjalan!', status: 'OK' });
});

// run server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});