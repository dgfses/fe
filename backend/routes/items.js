const express = require('express');
const db = require('../database');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// GET /api/items — Get all items
router.get('/', (req, res) => {
  const items = db.prepare('SELECT * FROM items ORDER BY created_at DESC').all();

  return res.json({
    success: true,
    data: items,
  });
});

// POST /api/items — Create a new item
router.post('/', (req, res) => {
  const { nama, deskripsi } = req.body;

  if (!nama || nama.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Nama item wajib diisi.',
    });
  }

  const result = db.prepare(
    'INSERT INTO items (nama, deskripsi, created_by) VALUES (?, ?, ?)'
  ).run(nama.trim(), (deskripsi || '').trim(), req.user.id);

  const newItem = db.prepare('SELECT * FROM items WHERE id = ?').get(result.lastInsertRowid);

  return res.status(201).json({
    success: true,
    message: 'Item berhasil ditambahkan!',
    data: newItem,
  });
});

module.exports = router;
