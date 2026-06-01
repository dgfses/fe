import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../lib/api'

function Register() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!username || !password || !confirmPassword) {
      setError('Semua field wajib diisi.')
      return
    }

    if (username.length < 3) {
      setError('Username minimal 3 karakter.')
      return
    }

    if (password.length < 6) {
      setError('Password minimal 6 karakter.')
      return
    }

    if (password !== confirmPassword) {
      setError('Password dan konfirmasi tidak sama.')
      return
    }

    setLoading(true)
    try {
      await api.post('/auth/register', { username, password })
      navigate('/login?registered=true')
    } catch (err) {
      setError(err.response?.data?.message || 'Registrasi gagal. Coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-bg-orb auth-bg-orb-1"></div>
      <div className="auth-bg-orb auth-bg-orb-2"></div>
      <div className="auth-bg-orb auth-bg-orb-3"></div>

      <div className="auth-card glass-card">
        <div className="auth-header">
          <div className="auth-logo">📝</div>
          <h1>Buat Akun</h1>
          <p>Daftarkan akun baru untuk mulai menggunakan aplikasi</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form" id="register-form">
          <div className="form-group">
            <label htmlFor="reg-username">Username</label>
            <input
              id="reg-username"
              type="text"
              placeholder="Minimal 3 karakter..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="reg-password">Password</label>
            <input
              id="reg-password"
              type="password"
              placeholder="Minimal 6 karakter..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="reg-confirm">Konfirmasi Password</label>
            <input
              id="reg-confirm"
              type="password"
              placeholder="Ulangi password..."
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
              autoComplete="new-password"
            />
          </div>

          {error && <div className="toast toast-error">{error}</div>}

          <button type="submit" className="btn btn-primary btn-full" disabled={loading} id="register-submit-btn">
            {loading ? (
              <span className="btn-loading">
                <span className="spinner"></span> Memproses...
              </span>
            ) : (
              'Daftar'
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>Sudah punya akun? <Link to="/login" className="auth-link">Masuk di sini</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Register
