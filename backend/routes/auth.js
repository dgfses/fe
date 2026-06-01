const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database');

const router = express.Router();

// POST /auth/register
router.post('/register', (req, res) => {
  const { username, password } = req.body;

  // Validation
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username dan password wajib diisi.',
    });
  }

  if (username.length < 3) {
    return res.status(400).json({
      success: false,
      message: 'Username minimal 3 karakter.',
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password minimal 6 karakter.',
    });
  }

  // Check if username already exists
  const existingUser = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: 'Username sudah terdaftar. Gunakan username lain.',
    });
  }

  // Hash password and insert
  const hashedPassword = bcrypt.hashSync(password, 10);
  const result = db.prepare('INSERT INTO users (username, password) VALUES (?, ?)').run(username, hashedPassword);

  return res.status(201).json({
    success: true,
    message: 'Registrasi berhasil!',
    user: {
      id: result.lastInsertRowid,
      username,
    },
  });
});

// POST /auth/login
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username dan password wajib diisi.',
    });
  }

  // Find user
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Username atau password salah.',
    });
  }

  // Compare password
  const isValid = bcrypt.compareSync(password, user.password);
  if (!isValid) {
    return res.status(401).json({
      success: false,
      message: 'Username atau password salah.',
    });
  }

  // Generate JWT
  const token = jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  return res.json({
    success: true,
    message: `Login berhasil! Selamat datang, ${user.username}.`,
    token,
    user: {
      id: user.id,
      username: user.username,
    },
  });
});

module.exports = router;
