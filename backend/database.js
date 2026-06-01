const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

// Use in-memory DB on Vercel (ephemeral), file-based locally
const isVercel = process.env.VERCEL === '1' || process.env.VERCEL === 'true';
const dbPath = isVercel ? ':memory:' : path.join(__dirname, 'database.sqlite');

const db = new Database(dbPath);

// Enable WAL mode for better performance (file-based only)
if (!isVercel) {
  db.pragma('journal_mode = WAL');
}

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    deskripsi TEXT DEFAULT '',
    created_by INTEGER REFERENCES users(id),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Seed demo data (Runs on Vercel in-memory, or locally if not exists)
const hashedPassword = bcrypt.hashSync('admin123', 10);
const insertUser = db.prepare('INSERT OR IGNORE INTO users (username, password) VALUES (?, ?)');
const userResult = insertUser.run('admin', hashedPassword);

// Only seed items if we just created the admin user for the first time
if (userResult.changes > 0) {
  const adminUser = db.prepare('SELECT id FROM users WHERE username = ?').get('admin');
  if (adminUser) {
    const insertItem = db.prepare('INSERT INTO items (nama, deskripsi, created_by) VALUES (?, ?, ?)');
    insertItem.run('Laporan Keuangan Q1', 'Data rahasia divisi keuangan', adminUser.id);
    insertItem.run('Rencana Proyek Alpha', 'Dokumen strategi internal', adminUser.id);
    insertItem.run('Data Karyawan', 'Informasi personalia terbatas', adminUser.id);
  }
}

module.exports = db;
