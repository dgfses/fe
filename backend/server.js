require('dotenv').config();

const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const itemRoutes = require('./routes/items');

// Initialize database (runs migrations on import)
require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/api/items', itemRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Backend API is running 🚀',
    endpoints: {
      register: 'POST /auth/register',
      login: 'POST /auth/login',
      getItems: 'GET /api/items',
      addItem: 'POST /api/items',
    },
  });
});

// Start server (skip on Vercel — it handles this)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`\n🚀 Server berjalan di http://localhost:${PORT}`);
    console.log(`📋 Endpoints:`);
    console.log(`   POST /auth/register  — Daftar akun baru`);
    console.log(`   POST /auth/login     — Login & dapatkan token`);
    console.log(`   GET  /api/items      — Lihat semua item (perlu token)`);
    console.log(`   POST /api/items      — Tambah item baru (perlu token)\n`);
  });
}

module.exports = app;
