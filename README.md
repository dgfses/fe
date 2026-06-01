# Full-Stack App: Dashboard JWT

Aplikasi ini terdiri dari Backend (Node.js/Express) dan Frontend (React/Vite).

## Persyaratan
- Node.js versi 20+

---

## 1. Menjalankan Backend (API)

Backend berjalan di port `3000`. Buka terminal baru dan jalankan:

```bash
cd backend
npm install
npm start
```
*Server backend akan berjalan di http://localhost:3000*

---

## 2. Menjalankan Frontend (UI)

Frontend berjalan menggunakan Vite. Buka terminal baru (biarkan terminal backend tetap berjalan) dan jalankan:

```bash
cd frontend
npm install
npm run dev
```
*Frontend akan berjalan di http://localhost:5173 (atau port lain yang ditampilkan di terminal)*.
Buka link tersebut di browser.

---

## 3. Deployment ke Vercel

Aplikasi ini sudah dikonfigurasi untuk siap di-deploy ke Vercel.

**Deploy Backend:**
1. Di dashboard Vercel, buat project baru.
2. Pilih folder `backend` sebagai Root Directory.
3. Vercel akan membaca file `vercel.json` dan menjalankannya sebagai Serverless Function.

**Deploy Frontend:**
1. Buat project baru lagi di Vercel.
2. Pilih folder `frontend` sebagai Root Directory.
3. Tambahkan Environment Variable: `VITE_API_URL` dengan nilai URL backend yang sudah di-deploy sebelumnya.
4. Framework Preset pilih **Vite**. Build Command: `npm run build`, Output Directory: `dist`.

---

## Fitur Utama
- Register & Login
- JWT Authentication Middleware
- Protected Routes
- SQLite Database
- Premium UI dengan Glassmorphism
